import { StripePaymentProcessor } from './stripe';
import { PayPalPaymentProcessor } from './paypal';
import { SolanaPaymentProcessor } from './solana';
import { AccountingLedger } from './ledger';
import { FeeCalculator } from './fee-calculator';
import { 
  PaymentRequest, 
  PaymentResponse, 
  PaymentMethod, 
  MerchantAccount, 
  Transaction,
  TransactionStatus 
} from './types';
import { MongoClient } from 'mongodb';

export class PaymentManager {
  private stripeProcessor: StripePaymentProcessor;
  private paypalProcessor: PayPalPaymentProcessor;
  private solanaProcessor: SolanaPaymentProcessor;
  private ledger: AccountingLedger;
  private mongoClient: MongoClient;

  constructor(mongoClient: MongoClient) {
    this.mongoClient = mongoClient;
    this.ledger = new AccountingLedger(mongoClient.db());
    
    // Initialize payment processors
    this.stripeProcessor = new StripePaymentProcessor(
      process.env.STRIPE_SECRET_KEY!,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
    
    this.paypalProcessor = new PayPalPaymentProcessor(
      process.env.PAYPAL_CLIENT_ID!,
      process.env.PAYPAL_CLIENT_SECRET!,
      process.env.PAYPAL_MODE === 'sandbox'
    );
    
    this.solanaProcessor = new SolanaPaymentProcessor(
      process.env.SOLANA_RPC_URL || 'https://api.devnet.solana.com',
      process.env.SOLANA_PLATFORM_WALLET!,
      process.env.SOLANA_FEE_SPLIT_CONTRACT
    );
  }

  async createPayment(request: PaymentRequest): Promise<PaymentResponse> {
    try {
      // Check for duplicate transactions
      const isDuplicate = await this.ledger.checkForDuplicateTransactions(
        request.orderId, 
        request.paymentMethod
      );
      
      if (isDuplicate) {
        return {
          success: false,
          error: 'Duplicate transaction detected'
        };
      }

      // Get merchant account
      const merchantAccount = await this.getMerchantAccount(request.merchantId);
      if (!merchantAccount) {
        return {
          success: false,
          error: 'Merchant account not found'
        };
      }

      // Calculate fees
      const feeCalculation = FeeCalculator.calculate(request.amount, request.merchantTier);

      // Create transaction record
      const transaction = await this.ledger.createTransaction({
        orderId: request.orderId,
        merchantId: request.merchantId,
        customerId: request.customerId,
        grossAmount: feeCalculation.grossAmount,
        platformFee: feeCalculation.platformFee,
        netAmount: feeCalculation.netAmount,
        paymentMethod: request.paymentMethod,
        transactionId: '', // Will be set by processor
        merchantTier: request.merchantTier,
        status: TransactionStatus.PENDING
      });

      // Process payment based on method
      let paymentResponse: PaymentResponse;

      switch (request.paymentMethod) {
        case PaymentMethod.STRIPE:
          paymentResponse = await this.processStripePayment(request, merchantAccount);
          break;
        case PaymentMethod.PAYPAL:
          paymentResponse = await this.processPayPalPayment(request, merchantAccount);
          break;
        case PaymentMethod.SOLANA:
          paymentResponse = await this.processSolanaPayment(request, merchantAccount);
          break;
        default:
          return {
            success: false,
            error: 'Unsupported payment method'
          };
      }

      // Update transaction with processor transaction ID
      if (paymentResponse.success && paymentResponse.transactionId) {
        await this.updateTransactionProcessorId(
          transaction.id,
          paymentResponse.transactionId
        );
      } else {
        // Mark transaction as failed if payment creation failed
        await this.ledger.updateTransactionStatus(transaction.id, TransactionStatus.FAILED);
      }

      return paymentResponse;

    } catch (error) {
      console.error('Payment creation error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  private async processStripePayment(
    request: PaymentRequest, 
    merchantAccount: MerchantAccount
  ): Promise<PaymentResponse> {
    // Use checkout session for better UX
    return await this.stripeProcessor.createCheckoutSession(request, merchantAccount);
  }

  private async processPayPalPayment(
    request: PaymentRequest, 
    merchantAccount: MerchantAccount
  ): Promise<PaymentResponse> {
    return await this.paypalProcessor.createOrder(request, merchantAccount);
  }

  private async processSolanaPayment(
    request: PaymentRequest, 
    merchantAccount: MerchantAccount
  ): Promise<PaymentResponse> {
    return await this.solanaProcessor.createPaymentRequest(request, merchantAccount);
  }

  async capturePayment(paymentMethod: PaymentMethod, processorTransactionId: string, request: PaymentRequest): Promise<PaymentResponse> {
    try {
      switch (paymentMethod) {
        case PaymentMethod.PAYPAL:
          return await this.paypalProcessor.capturePayment(processorTransactionId, request);
        case PaymentMethod.STRIPE:
          // Stripe payments are captured automatically in checkout sessions
          // For payment intents, we would confirm them here
          const paymentIntent = await this.stripeProcessor.retrievePaymentIntent(processorTransactionId);
          return {
            success: paymentIntent.status === 'succeeded',
            transactionId: paymentIntent.id
          };
        case PaymentMethod.SOLANA:
          // Solana payments are captured on-chain
          const status = await this.solanaProcessor.getTransactionStatus(processorTransactionId);
          return {
            success: status === 'confirmed',
            transactionId: processorTransactionId
          };
        default:
          return {
            success: false,
            error: 'Unsupported payment method'
          };
      }
    } catch (error) {
      console.error('Payment capture error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  async getPaymentStatus(transactionId: string): Promise<Transaction | null> {
    return await this.ledger.getTransaction(transactionId);
  }

  async getPaymentStatusByOrderId(orderId: string): Promise<Transaction | null> {
    return await this.ledger.getTransactionByOrderId(orderId);
  }

  async refundPayment(transactionId: string, amount?: number): Promise<boolean> {
    try {
      const transaction = await this.ledger.getTransaction(transactionId);
      if (!transaction || transaction.status !== TransactionStatus.COMPLETED) {
        return false;
      }

      switch (transaction.paymentMethod) {
        case PaymentMethod.STRIPE:
          // Implement Stripe refund logic
          // const refund = await this.stripeProcessor.refundCharge(transaction.processorTransactionId!, amount);
          return true; // Placeholder
        case PaymentMethod.PAYPAL:
          // Implement PayPal refund logic
          // const refund = await this.paypalProcessor.refundCapture(transaction.processorTransactionId!, amount);
          return true; // Placeholder
        case PaymentMethod.SOLANA:
          // Solana refunds require manual processing
          return false;
        default:
          return false;
      }
    } catch (error) {
      console.error('Refund error:', error);
      return false;
    }
  }

  async createMerchantAccount(email: string, tier: string = 'basic'): Promise<MerchantAccount> {
    try {
      // Create Stripe Connect account
      const stripeResult = await this.stripeProcessor.createMerchantAccount(email);
      
      // Create PayPal partner account
      const paypalResult = await this.paypalProcessor.createMerchantAccount(email);

      const merchantAccount: MerchantAccount = {
        id: `merchant_${Date.now()}`,
        stripeAccountId: stripeResult.accountId,
        paypalMerchantId: paypalResult.merchantId,
        tier: tier as any,
        isActive: true
      };

      // Store merchant account in database
      await this.mongoClient.db().collection('merchant_accounts').insertOne({
        merchant_id: merchantAccount.id,
        email,
        stripe_account_id: merchantAccount.stripeAccountId,
        paypal_merchant_id: merchantAccount.paypalMerchantId,
        tier: merchantAccount.tier,
        is_active: merchantAccount.isActive,
        created_at: new Date(),
        updated_at: new Date()
      });

      return merchantAccount;
    } catch (error) {
      console.error('Merchant account creation error:', error);
      throw error;
    }
  }

  async getMerchantAccount(merchantId: string): Promise<MerchantAccount | null> {
    const doc = await this.mongoClient.db().collection('merchant_accounts').findOne({
      merchant_id: merchantId,
      is_active: true
    });

    if (!doc) return null;

    return {
      id: doc.merchant_id,
      stripeAccountId: doc.stripe_account_id,
      paypalMerchantId: doc.paypal_merchant_id,
      solanaWalletAddress: doc.solana_wallet_address,
      tier: doc.tier,
      isActive: doc.is_active
    };
  }

  async updateMerchantSolanaWallet(merchantId: string, walletAddress: string): Promise<boolean> {
    try {
      const result = await this.mongoClient.db().collection('merchant_accounts').updateOne(
        { merchant_id: merchantId },
        { 
          $set: { 
            solana_wallet_address: walletAddress,
            updated_at: new Date()
          }
        }
      );
      return result.modifiedCount > 0;
    } catch (error) {
      console.error('Failed to update Solana wallet:', error);
      return false;
    }
  }

  async getMerchantTransactions(
    merchantId: string, 
    startDate?: Date, 
    endDate?: Date,
    limit: number = 100,
    offset: number = 0
  ): Promise<Transaction[]> {
    return await this.ledger.getMerchantTransactions(merchantId, startDate, endDate, limit, offset);
  }

  async getDailySummary(date: Date, merchantId?: string) {
    return await this.ledger.getDailySummary(date, merchantId);
  }

  async getMonthlySummary(year: number, month: number, merchantId?: string) {
    return await this.ledger.getMonthlySummary(year, month, merchantId);
  }

  private async updateTransactionProcessorId(transactionId: string, processorTransactionId: string): Promise<void> {
    await this.mongoClient.db().collection('transactions').updateOne(
      { id: transactionId },
      { 
        $set: { 
          processor_transaction_id: processorTransactionId,
          updated_at: new Date()
        }
      }
    );
  }

  // Get payment processors for external use
  getStripeProcessor(): StripePaymentProcessor {
    return this.stripeProcessor;
  }

  getPayPalProcessor(): PayPalPaymentProcessor {
    return this.paypalProcessor;
  }

  getSolanaProcessor(): SolanaPaymentProcessor {
    return this.solanaProcessor;
  }

  getLedger(): AccountingLedger {
    return this.ledger;
  }
}
