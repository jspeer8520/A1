'use client';

import React, { useState } from 'react';
import { useSubscription } from '@/context/SubscriptionContext';
import { SubscriptionTier, TIER_INFO, TIER_FEES, AI_AGENT_NAMES } from '@/types/subscription';
import { TierComparison } from './TierComparison';

/**
 * Tier management interface allowing stores to upgrade/downgrade
 * Located in dashboard settings page
 */
export function TierManagement() {
  const { tier, getTierName, getTierFee, updateTier, storeProfile } =
    useSubscription();
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [selectedNewTier, setSelectedNewTier] = useState<SubscriptionTier | null>(
    null
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!tier || !storeProfile) {
    return <div className="text-gray-400">Loading subscription info...</div>;
  }

  const currentTierInfo = TIER_INFO[tier];
  const currentFee = getTierFee();

  async function handleTierChange() {
    if (!selectedNewTier) return;

    setLoading(true);
    setError('');

    try {
      await updateTier(selectedNewTier);
      setShowUpgradeModal(false);
      setSelectedNewTier(null);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to update tier'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Current Tier Info */}
      <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
        <h3 className="text-lg font-bold mb-4">Current Subscription</h3>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div>
            <p className="text-gray-400 text-sm">Tier</p>
            <p className="text-2xl font-bold text-white mt-1">
              {currentTierInfo.name}
            </p>
          </div>
          <div>
            <p className="text-gray-400 text-sm">Platform Fee</p>
            <p className="text-2xl font-bold text-blue-400 mt-1">
              {currentFee}% of gross revenue
            </p>
          </div>
        </div>

        <div className="mb-6">
          <p className="text-gray-400 text-sm mb-3">Included OPTIK AI:</p>
          <div className="flex flex-wrap gap-2">
            {currentTierInfo.agents.length === 0 ? (
              <span className="text-gray-500">Basic dashboard only</span>
            ) : (
              currentTierInfo.agents.map((agent) => (
                <span
                  key={agent}
                  className="bg-blue-900/50 text-blue-200 px-3 py-1 rounded-full text-sm"
                >
                  {AI_AGENT_NAMES[agent]}
                </span>
              ))
            )}
          </div>
        </div>

        {tier < 6 && (
          <button
            onClick={() => setShowUpgradeModal(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-colors"
          >
            Upgrade Tier
          </button>
        )}
        {tier === 6 && (
          <p className="text-green-400 text-sm">
            ✓ You have the highest tier available
          </p>
        )}
      </div>

      {/* Upgrade Modal */}
      {showUpgradeModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-gray-900 border border-gray-700 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h3 className="text-xl font-bold mb-4">Select New Tier</h3>

              {error && (
                <div className="bg-red-900/30 border border-red-700 text-red-300 px-4 py-3 rounded-md text-sm mb-4">
                  {error}
                </div>
              )}

              <div className="mb-6">
                <TierComparison
                  selectedTier={selectedNewTier || undefined}
                  onSelectTier={setSelectedNewTier}
                />
              </div>

              {selectedNewTier && (
                <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 mb-6">
                  <p className="text-sm text-gray-400 mb-2">Change Summary:</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-300">
                        {currentTierInfo.name} (${currentFee}%)
                      </p>
                      <p className="text-gray-500 text-sm">Current</p>
                    </div>
                    <span className="text-gray-400">→</span>
                    <div>
                      <p className="text-gray-300">
                        {TIER_INFO[selectedNewTier].name} ($
                        {TIER_FEES[selectedNewTier]}%)
                      </p>
                      <p className="text-gray-500 text-sm">New</p>
                    </div>
                  </div>

                  {selectedNewTier > tier && (
                    <p className="text-green-400 text-sm mt-3">
                      ✓ Upgrade unlocks new features
                    </p>
                  )}
                  {selectedNewTier < tier && (
                    <p className="text-yellow-400 text-sm mt-3">
                      ⚠ Downgrade will disable some features
                    </p>
                  )}
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setShowUpgradeModal(false);
                    setSelectedNewTier(null);
                    setError('');
                  }}
                  className="flex-1 bg-gray-800 hover:bg-gray-700 text-white font-bold py-2 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleTierChange}
                  disabled={!selectedNewTier || loading || selectedNewTier === tier}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Processing...' : 'Confirm Change'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
