'use client';

import React, { useState } from 'react';
import { useSubscription } from '@/context/SubscriptionContext';
import { FeatureGatedSection } from '@/components/FeatureGatedSection';
import { ComplianceAuditSection } from '@/components/AuditLog';

export default function CompliancePage() {
  const { storeProfile, loading } = useSubscription();
  const [activeTab, setActiveTab] = useState<'logs' | 'policies' | 'reports'>('logs');

  if (loading) {
    return (
      <div className="container mx-auto">
        <div className="text-center py-12">
          <p className="text-gray-400">Loading compliance data...</p>
        </div>
      </div>
    );
  }

  if (!storeProfile) {
    return (
      <div className="container mx-auto space-y-8">
        <h2 className="text-3xl font-bold mb-6 text-white">Compliance & Audit Logs</h2>
        
        {/* Compliance Setup Instructions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-4">
            <h3 className="font-bold text-red-300 mb-3">✓ KYC/KYB Verification</h3>
            <p className="text-sm text-gray-300">Submit business documents and ownership proof</p>
            <p className="text-xs text-gray-400 mt-2">Required for Tier 4+ (compliant settlement)</p>
          </div>
          <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-4">
            <h3 className="font-bold text-red-300 mb-3">📋 OFAC Screening</h3>
            <p className="text-sm text-gray-300">Automatic compliance check against sanctions lists</p>
            <p className="text-xs text-gray-400 mt-2">Real-time monitoring of all transactions</p>
          </div>
          <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-4">
            <h3 className="font-bold text-red-300 mb-3">🔍 Audit Logs</h3>
            <p className="text-sm text-gray-300">View immutable on-chain activity history</p>
            <p className="text-xs text-gray-400 mt-2">Downloadable for regulatory filings</p>
          </div>
        </div>
        
        <div className="bg-yellow-900/30 border border-yellow-700 text-yellow-300 px-4 py-3 rounded-md">
          <p className="font-semibold">No store profile found</p>
          <p className="text-sm mt-1">Complete onboarding first.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto space-y-8">
      {/* Compliance Setup Instructions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-4">
          <h3 className="font-bold text-red-300 mb-3">✓ KYC/KYB Verification</h3>
          <p className="text-sm text-gray-300">Submit business documents and ownership proof</p>
          <p className="text-xs text-gray-400 mt-2">Required for Tier 4+ (compliant settlement)</p>
        </div>
        <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-4">
          <h3 className="font-bold text-red-300 mb-3">📋 OFAC Screening</h3>
          <p className="text-sm text-gray-300">Automatic compliance check against sanctions lists</p>
          <p className="text-xs text-gray-400 mt-2">Real-time monitoring of all transactions</p>
        </div>
        <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-4">
          <h3 className="font-bold text-red-300 mb-3">🔍 Audit Logs</h3>
          <p className="text-sm text-gray-300">View immutable on-chain activity history</p>
          <p className="text-xs text-gray-400 mt-2">Downloadable for regulatory filings</p>
        </div>
      </div>

      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Compliance & Audit Logs</h1>
        <p className="text-gray-400">
          Immutable activity logs, compliance status, and configuration change history.
        </p>
      </div>

      {/* Compliance Status */}
      <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4 text-white">Compliance Status</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-gray-800 rounded-lg p-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full" />
              <p className="text-white font-medium text-sm">KYC/KYB Verification</p>
            </div>
            <p className="text-gray-400 text-xs mt-2">Verified during onboarding</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full" />
              <p className="text-white font-medium text-sm">Platform Agreement</p>
            </div>
            <p className="text-gray-400 text-xs mt-2">Active and signed</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full" />
              <p className="text-white font-medium text-sm">Fee Compliance</p>
            </div>
            <p className="text-gray-400 text-xs mt-2">Revenue router active</p>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-1 bg-gray-900 border border-gray-700 rounded-lg p-1">
        {(['logs', 'policies', 'reports'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              activeTab === tab
                ? 'bg-gray-700 text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {tab === 'logs' ? 'Audit Logs' : tab === 'policies' ? 'Policies' : 'Reports'}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'logs' && (
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4 text-white">Audit Logs</h2>
          <ComplianceAuditSection />
        </div>
      )}

      {activeTab === 'policies' && (
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4 text-white">Active Policies</h2>
          <div className="space-y-3">
            <div className="bg-gray-800 rounded-lg p-4">
              <p className="text-white font-medium">Data Retention Policy</p>
              <p className="text-gray-400 text-xs mt-1">
                All transaction and activity logs are retained on-chain. Off-chain data follows a 7-year retention period.
              </p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4">
              <p className="text-white font-medium">Access Control Policy</p>
              <p className="text-gray-400 text-xs mt-1">
                Role-based access enforced via smart contract. Admin actions require wallet signature verification.
              </p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4">
              <p className="text-white font-medium">Revocation Policy</p>
              <p className="text-gray-400 text-xs mt-1">
                Involuntary termination only for verified compliance violations, processed through MSA-ROOT validation layer.
              </p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'reports' && (
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4 text-white">Compliance Reports</h2>
          <div className="text-center py-8">
            <p className="text-gray-500 text-sm">No reports generated yet.</p>
            <p className="text-gray-600 text-xs mt-1">
              Compliance reports will be generated based on your store activity.
            </p>
          </div>
        </div>
      )}

      {/* Compliance & Audit AI Agent */}
      <FeatureGatedSection feature="compliance_audit">
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4 text-white">Compliance & Audit AI Agent</h2>
          <p className="text-gray-400 text-sm mb-4">
            Automated compliance monitoring, risk detection, and audit trail analysis.
          </p>
          <div className="grid md:grid-cols-2 gap-3">
            <div className="bg-gray-800 rounded-lg p-4">
              <p className="text-white font-medium text-sm">Risk Detection</p>
              <p className="text-gray-400 text-xs mt-1">Monitors for compliance violations and suspicious activity</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4">
              <p className="text-white font-medium text-sm">Automated Reporting</p>
              <p className="text-gray-400 text-xs mt-1">Generates compliance reports for jurisdictional requirements</p>
            </div>
          </div>
        </div>
      </FeatureGatedSection>
    </div>
  );
}
