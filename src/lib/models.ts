// MongoDB collection names and interfaces
export interface User {
  _id?: string;
  walletAddress: string;
  email?: string;
  storeName?: string;
  subscriptionTier: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Store {
  _id?: string;
  storeId: string;
  walletAddress: string;
  legalBusinessName?: string;
  dbaName?: string;
  website?: string;
  subscriptionTier: number;
  nftMintAddress?: string;
  verified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface SubscriptionEvent {
  _id?: string;
  type: 'tier_selected' | 'tier_upgraded' | 'tier_downgraded' | 'nft_minted';
  storeId: string;
  walletAddress: string;
  fromTier?: number;
  toTier: number;
  timestamp: Date;
  txHash?: string;
}

// Collection names
export const COLLECTIONS = {
  users: 'users',
  stores: 'stores',
  subscriptionEvents: 'subscription_events',
} as const;
