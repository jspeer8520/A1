'use client';

import React from 'react';
import {
  SubscriptionTier,
  TIER_INFO,
  AI_AGENT_NAMES,
  TIER_FEES,
} from '@/types/subscription';

interface TierComparisonProps {
  selectedTier?: SubscriptionTier;
  onSelectTier: (tier: SubscriptionTier) => void;
  readOnly?: boolean;
}

export function TierComparison({
  selectedTier,
  onSelectTier,
  readOnly = false,
}: TierComparisonProps) {
  const tiers: SubscriptionTier[] = [
    SubscriptionTier.BASIC,
    SubscriptionTier.GROWTH,
    SubscriptionTier.ANALYTICS,
    SubscriptionTier.COMMERCE,
    SubscriptionTier.ENTERPRISE,
    SubscriptionTier.ULTIMATE,
  ];

  return (
    <div className="w-full">
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-2">Choose Your Subscription Tier</h2>
        <p className="text-gray-400">
          Select a tier to unlock OPTIK AI and advanced features. You can upgrade anytime.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tiers.map((tier) => {
          const info = TIER_INFO[tier];
          const fee = TIER_FEES[tier];
          const isSelected = selectedTier === tier;

          return (
            <div
              key={tier}
              className={`relative rounded-lg border-2 p-6 transition-all cursor-pointer ${
                isSelected
                  ? 'border-blue-500 bg-blue-500/10'
                  : 'border-gray-700 bg-gray-900 hover:border-gray-600'
              } ${readOnly ? 'cursor-default' : ''}`}
              onClick={() => !readOnly && onSelectTier(tier)}
            >
              {isSelected && (
                <div className="absolute top-3 right-3 bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                  Selected
                </div>
              )}

              <div className="mb-4">
                <h3 className="text-xl font-bold mb-1">{info.name}</h3>
                <p className="text-gray-400 text-sm mb-4">{info.description}</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold">{fee}%</span>
                  <span className="text-gray-400">platform fee</span>
                </div>
              </div>

              <div className="border-t border-gray-700 pt-4">
                <p className="text-sm font-semibold text-gray-300 mb-3">
                  {info.agents.length === 0
                    ? 'Dashboard Only'
                    : `${info.agents.length} OPTIK AI`}
                </p>

                <div className="space-y-2">
                  {info.agents.length === 0 ? (
                    <p className="text-gray-500 text-sm">
                      Basic store management and dashboard access
                    </p>
                  ) : (
                    info.agents.map((agent) => (
                      <div key={agent} className="flex items-start gap-2">
                        <svg
                          className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="text-sm text-gray-300">
                          {AI_AGENT_NAMES[agent]}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {!readOnly && (
                <button
                  className={`w-full mt-6 py-2 rounded-lg font-medium transition-colors ${
                    isSelected
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                  onClick={() => onSelectTier(tier)}
                >
                  {isSelected ? 'Selected' : 'Choose'}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
