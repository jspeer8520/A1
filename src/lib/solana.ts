// packages/dashboard/src/lib/solana.ts

import {
  Connection,
  PublicKey,
  Transaction,
  SystemProgram,
  LAMPORTS_PER_SOL,
  sendAndConfirmTransaction,
  Keypair,
} from '@solana/web3.js';
import { TIER_FEES } from '@/../../mcp-servers/stripe-mcp';

export interface SolanaPaymentConfig {
  baseAmount: number; // in lamports
  tier: number; // 1-6
  senderAddress: string; // payer wallet
  recipientAddress: string; // merchant wallet
  rpcUrl?: string;
  description?: string;
}

export interface SolanaPaymentResult {
  success: boolean;
  signature?: string;
  error?: string;
  chargeAmount: number;
  feePercentage: number;
  message: string;
}

/**
 * Solana Payment Handler
 * Handles native SOL transfers with tier-based fees
 */
export class SolanaPaymentHandler {
  private connection: Connection;
  private tierFees = TIER_FEES;
  private solanaNetwork: string;
  private solanaCommitment: 'confirmed' | 'finalized' | 'processed';

  constructor(
    rpcUrl?: string,
    network?: string,
    commitment?: 'confirmed' | 'finalized' | 'processed'
  ) {
    // Use provided RPC URL or fall back to environment variable
    const finalRpcUrl = rpcUrl || process.env.NEXT_PUBLIC_SOLANA_RPC_URL || 'https://api.devnet.solana.com';
    this.solanaNetwork = network || process.env.NEXT_PUBLIC_SOLANA_NETWORK || 'devnet';
    this.solanaCommitment = commitment || (process.env.NEXT_PUBLIC_SOLANA_COMMITMENT as any) || 'confirmed';
    
    this.connection = new Connection(finalRpcUrl, this.solanaCommitment);
  }

  /**
   * Calculate fee amount based on tier percentage
   */
  private calculateFee(baseAmount: number, tier: number): { fee: number; feePercentage: number } {
    const feePercentage = this.tierFees[tier] || 3;
    const fee = Math.round((baseAmount * feePercentage) / 100);
    return { fee, feePercentage };
  }

  /**
   * Create a Solana payment transaction (unsigned)
   * Frontend will sign and send this transaction
   */
  async createPaymentTransaction(config: SolanaPaymentConfig): Promise<SolanaPaymentResult> {
    try {
      // Validate addresses
      const senderPubkey = new PublicKey(config.senderAddress);
      const recipientPubkey = new PublicKey(config.recipientAddress);

      // Calculate fee
      const { fee, feePercentage } = this.calculateFee(config.baseAmount, config.tier);
      const totalAmount = config.baseAmount + fee;

      // Get recent blockhash
      const { blockhash, lastValidBlockHeight } = await this.connection.getLatestBlockhash();

      // Create transaction
      const transaction = new Transaction().add(
        SystemProgram.transfer({
          fromPubkey: senderPubkey,
          toPubkey: recipientPubkey,
          lamports: totalAmount,
        })
      );

      transaction.recentBlockhash = blockhash;
      transaction.feePayer = senderPubkey;

      // Serialize for frontend signing
      const serialized = transaction.serialize({
        requireAllSignatures: false,
        verifySignatures: false,
      });

      return {
        success: true,
        chargeAmount: totalAmount,
        feePercentage,
        message: `Solana payment ready on ${this.solanaNetwork}. Charge: ${feePercentage}% fee = ${(fee / LAMPORTS_PER_SOL).toFixed(6)} SOL. Total: ${(totalAmount / LAMPORTS_PER_SOL).toFixed(6)} SOL`,
        signature: Buffer.from(serialized).toString('base64'),
      };
    } catch (error) {
      return {
        success: false,
        chargeAmount: 0,
        feePercentage: 0,
        message: `Failed to create transaction: ${error instanceof Error ? error.message : String(error)}`,
        error: error instanceof Error ? error.message : String(error),
      };
    }
  }

  /**
   * Process a signed Solana transaction
   * Call this after user signs the transaction on frontend
   */
  async confirmPayment(signedTransactionBase64: string): Promise<SolanaPaymentResult> {
    try {
      const transactionBuffer = Buffer.from(signedTransactionBase64, 'base64');
      const transaction = Transaction.from(transactionBuffer);

      // Send transaction
      const signature = await this.connection.sendRawTransaction(transaction.serialize());

      // Wait for confirmation
      const confirmation = await this.connection.confirmTransaction(signature, this.solanaCommitment);

      if (confirmation.value.err) {
        return {
          success: false,
          chargeAmount: 0,
          feePercentage: 0,
          message: `Transaction failed: ${confirmation.value.err}`,
          error: String(confirmation.value.err),
        };
      }

      return {
        success: true,
        signature,
        chargeAmount: 0,
        feePercentage: 0,
        message: `Payment confirmed on ${this.solanaNetwork}! Signature: ${signature}`,
      };
    } catch (error) {
      return {
        success: false,
        chargeAmount: 0,
        feePercentage: 0,
        message: `Failed to confirm payment: ${error instanceof Error ? error.message : String(error)}`,
        error: error instanceof Error ? error.message : String(error),
      };
    }
  }

  /**
   * Get wallet balance in SOL
   */
  async getBalance(walletAddress: string): Promise<number> {
    try {
      const pubkey = new PublicKey(walletAddress);
      const balance = await this.connection.getBalance(pubkey);
      return balance / LAMPORTS_PER_SOL;
    } catch (error) {
      console.error('Failed to get balance:', error);
      return 0;
    }
  }

  /**
   * Verify a transaction signature
   */
  async verifyTransaction(signature: string): Promise<boolean> {
    try {
      const transaction = await this.connection.getTransaction(signature);
      return transaction !== null && transaction.meta?.err === null;
    } catch (error) {
      console.error('Failed to verify transaction:', error);
      return false;
    }
  }

  /**
   * Get transaction details
   */
  async getTransactionDetails(signature: string) {
    try {
      const transaction = await this.connection.getTransaction(signature);
      if (!transaction) {
        return null;
      }

      return {
        signature,
        slot: transaction.slot,
        blockTime: transaction.blockTime,
        success: transaction.meta?.err === null,
        fee: transaction.meta?.fee,
        preBalances: transaction.meta?.preBalances,
        postBalances: transaction.meta?.postBalances,
      };
    } catch (error) {
      console.error('Failed to get transaction details:', error);
      return null;
    }
  }

  /**
   * Get fee breakdown for a payment
   */
  getFeeBreakdown(baseAmount: number, tier: number): {
    baseAmount: number;
    feePercentage: number;
    feeAmount: number;
    totalAmount: number;
    inSol: {
      base: number;
      fee: number;
      total: number;
    };
  } {
    const { fee, feePercentage } = this.calculateFee(baseAmount, tier);
    const totalAmount = baseAmount + fee;

    return {
      baseAmount,
      feePercentage,
      feeAmount: fee,
      totalAmount,
      inSol: {
        base: baseAmount / LAMPORTS_PER_SOL,
        fee: fee / LAMPORTS_PER_SOL,
        total: totalAmount / LAMPORTS_PER_SOL,
      },
    };
  }

  /**
   * Convert SOL to Lamports
   */
  static solToLamports(sol: number): number {
    return Math.round(sol * LAMPORTS_PER_SOL);
  }

  /**
   * Convert Lamports to SOL
   */
  static lamportsToSol(lamports: number): number {
    return lamports / LAMPORTS_PER_SOL;
  }

  /**
   * Get network info
   */
  getNetworkInfo() {
    return {
      network: this.solanaNetwork,
      commitment: this.solanaCommitment,
      rpcUrl: this.connection.rpcEndpoint,
    };
  }
}

/**
 * Hook for React components
 * Usage: const solanaHandler = useSolanaPayment()
 */
export function useSolanaPayment() {
  const handler = new SolanaPaymentHandler();

  return {
    createPaymentTransaction: (config: SolanaPaymentConfig) =>
      handler.createPaymentTransaction(config),
    confirmPayment: (signedTx: string) => handler.confirmPayment(signedTx),
    getBalance: (address: string) => handler.getBalance(address),
    verifyTransaction: (signature: string) => handler.verifyTransaction(signature),
    getTransactionDetails: (signature: string) => handler.getTransactionDetails(signature),
    getFeeBreakdown: (baseAmount: number, tier: number) =>
      handler.getFeeBreakdown(baseAmount, tier),
    getNetworkInfo: () => handler.getNetworkInfo(),
  };
}

/**
 * Solana Wallet Connection Utilities
 */
export const SolanaWalletUtils = {
  /**
   * Check if Phantom wallet is available
   */
  isPhantomAvailable(): boolean {
    return typeof window !== 'undefined' && 'solana' in window;
  },

  /**
   * Connect to Phantom wallet
   */
  async connectWallet(): Promise<string | null> {
    try {
      if (!this.isPhantomAvailable()) {
        throw new Error('Phantom wallet not found. Please install it from https://phantom.app');
      }

      const { solana } = window as any;
      const response = await solana.connect();
      return response.publicKey.toString();
    } catch (error) {
      console.error('Failed to connect wallet:', error);
      return null;
    }
  },

  /**
   * Disconnect from Phantom wallet
   */
  async disconnectWallet(): Promise<void> {
    try {
      if (this.isPhantomAvailable()) {
        const { solana } = window as any;
        await solana.disconnect();
      }
    } catch (error) {
      console.error('Failed to disconnect wallet:', error);
    }
  },

  /**
   * Get connected wallet address
   */
  async getConnectedWallet(): Promise<string | null> {
    try {
      if (!this.isPhantomAvailable()) {
        return null;
      }

      const { solana } = window as any;
      if (solana.isConnected) {
        return solana.publicKey.toString();
      }
      return null;
    } catch (error) {
      console.error('Failed to get connected wallet:', error);
      return null;
    }
  },

  /**
   * Sign a transaction with Phantom
   */
  async signTransaction(transaction: Transaction): Promise<Transaction | null> {
    try {
      if (!this.isPhantomAvailable()) {
        throw new Error('Phantom wallet not found');
      }

      const { solana } = window as any;
      const signedTransaction = await solana.signTransaction(transaction);
      return signedTransaction;
    } catch (error) {
      console.error('Failed to sign transaction:', error);
      return null;
    }
  },

  /**
   * Sign multiple transactions with Phantom
   */
  async signAllTransactions(transactions: Transaction[]): Promise<Transaction[] | null> {
    try {
      if (!this.isPhantomAvailable()) {
        throw new Error('Phantom wallet not found');
      }

      const { solana } = window as any;
      const signedTransactions = await solana.signAllTransactions(transactions);
      return signedTransactions;
    } catch (error) {
      console.error('Failed to sign transactions:', error);
      return null;
    }
  },

  /**
   * Sign a message with Phantom
   */
  async signMessage(message: string): Promise<{ signature: string; publicKey: string } | null> {
    try {
      if (!this.isPhantomAvailable()) {
        throw new Error('Phantom wallet not found');
      }

      const { solana } = window as any;
      const encodedMessage = new TextEncoder().encode(message);
      const { signature, publicKey } = await solana.signMessage(encodedMessage);
      return {
        signature: Buffer.from(signature).toString('base64'),
        publicKey: publicKey.toString(),
      };
    } catch (error) {
      console.error('Failed to sign message:', error);
      return null;
    }
  },
};

/**
 * Get default Solana handler with environment config
 */
export function getDefaultSolanaHandler(): SolanaPaymentHandler {
  return new SolanaPaymentHandler(
    process.env.NEXT_PUBLIC_SOLANA_RPC_URL,
    process.env.NEXT_PUBLIC_SOLANA_NETWORK,
    process.env.NEXT_PUBLIC_SOLANA_COMMITMENT as any
  );
}