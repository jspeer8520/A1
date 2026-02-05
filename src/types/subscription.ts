/**
 * Subscription Tier System
 * 6-tier model with feature progression and platform fee structure
 */

export enum SubscriptionTier {
  BASIC = 1,           // 3% platform fee
  GROWTH = 2,          // 5% platform fee
  ANALYTICS = 3,       // 7% platform fee
  COMMERCE = 4,        // 9% platform fee
  ENTERPRISE = 5,      // 12% platform fee
  ULTIMATE = 6,        // 15% platform fee
}

export const TIER_FEES: Record<SubscriptionTier, number> = {
  [SubscriptionTier.BASIC]: 3,
  [SubscriptionTier.GROWTH]: 5,
  [SubscriptionTier.ANALYTICS]: 7,
  [SubscriptionTier.COMMERCE]: 9,
  [SubscriptionTier.ENTERPRISE]: 12,
  [SubscriptionTier.ULTIMATE]: 15,
};

export const TIER_NAMES: Record<SubscriptionTier, string> = {
  [SubscriptionTier.BASIC]: 'Basic',
  [SubscriptionTier.GROWTH]: 'Growth',
  [SubscriptionTier.ANALYTICS]: 'Analytics+',
  [SubscriptionTier.COMMERCE]: 'Commerce Pro',
  [SubscriptionTier.ENTERPRISE]: 'Enterprise',
  [SubscriptionTier.ULTIMATE]: 'Ultimate',
};

export type AIAgentType =
  | 'commerce_operations'
  | 'marketing_growth'
  | 'customer_intelligence'
  | 'wallet_payments'
  | 'compliance_audit'
  | 'engineering_enhancement';

export const TIER_FEATURES: Record<SubscriptionTier, AIAgentType[]> = {
  [SubscriptionTier.BASIC]: [],
  [SubscriptionTier.GROWTH]: ['customer_intelligence'],
  [SubscriptionTier.ANALYTICS]: ['customer_intelligence', 'engineering_enhancement'],
  [SubscriptionTier.COMMERCE]: [
    'customer_intelligence',
    'engineering_enhancement',
    'marketing_growth',
  ],
  [SubscriptionTier.ENTERPRISE]: [
    'customer_intelligence',
    'engineering_enhancement',
    'marketing_growth',
    'compliance_audit',
  ],
  [SubscriptionTier.ULTIMATE]: [
    'customer_intelligence',
    'engineering_enhancement',
    'marketing_growth',
    'compliance_audit',
    'commerce_operations',
    'wallet_payments',
  ],
};

export const AI_AGENT_NAMES: Record<AIAgentType, string> = {
  commerce_operations: 'Commerce Operations',
  marketing_growth: 'Marketing & Growth',
  customer_intelligence: 'Customer Intelligence',
  wallet_payments: 'Wallet & Payments',
  compliance_audit: 'Compliance & Audit',
  engineering_enhancement: 'Engineering & Enhancement',
};

export interface TierFeatureInfo {
  name: string;
  description: string;
  agents: AIAgentType[];
  fee: number;
  pricePerMonth?: number;
}

export const TIER_INFO: Record<SubscriptionTier, TierFeatureInfo> = {
  [SubscriptionTier.BASIC]: {
    name: 'Basic',
    description: 'Essential dashboard and store management',
    agents: [],
    fee: 3,
  },
  [SubscriptionTier.GROWTH]: {
    name: 'Growth',
    description: 'Customer insights and behavior analysis',
    agents: ['customer_intelligence'],
    fee: 5,
  },
  [SubscriptionTier.ANALYTICS]: {
    name: 'Analytics+',
    description: 'Advanced analytics with engineering recommendations',
    agents: ['customer_intelligence', 'engineering_enhancement'],
    fee: 7,
  },
  [SubscriptionTier.COMMERCE]: {
    name: 'Commerce Pro',
    description: 'Full commerce suite with viral marketing AI',
    agents: [
      'customer_intelligence',
      'engineering_enhancement',
      'marketing_growth',
    ],
    fee: 9,
  },
  [SubscriptionTier.ENTERPRISE]: {
    name: 'Enterprise',
    description: 'Enterprise-grade with compliance and governance',
    agents: [
      'customer_intelligence',
      'engineering_enhancement',
      'marketing_growth',
      'compliance_audit',
    ],
    fee: 12,
  },
  [SubscriptionTier.ULTIMATE]: {
    name: 'Ultimate',
    description: 'Complete OptiK ecosystem with all OPTIK AI',
    agents: [
      'customer_intelligence',
      'engineering_enhancement',
      'marketing_growth',
      'compliance_audit',
      'commerce_operations',
      'wallet_payments',
    ],
    fee: 15,
  },
};

export interface StoreProfile {
  storeId: string;
  walletAddress: string;
  nftMintAddress?: string;
  subscriptionTier: SubscriptionTier;
  legalBusinessName: string;
  dbaName?: string;
  contactEmail: string;
  website: string;
  jurisdiction: string;
  businessType: string;
  createdAt: number;
  updatedAt: number;
}

export interface StoreIdentityNFTMetadata {
  name: string;
  symbol: string;
  description: string;
  image: string;
  attributes: {
    tier: number;
    storeName: string;
    walletAddress: string;
    createdAt: number;
    jurisdictionallyCompliant: boolean;
    feesActive: boolean;
  };
}

export interface SubscriptionEvent {
  type: 'tier_selected' | 'tier_upgraded' | 'tier_downgraded' | 'nft_minted';
  storeId: string;
  walletAddress: string;
  fromTier?: SubscriptionTier;
  toTier: SubscriptionTier;
  timestamp: number;
  txHash?: string;
}
