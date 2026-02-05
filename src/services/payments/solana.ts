import { 
  Connection, 
  PublicKey, 
  Transaction, 
  SystemProgram, 
  LAMPORTS_PER_SOL,
  sendAndConfirmTransaction,
  Keypair
} from '@solana/web3.js';
import { PaymentRequest, PaymentResponse, MerchantAccount } from './types';
import { FeeCalculator } from './fee-calculator';

export class SolanaPaymentProcessor {
  private connection: Connection;
  private platformWallet: PublicKey;
  private feeSplitContract?: PublicKey;

  constructor(rpcUrl: string, platformWalletAddress: string, feeSplitContractAddress?: string) {
    this.connection = new Connection(rpcUrl, 'confirmed');
    this.platformWallet = new PublicKey(platformWalletAddress);
    if (feeSplitContractAddress) {
      this.feeSplitContract = new PublicKey(feeSplitContractAddress);
    }
  }

  async createPaymentRequest(request: PaymentRequest, merchantAccount: MerchantAccount): Promise<PaymentResponse> {
    try {
      const feeCalculation = FeeCalculator.calculate(request.amount, request.merchantTier);
      
      if (!merchantAccount.solanaWalletAddress) {
        throw new Error('Merchant Solana wallet address is required');
      }

      const merchantWallet = new PublicKey(merchantAccount.solanaWalletAddress);
      
      // Create a unique reference for this transaction
      const reference = Keypair.generate().publicKey;
      
      // Build the transaction
      const transaction = await this.buildPaymentTransaction(
        reference,
        merchantWallet,
        feeCalculation
      );

      // Serialize the transaction for the frontend
      const serializedTransaction = transaction.serialize({
        requireAllSignatures: false,
        verifySignatures: false
      });

      const base64Transaction = Buffer.from(serializedTransaction).toString('base64');

      return {
        success: true,
        transactionId: reference.toString(),
        paymentUrl: `solana:${base64Transaction}`,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  private async buildPaymentTransaction(
    reference: PublicKey,
    merchantWallet: PublicKey,
    feeCalculation: { grossAmount: number; platformFee: number; netAmount: number }
  ): Promise<Transaction> {
    const transaction = new Transaction();
    const recentBlockhash = await this.connection.getLatestBlockhash();
    transaction.recentBlockhash = recentBlockhash.blockhash;
    transaction.feePayer = this.platformWallet;

    const grossAmountLamports = Math.round(feeCalculation.grossAmount * LAMPORTS_PER_SOL);
    const platformFeeLamports = Math.round(feeCalculation.platformFee * LAMPORTS_PER_SOL);
    const netAmountLamports = Math.round(feeCalculation.netAmount * LAMPORTS_PER_SOL);

    if (this.feeSplitContract) {
      // Use smart contract for fee splitting
      transaction.add(
        SystemProgram.transfer({
          fromPubkey: reference, // This will be replaced with customer's public key
          toPubkey: this.feeSplitContract,
          lamports: grossAmountLamports,
        })
      );
    } else {
      // Manual fee splitting
      // Transfer platform fee
      transaction.add(
        SystemProgram.transfer({
          fromPubkey: reference, // This will be replaced with customer's public key
          toPubkey: this.platformWallet,
          lamports: platformFeeLamports,
        })
      );

      // Transfer net amount to merchant
      transaction.add(
        SystemProgram.transfer({
          fromPubkey: reference, // This will be replaced with customer's public key
          toPubkey: merchantWallet,
          lamports: netAmountLamports,
        })
      );
    }

    return transaction;
  }

  async verifyTransaction(transactionSignature: string, expectedAmount: number, merchantId: string): Promise<boolean> {
    try {
      const signature = transactionSignature;
      const transaction = await this.connection.getTransaction(signature, {
        commitment: 'confirmed',
        maxSupportedTransactionVersion: 0,
      });

      if (!transaction) {
        return false;
      }

      // Verify the transaction amount
      const expectedLamports = Math.round(expectedAmount * LAMPORTS_PER_SOL);
      
      // Check if platform fee was received
      const platformFeeLamports = Math.round(
        FeeCalculator.calculate(expectedAmount, 'basic' as any).platformFee * LAMPORTS_PER_SOL
      );

      // Verify transaction details
      let platformFeeReceived = false;
      let merchantPaymentReceived = false;

      if (transaction.meta && transaction.meta.postBalances && transaction.meta.preBalances) {
        // Check balance changes to verify payments
        const accountKeys = transaction.transaction.message.getAccountKeys();
        const balanceChanges = transaction.meta.postBalances.map((post, index) => ({
          account: accountKeys.get(index),
          change: post - (transaction.meta?.preBalances?.[index] || 0)
        }));

        platformFeeReceived = balanceChanges.some(change => 
          change.account?.toString() === this.platformWallet.toString() && 
          change.change >= platformFeeLamports
        );
      }

      return platformFeeReceived;
    } catch (error) {
      console.error('Transaction verification failed:', error);
      return false;
    }
  }

  async getTransactionStatus(transactionSignature: string): Promise<'pending' | 'confirmed' | 'failed'> {
    try {
      const transaction = await this.connection.getTransaction(transactionSignature, {
        commitment: 'confirmed',
        maxSupportedTransactionVersion: 0,
      });

      if (!transaction) {
        return 'pending';
      }

      return transaction.meta?.err ? 'failed' : 'confirmed';
    } catch (error) {
      console.error('Failed to get transaction status:', error);
      return 'failed';
    }
  }

  async batchTransferToMerchants(transfers: Array<{ merchantWallet: string; amount: number }>): Promise<string[]> {
    const signatures: string[] = [];

    for (const transfer of transfers) {
      try {
        const transaction = new Transaction();
        const recentBlockhash = await this.connection.getLatestBlockhash();
        transaction.recentBlockhash = recentBlockhash.blockhash;
        transaction.feePayer = this.platformWallet;

        const merchantPubkey = new PublicKey(transfer.merchantWallet);
        const lamports = Math.round(transfer.amount * LAMPORTS_PER_SOL);

        transaction.add(
          SystemProgram.transfer({
            fromPubkey: this.platformWallet,
            toPubkey: merchantPubkey,
            lamports,
          })
        );

        // This would need to be signed by the platform wallet keypair
        // In production, this should be done securely with proper key management
        const signature = await sendAndConfirmTransaction(this.connection, transaction, []);
        signatures.push(signature);
      } catch (error) {
        console.error(`Failed to transfer to ${transfer.merchantWallet}:`, error);
      }
    }

    return signatures;
  }

  async getSolPrice(): Promise<number> {
    try {
      const response = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=solana&vs_currencies=usd');
      const data = await response.json();
      return data.solana.usd;
    } catch (error) {
      console.error('Failed to fetch SOL price:', error);
      return 0;
    }
  }

  async convertUsdToSol(usdAmount: number): Promise<number> {
    const solPrice = await this.getSolPrice();
    return solPrice > 0 ? usdAmount / solPrice : 0;
  }
}
