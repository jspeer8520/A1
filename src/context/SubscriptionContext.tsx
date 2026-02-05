'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  SubscriptionTier,
  StoreProfile,
  AIAgentType,
  TIER_FEATURES,
  TIER_FEES,
} from '@/types/subscription';
import { useWallet } from '@solana/wallet-adapter-react';

interface SubscriptionContextType {
  tier: SubscriptionTier | null;
  storeProfile: StoreProfile | null;
  loading: boolean;
  hasFeature: (agent: AIAgentType) => boolean;
  getTierName: () => string;
  getTierFee: () => number;
  getAvailableAgents: () => AIAgentType[];
  updateTier: (newTier: SubscriptionTier) => Promise<void>;
}

const SubscriptionContext = createContext<SubscriptionContextType | undefined>(
  undefined
);

export function SubscriptionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { publicKey } = useWallet();
  const [tier, setTier] = useState<SubscriptionTier | null>(null);
  const [storeProfile, setStoreProfile] = useState<StoreProfile | null>(null);
  const [loading, setLoading] = useState(true);

  // Load store profile from localStorage (initially) and blockchain (eventually)
  useEffect(() => {
    const loadSubscription = async () => {
      if (!publicKey) {
        setTier(null);
        setStoreProfile(null);
        setLoading(false);
        return;
      }

      try {
        // Try to load from localStorage first (for demo/caching)
        const cachedProfile = localStorage.getItem(
          `store_profile_${publicKey.toBase58()}`
        );
        if (cachedProfile) {
          const profile: StoreProfile = JSON.parse(cachedProfile);
          setStoreProfile(profile);
          setTier(profile.subscriptionTier);
        }

        // TODO: Load from blockchain (Solana account data)
        // This will fetch the NFT metadata and verify tier on-chain
      } catch (error) {
        console.error('Failed to load subscription:', error);
      } finally {
        setLoading(false);
      }
    };

    loadSubscription();
  }, [publicKey]);

  const hasFeature = (agent: AIAgentType): boolean => {
    if (!tier) return false;
    return TIER_FEATURES[tier].includes(agent);
  };

  const getTierName = (): string => {
    if (!tier) return 'No Subscription';
    const tierNames: Record<SubscriptionTier, string> = {
      [SubscriptionTier.BASIC]: 'Basic',
      [SubscriptionTier.GROWTH]: 'Growth',
      [SubscriptionTier.ANALYTICS]: 'Analytics+',
      [SubscriptionTier.COMMERCE]: 'Commerce Pro',
      [SubscriptionTier.ENTERPRISE]: 'Enterprise',
      [SubscriptionTier.ULTIMATE]: 'Ultimate',
    };
    return tierNames[tier];
  };

  const getTierFee = (): number => {
    if (!tier) return 0;
    return TIER_FEES[tier];
  };

  const getAvailableAgents = (): AIAgentType[] => {
    if (!tier) return [];
    return TIER_FEATURES[tier];
  };

  const updateTier = async (newTier: SubscriptionTier): Promise<void> => {
    if (!publicKey || !storeProfile) {
      throw new Error('No wallet connected or store profile loaded');
    }

    // TODO: Implement tier upgrade/downgrade
    // 1. Burn old NFT (if exists)
    // 2. Mint new StoreIdentityNFT with new tier
    // 3. Update store profile
    // 4. Emit subscription event

    const updatedProfile: StoreProfile = {
      ...storeProfile,
      subscriptionTier: newTier,
      updatedAt: Date.now(),
    };

    localStorage.setItem(
      `store_profile_${publicKey.toBase58()}`,
      JSON.stringify(updatedProfile)
    );

    setTier(newTier);
    setStoreProfile(updatedProfile);
  };

  return (
    <SubscriptionContext.Provider
      value={{
        tier,
        storeProfile,
        loading,
        hasFeature,
        getTierName,
        getTierFee,
        getAvailableAgents,
        updateTier,
      }}
    >
      {children}
    </SubscriptionContext.Provider>
  );
}

export function useSubscription() {
  const context = useContext(SubscriptionContext);
  if (!context) {
    throw new Error('useSubscription must be used within SubscriptionProvider');
  }
  return context;
}
