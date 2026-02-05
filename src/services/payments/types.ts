export enum PaymentMethod {
  STRIPE = 'stripe',
  PAYPAL = 'paypal',
  SOLANA = 'solana'
}

export enum MerchantTier {
  BASIC = 'basic',
  BRONZE = 'bronze',
  SILVER = 'silver',
  GOLD = 'gold',
  PLATINUM = 'platinum',
  ENTERPRISE = 'enterprise'
}

export enum TransactionStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
  FAILED = 'failed',
  REFUNDED = 'refunded'
}

export enum ReconciliationStatus {
  PENDING = 'pending',
  MATCHED = 'matched',
  DISCREPANCY = 'discrepancy'
}

export interface Transaction {
  id: string;
  orderId: string;
  merchantId: string;
  customerId?: string;
  grossAmount: number;
  platformFee: number;
  netAmount: number;
  paymentMethod: PaymentMethod;
  transactionId: string;
  processorTransactionId?: string;
  merchantTier: MerchantTier;
  status: TransactionStatus;
  timestamp: Date;
  webhookProcessed: boolean;
  reconciliationStatus: ReconciliationStatus;
}

export interface PaymentRequest {
  orderId: string;
  merchantId: string;
  customerId?: string;
  amount: number;
  paymentMethod: PaymentMethod;
  merchantTier: MerchantTier;
  returnUrl?: string;
  cancelUrl?: string;
}

export interface PaymentResponse {
  success: boolean;
  transactionId?: string;
  paymentUrl?: string;
  error?: string;
}

export interface FeeCalculation {
  grossAmount: number;
  platformFee: number;
  netAmount: number;
  feeRate: number;
}

export interface WebhookEvent {
  id: string;
  type: string;
  processor: PaymentMethod;
  data: any;
  signature?: string;
  timestamp: Date;
}

export interface MerchantAccount {
  id: string;
  stripeAccountId?: string;
  paypalMerchantId?: string;
  solanaWalletAddress?: string;
  tier: MerchantTier;
  isActive: boolean;
}
