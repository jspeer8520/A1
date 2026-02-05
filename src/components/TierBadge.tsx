'use client';

import React from 'react';
import { useSubscription } from '@/context/SubscriptionContext';
import { SubscriptionTier, TIER_INFO } from '@/types/subscription';

interface TierBadgeProps {
  size?: 'sm' | 'md' | 'lg';
  showFee?: boolean;
  clickable?: boolean;
  onClick?: () => void;
}

const TIER_COLORS: Record<SubscriptionTier, string> = {
  [SubscriptionTier.BASIC]: 'bg-gray-700 text-gray-100',
  [SubscriptionTier.GROWTH]: 'bg-blue-700 text-blue-100',
  [SubscriptionTier.ANALYTICS]: 'bg-purple-700 text-purple-100',
  [SubscriptionTier.COMMERCE]: 'bg-cyan-700 text-cyan-100',
  [SubscriptionTier.ENTERPRISE]: 'bg-green-700 text-green-100',
  [SubscriptionTier.ULTIMATE]: 'bg-yellow-700 text-yellow-100',
};

export function TierBadge({
  size = 'md',
  showFee = true,
  clickable = false,
  onClick,
}: TierBadgeProps) {
  const { tier, getTierName, getTierFee, loading } = useSubscription();

  if (loading) {
    return (
      <div className={`${size === 'sm' ? 'px-2 py-1 text-xs' : 'px-3 py-2 text-sm'} rounded-full bg-gray-700 text-gray-300 animate-pulse`}>
        Loading...
      </div>
    );
  }

  if (!tier) {
    return (
      <div className={`${size === 'sm' ? 'px-2 py-1 text-xs' : 'px-3 py-2 text-sm'} rounded-full bg-gray-700 text-gray-300`}>
        No Subscription
      </div>
    );
  }

  const tierInfo = TIER_INFO[tier];
  const colors = TIER_COLORS[tier];
  const fee = getTierFee();

  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-2 text-sm',
    lg: 'px-4 py-2 text-base',
  };

  return (
    <div
      className={`${sizeClasses[size]} rounded-full ${colors} font-medium ${
        clickable ? 'cursor-pointer hover:opacity-80' : ''
      }`}
      onClick={onClick}
    >
      {tierInfo.name} {showFee && `(${fee}%)`}
    </div>
  );
}

export function TierUpgradePrompt({ currentTier }: { currentTier: SubscriptionTier | null }) {
  if (!currentTier || currentTier === SubscriptionTier.ULTIMATE) {
    return null;
  }

  const nextTier = (currentTier + 1) as SubscriptionTier;
  const nextInfo = TIER_INFO[nextTier];

  return (
    <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4 mb-4">
      <p className="text-sm text-gray-300 mb-2">
        Unlock more features with the <strong>{nextInfo.name}</strong> tier
      </p>
      <div className="flex flex-wrap gap-2">
        {nextInfo.agents.slice(0, 3).map((agent) => (
          <span
            key={agent}
            className="text-xs bg-blue-900/50 px-2 py-1 rounded text-blue-200"
          >
            + {agent.replace(/_/g, ' ')}
          </span>
        ))}
      </div>
    </div>
  );
}
