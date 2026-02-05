import { MongoClient, Db, Collection } from 'mongodb';
import { Transaction, PaymentMethod, TransactionStatus, ReconciliationStatus, MerchantTier } from './types';
import { v4 as uuidv4 } from 'uuid';

export class AccountingLedger {
  private db: Db;
  private transactions: Collection<Transaction>;

  constructor(db: Db) {
    this.db = db;
    this.transactions = db.collection('transactions');
  }

  async createTransaction(transactionData: Omit<Transaction, 'id' | 'timestamp' | 'webhookProcessed' | 'reconciliationStatus'>): Promise<Transaction> {
    const transaction: Transaction = {
      ...transactionData,
      id: uuidv4(),
      timestamp: new Date(),
      webhookProcessed: false,
      reconciliationStatus: ReconciliationStatus.PENDING,
    };

    await this.transactions.insertOne(transaction);
    return transaction;
  }

  async getTransaction(transactionId: string): Promise<Transaction | null> {
    return await this.transactions.findOne({ id: transactionId });
  }

  async getTransactionByOrderId(orderId: string): Promise<Transaction | null> {
    return await this.transactions.findOne({ orderId });
  }

  async getTransactionByProcessorId(processorTransactionId: string, paymentMethod: PaymentMethod): Promise<Transaction | null> {
    return await this.transactions.findOne({ 
      processorTransactionId, 
      paymentMethod 
    });
  }

  async updateTransactionStatus(transactionId: string, status: TransactionStatus): Promise<boolean> {
    const result = await this.transactions.updateOne(
      { id: transactionId },
      { 
        $set: { 
          status,
          updatedAt: new Date()
        }
      }
    );
    return result.modifiedCount > 0;
  }

  async markWebhookProcessed(transactionId: string): Promise<boolean> {
    const result = await this.transactions.updateOne(
      { id: transactionId },
      { 
        $set: { 
          webhookProcessed: true,
          webhookProcessedAt: new Date()
        }
      }
    );
    return result.modifiedCount > 0;
  }

  async updateReconciliationStatus(transactionId: string, status: ReconciliationStatus): Promise<boolean> {
    const result = await this.transactions.updateOne(
      { id: transactionId },
      { 
        $set: { 
          reconciliationStatus: status,
          reconciledAt: new Date()
        }
      }
    );
    return result.modifiedCount > 0;
  }

  async getMerchantTransactions(
    merchantId: string, 
    startDate?: Date, 
    endDate?: Date,
    limit: number = 100,
    offset: number = 0
  ): Promise<Transaction[]> {
    const query: any = { merchantId };
    
    if (startDate || endDate) {
      query.timestamp = {};
      if (startDate) query.timestamp.$gte = startDate;
      if (endDate) query.timestamp.$lte = endDate;
    }

    return await this.transactions
      .find(query)
      .sort({ timestamp: -1 })
      .limit(limit)
      .skip(offset)
      .toArray();
  }

  async getTransactionsByStatus(status: TransactionStatus): Promise<Transaction[]> {
    return await this.transactions
      .find({ status })
      .sort({ timestamp: -1 })
      .toArray();
  }

  async getPendingWebhookTransactions(): Promise<Transaction[]> {
    return await this.transactions
      .find({ 
        webhookProcessed: false,
        status: { $in: [TransactionStatus.COMPLETED, TransactionStatus.FAILED] }
      })
      .sort({ timestamp: 1 })
      .toArray();
  }

  async getPendingReconciliationTransactions(): Promise<Transaction[]> {
    return await this.transactions
      .find({ 
        reconciliationStatus: ReconciliationStatus.PENDING,
        status: TransactionStatus.COMPLETED
      })
      .sort({ timestamp: 1 })
      .toArray();
  }

  async getDailySummary(date: Date, merchantId?: string): Promise<{
    totalTransactions: number;
    grossAmount: number;
    platformFees: number;
    netAmount: number;
    paymentMethodBreakdown: Record<PaymentMethod, { count: number; amount: number }>;
  }> {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const matchStage: any = {
      timestamp: { $gte: startOfDay, $lte: endOfDay },
      status: TransactionStatus.COMPLETED
    };

    if (merchantId) {
      matchStage.merchantId = merchantId;
    }

    const pipeline = [
      { $match: matchStage },
      {
        $group: {
          _id: null,
          totalTransactions: { $sum: 1 },
          grossAmount: { $sum: '$grossAmount' },
          platformFees: { $sum: '$platformFee' },
          netAmount: { $sum: '$netAmount' },
          paymentMethods: {
            $push: {
              paymentMethod: '$paymentMethod',
              amount: '$grossAmount'
            }
          }
        }
      }
    ];

    const result = await this.transactions.aggregate(pipeline).toArray();
    
    if (result.length === 0) {
      return {
        totalTransactions: 0,
        grossAmount: 0,
        platformFees: 0,
        netAmount: 0,
        paymentMethodBreakdown: {} as Record<PaymentMethod, { count: number; amount: number }>
      };
    }

    const summary = result[0];
    const paymentMethodBreakdown: Record<PaymentMethod, { count: number; amount: number }> = {} as any;

    // Initialize all payment methods
    Object.values(PaymentMethod).forEach(method => {
      paymentMethodBreakdown[method] = { count: 0, amount: 0 };
    });

    // Count transactions by payment method
    summary.paymentMethods.forEach((item: any) => {
      const method = item.paymentMethod as PaymentMethod;
      if (paymentMethodBreakdown[method]) {
        paymentMethodBreakdown[method].count += 1;
        paymentMethodBreakdown[method].amount += item.amount;
      }
    });

    return {
      totalTransactions: summary.totalTransactions,
      grossAmount: summary.grossAmount,
      platformFees: summary.platformFees,
      netAmount: summary.netAmount,
      paymentMethodBreakdown
    };
  }

  async getMonthlySummary(year: number, month: number, merchantId?: string): Promise<{
    totalTransactions: number;
    grossAmount: number;
    platformFees: number;
    netAmount: number;
  }> {
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0, 23, 59, 59, 999);

    const matchStage: any = {
      timestamp: { $gte: startDate, $lte: endDate },
      status: TransactionStatus.COMPLETED
    };

    if (merchantId) {
      matchStage.merchantId = merchantId;
    }

    const pipeline = [
      { $match: matchStage },
      {
        $group: {
          _id: null,
          totalTransactions: { $sum: 1 },
          grossAmount: { $sum: '$grossAmount' },
          platformFees: { $sum: '$platformFee' },
          netAmount: { $sum: '$netAmount' }
        }
      }
    ];

    const result = await this.transactions.aggregate(pipeline).toArray();
    
    if (result.length === 0) {
      return {
        totalTransactions: 0,
        grossAmount: 0,
        platformFees: 0,
        netAmount: 0
      };
    }

    return {
      totalTransactions: result[0].totalTransactions || 0,
      grossAmount: result[0].grossAmount || 0,
      platformFees: result[0].platformFees || 0,
      netAmount: result[0].netAmount || 0
    };
  }

  async checkForDuplicateTransactions(orderId: string, paymentMethod: PaymentMethod): Promise<boolean> {
    const existingTransaction = await this.transactions.findOne({
      orderId,
      paymentMethod,
      status: { $in: [TransactionStatus.COMPLETED, TransactionStatus.PENDING] }
    });
    
    return existingTransaction !== null;
  }

  async searchTransactions(query: {
    merchantId?: string;
    paymentMethod?: PaymentMethod;
    status?: TransactionStatus;
    startDate?: Date;
    endDate?: Date;
    minAmount?: number;
    maxAmount?: number;
  }): Promise<Transaction[]> {
    const searchQuery: any = {};

    if (query.merchantId) searchQuery.merchantId = query.merchantId;
    if (query.paymentMethod) searchQuery.paymentMethod = query.paymentMethod;
    if (query.status) searchQuery.status = query.status;

    if (query.startDate || query.endDate) {
      searchQuery.timestamp = {};
      if (query.startDate) searchQuery.timestamp.$gte = query.startDate;
      if (query.endDate) searchQuery.timestamp.$lte = query.endDate;
    }

    if (query.minAmount || query.maxAmount) {
      searchQuery.grossAmount = {};
      if (query.minAmount) searchQuery.grossAmount.$gte = query.minAmount;
      if (query.maxAmount) searchQuery.grossAmount.$lte = query.maxAmount;
    }

    return await this.transactions
      .find(searchQuery)
      .sort({ timestamp: -1 })
      .toArray();
  }
}
