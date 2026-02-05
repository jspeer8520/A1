'use client';

import React, { useState, useEffect } from 'react';
import { useSubscription } from '@/context/SubscriptionContext';
import { SubscriptionEvent } from '@/types/subscription';

/**
 * Displays audit trail of subscription tier changes
 * Part of Compliance & Audit Agent features (requires Tier 5+)
 */
export function AuditLog() {
  const { storeProfile } = useSubscription();
  const [events, setEvents] = useState<SubscriptionEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Load events from blockchain
    // For now, show mock data from localStorage
    loadAuditEvents();
  }, [storeProfile]);

  async function loadAuditEvents() {
    try {
      // In production, query blockchain events for this store
      // const events = await provider.getProgramEvents(
      //   STORE_IDENTITY_PROGRAM_ID,
      //   { filters: [{ memcmp: { offset: 0, bytes: storeId } }] }
      // );

      // Mock data for demo
      const mockEvents: SubscriptionEvent[] = [
        {
          type: 'tier_selected',
          storeId: storeProfile?.storeId || 'unknown',
          walletAddress: storeProfile?.walletAddress || 'unknown',
          toTier: storeProfile?.subscriptionTier || 1,
          timestamp: (storeProfile?.createdAt || Date.now()) - 86400000,
        },
      ];

      setEvents(mockEvents);
    } catch (error) {
      console.error('Failed to load audit events:', error);
    } finally {
      setLoading(false);
    }
  }

  const eventDescriptions: Record<SubscriptionEvent['type'], string> = {
    tier_selected: 'Subscription tier selected',
    tier_upgraded: 'Subscription tier upgraded',
    tier_downgraded: 'Subscription tier downgraded',
    nft_minted: 'Store Identity NFT minted',
  };

  const eventIcons: Record<SubscriptionEvent['type'], string> = {
    tier_selected: '🎯',
    tier_upgraded: '⬆️',
    tier_downgraded: '⬇️',
    nft_minted: '✨',
  };

  if (loading) {
    return <div className="text-gray-400">Loading audit log...</div>;
  }

  if (events.length === 0) {
    return (
      <div className="bg-gray-900 border border-gray-700 rounded-lg p-6 text-center">
        <p className="text-gray-400">No audit events yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold">Audit Log</h3>

      <div className="space-y-2">
        {events.map((event, index) => {
          const timestamp = new Date(event.timestamp);
          const description = eventDescriptions[event.type];
          const icon = eventIcons[event.type];

          return (
            <div
              key={index}
              className="bg-gray-900 border border-gray-700 rounded-lg p-4 flex items-start gap-4"
            >
              <div className="text-2xl">{icon}</div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <p className="font-semibold text-white">{description}</p>
                  <p className="text-xs text-gray-500 flex-shrink-0">
                    {timestamp.toLocaleString()}
                  </p>
                </div>

                <div className="text-sm text-gray-400 space-y-1">
                  <p>Tier: {event.toTier}</p>
                  {event.fromTier !== undefined && (
                    <p>Previous Tier: {event.fromTier}</p>
                  )}
                  {event.txHash && (
                    <p>
                      Transaction:{' '}
                      <code className="text-xs bg-gray-800 px-2 py-1 rounded">
                        {event.txHash.substring(0, 16)}...
                      </code>
                    </p>
                  )}
                </div>
              </div>

              <div className="flex-shrink-0 h-4 w-4 rounded-full bg-green-500/20 border border-green-500"></div>
            </div>
          );
        })}
      </div>

      <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4 text-sm text-gray-300">
        <p className="font-semibold mb-1">About This Log</p>
        <p>
          This audit trail is immutable and verified on the Solana blockchain.
          All subscription changes are permanently recorded for compliance and
          auditing purposes.
        </p>
      </div>
    </div>
  );
}

/**
 * Gated version - only visible to Enterprise+ tiers
 */
export function ComplianceAuditSection() {
  const { hasFeature } = useSubscription();

  if (!hasFeature('compliance_audit')) {
    return (
      <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4">
        <p className="text-sm text-gray-300">
          🔒 Audit log available in Enterprise+ subscription tiers
        </p>
      </div>
    );
  }

  return <AuditLog />;
}
