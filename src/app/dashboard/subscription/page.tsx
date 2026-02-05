'use client';

import React from 'react';
import { useSubscription } from '@/context/SubscriptionContext';
import PipelineLayout from '@/components/PipelineLayout';
import { TierManagement } from '@/components/TierManagement';
import { ComplianceAuditSection } from '@/components/AuditLog';

/**
 * Subscription & Tier Management Page
 * Accessible from: Dashboard → Settings → Subscription
 */
export default function SubscriptionPage() {
  const { storeProfile, loading } = useSubscription();

  if (loading) {
    return (
      <PipelineLayout>
        <div className="text-center py-12">
          <p className="text-gray-400">Loading subscription details...</p>
        </div>
      </PipelineLayout>
    );
  }

  if (!storeProfile) {
    return (
      <PipelineLayout>
        <div className="bg-yellow-900/30 border border-yellow-700 text-yellow-300 px-4 py-3 rounded-md">
          <p className="font-semibold">No subscription found</p>
          <p className="text-sm mt-1">
            Complete onboarding to set up your subscription tier.
          </p>
        </div>
      </PipelineLayout>
    );
  }

  return (
    <PipelineLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">
            Subscription & Billing
          </h1>
          <p className="text-gray-400">
            Manage your OptiK subscription tier and view billing history
          </p>
        </div>

        {/* Store Info */}
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">Store Information</h2>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <p className="text-gray-400 text-sm">Store ID</p>
              <p className="text-white font-mono text-sm mt-1">
                {storeProfile.storeId}
              </p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Wallet Address</p>
              <p className="text-white font-mono text-sm mt-1 break-all">
                {storeProfile.walletAddress}
              </p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Business Name</p>
              <p className="text-white mt-1">
                {storeProfile.legalBusinessName}
              </p>
            </div>
            {storeProfile.dbaName && (
              <div>
                <p className="text-gray-400 text-sm">Trade Name (DBA)</p>
                <p className="text-white mt-1">{storeProfile.dbaName}</p>
              </div>
            )}
            <div>
              <p className="text-gray-400 text-sm">Jurisdiction</p>
              <p className="text-white mt-1">{storeProfile.jurisdiction}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Member Since</p>
              <p className="text-white mt-1">
                {new Date(storeProfile.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>

        {/* Tier Management */}
        <div>
          <TierManagement />
        </div>

        {/* Audit Log (Enterprise+ only) */}
        <div>
          <ComplianceAuditSection />
        </div>

        {/* Billing Info */}
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">Billing Information</h2>

          <div className="space-y-4">
            <div className="bg-gray-800 rounded-lg p-4">
              <p className="text-gray-400 text-sm mb-1">Platform Fee</p>
              <p className="text-2xl font-bold text-blue-400">
                {storeProfile.subscriptionTier === 1
                  ? '3'
                  : storeProfile.subscriptionTier === 2
                    ? '5'
                    : storeProfile.subscriptionTier === 3
                      ? '7'
                      : storeProfile.subscriptionTier === 4
                        ? '9'
                        : storeProfile.subscriptionTier === 5
                          ? '12'
                          : '15'}
                % of gross revenue
              </p>
              <p className="text-gray-400 text-xs mt-2">
                Deducted automatically from your settlements
              </p>
            </div>

            <div className="bg-gray-800 rounded-lg p-4">
              <p className="text-gray-400 text-sm mb-1">This Month (Estimated)</p>
              <p className="text-xl font-bold text-white">$0.00</p>
              <p className="text-gray-400 text-xs mt-2">
                Calculated from transactions received this month
              </p>
            </div>
          </div>

          <p className="text-xs text-gray-500 mt-4">
            💡 Billing is calculated on total gross revenue, deducted at
            settlement.
          </p>
        </div>

        {/* Support */}
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">Need Help?</h2>

          <div className="space-y-2 text-sm text-gray-300">
            <p>
              📧 Email:{' '}
              <a href="mailto:support@optik.eco" className="text-blue-400">
                support@optik.eco
              </a>
            </p>
            <p>
              📖 Documentation:{' '}
              <a href="#" className="text-blue-400">
                docs.optik.eco
              </a>
            </p>
            <p>
              💬 Support Chat: Available in the help menu (bottom right)
            </p>
          </div>
        </div>
      </div>
    </PipelineLayout>
  );
}
