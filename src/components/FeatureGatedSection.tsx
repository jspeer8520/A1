'use client';

import React from 'react';
import { useSubscription } from '@/context/SubscriptionContext';
import { AIAgentType, AI_AGENT_NAMES, TIER_INFO } from '@/types/subscription';

interface FeatureGatedSectionProps {
  feature: AIAgentType;
  children: React.ReactNode;
  fallback?: React.ReactNode;
  showUpgradePrompt?: boolean;
}

/**
 * Renders children only if user has access to the feature.
 * Shows upgrade prompt or fallback content if no access.
 */
export function FeatureGatedSection({
  feature,
  children,
  fallback,
  showUpgradePrompt = true,
}: FeatureGatedSectionProps) {
  const { hasFeature, tier } = useSubscription();

  if (hasFeature(feature)) {
    return <>{children}</>;
  }

  // No access - show fallback or upgrade prompt
  if (fallback) {
    return <>{fallback}</>;
  }

  if (!showUpgradePrompt || !tier) {
    return null;
  }

  // Find next tier that includes this feature
  const nextTierWithFeature = Object.entries(TIER_INFO).find(
    ([tierKey, info]) =>
      info.agents.includes(feature) &&
      parseInt(tierKey) > tier
  );

  return (
    <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-semibold text-gray-300 mb-1">
            🔒 {AI_AGENT_NAMES[feature]}
          </p>
          <p className="text-xs text-gray-400">
            This feature is available in higher subscription tiers.
          </p>
          {nextTierWithFeature && (
            <p className="text-xs text-blue-300 mt-2">
              Upgrade to unlock this agent
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Renders children with a badge if feature is locked
 */
export function FeatureBadge({
  feature,
  children,
}: {
  feature: AIAgentType;
  children: React.ReactNode;
}) {
  const { hasFeature } = useSubscription();

  return (
    <div className="relative">
      {!hasFeature(feature) && (
        <div className="absolute inset-0 bg-gray-900/50 rounded-lg backdrop-blur-sm flex items-center justify-center z-10">
          <span className="text-xs font-semibold text-gray-300">
            🔒 Locked
          </span>
        </div>
      )}
      <div className={!hasFeature(feature) ? 'opacity-50 pointer-events-none' : ''}>
        {children}
      </div>
    </div>
  );
}
