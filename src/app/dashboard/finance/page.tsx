'use client';

import React from 'react';
import { useSubscription } from '@/context/SubscriptionContext';
import { FeatureGatedSection } from '@/components/FeatureGatedSection';

export default function FinancePage() {
  const { storeProfile, loading, getTierFee } = useSubscription();

  if (loading) {
    return (
      <div className="container mx-auto">
        <div className="text-center py-12">
          <p className="text-gray-400">Loading finance data...</p>
        </div>
      </div>
    );
  }

  if (!storeProfile) {
    return (
      <div className="container mx-auto space-y-8">
        <h2 className="text-3xl font-bold mb-6 text-white">Payments & Finance</h2>
        
        {/* Finance Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-4">
            <h3 className="font-bold text-green-300 mb-2">💸 Your Fee</h3>
            <p className="text-sm text-gray-300">Deducted from gross store revenue</p>
            <p className="text-xs text-gray-400 mt-2">Percentage depends on your tier</p>
          </div>
          <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-4">
            <h3 className="font-bold text-green-300 mb-2">⏰ Settlement</h3>
            <p className="text-sm text-gray-300">Every 24 hours to your wallet</p>
            <p className="text-xs text-gray-400 mt-2">Direct from Revenue Router smart contract</p>
          </div>
          <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-4">
            <h3 className="font-bold text-green-300 mb-2">📊 View Transactions</h3>
            <p className="text-sm text-gray-300">See all payments and fees below</p>
            <p className="text-xs text-gray-400 mt-2">Verified on-chain (transparent & immutable)</p>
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
      {/* Finance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-4">
          <h3 className="font-bold text-green-300 mb-2">💸 Your Fee: {getTierFee()}%</h3>
          <p className="text-sm text-gray-300">Deducted from gross store revenue</p>
          <p className="text-xs text-gray-400 mt-2">Example: $100 sale → ${(100 - (100 * getTierFee() / 100)).toFixed(2)} to you</p>
        </div>
        <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-4">
          <h3 className="font-bold text-green-300 mb-2">⏰ Settlement</h3>
          <p className="text-sm text-gray-300">Every 24 hours to your wallet</p>
          <p className="text-xs text-gray-400 mt-2">Direct from Revenue Router smart contract</p>
        </div>
        <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-4">
          <h3 className="font-bold text-green-300 mb-2">📊 View Transactions</h3>
          <p className="text-sm text-gray-300">See all payments and fees below</p>
          <p className="text-xs text-gray-400 mt-2">Verified on-chain (transparent & immutable)</p>
        </div>
      </div>

      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Payments & Finance</h1>
        <p className="text-gray-400">
          Wallet management, payment processing, and financial reporting.
        </p>
      </div>

      {/* Wallet Overview */}
      <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4 text-white">Wallet Overview</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-gray-800 rounded-lg p-4">
            <p className="text-gray-400 text-sm">Connected Wallet</p>
            <p className="text-white font-mono text-xs mt-1 break-all">
              {storeProfile.walletAddress}
            </p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4">
            <p className="text-gray-400 text-sm">SOL Balance</p>
            <p className="text-2xl font-bold text-white mt-1">--</p>
            <p className="text-gray-500 text-xs">Fetched on-chain</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4">
            <p className="text-gray-400 text-sm">USDC Balance</p>
            <p className="text-2xl font-bold text-white mt-1">--</p>
            <p className="text-gray-500 text-xs">Fetched on-chain</p>
          </div>
        </div>
      </div>

      {/* Revenue Summary */}
      <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4 text-white">Revenue Summary</h2>
        <div className="grid md:grid-cols-4 gap-4">
          <div className="bg-gray-800 rounded-lg p-4">
            <p className="text-gray-400 text-sm">Gross Revenue (This Month)</p>
            <p className="text-2xl font-bold text-white mt-1">$0.00</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4">
            <p className="text-gray-400 text-sm">Platform Fee ({getTierFee()}%)</p>
            <p className="text-2xl font-bold text-red-400 mt-1">-$0.00</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4">
            <p className="text-gray-400 text-sm">Net Revenue</p>
            <p className="text-2xl font-bold text-green-400 mt-1">$0.00</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4">
            <p className="text-gray-400 text-sm">Pending Settlement</p>
            <p className="text-2xl font-bold text-yellow-400 mt-1">$0.00</p>
          </div>
        </div>
      </div>

      {/* Transaction History */}
      <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4 text-white">Recent Transactions</h2>
        <div className="text-center py-8">
          <p className="text-gray-500 text-sm">No transactions yet.</p>
          <p className="text-gray-600 text-xs mt-1">
            Transactions will appear here once your store begins processing payments.
          </p>
        </div>
      </div>

      {/* Wallet & Payments AI Agent */}
      <FeatureGatedSection feature="wallet_payments">
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4 text-white">Wallet & Payments AI Agent</h2>
          <p className="text-gray-400 text-sm mb-4">
            Automated payment reconciliation, anomaly detection, and settlement optimization.
          </p>
          <div className="grid md:grid-cols-2 gap-3">
            <div className="bg-gray-800 rounded-lg p-4">
              <p className="text-white font-medium text-sm">Payment Anomaly Detection</p>
              <p className="text-gray-400 text-xs mt-1">Monitors transactions for suspicious patterns</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4">
              <p className="text-white font-medium text-sm">Settlement Optimization</p>
              <p className="text-gray-400 text-xs mt-1">Recommends optimal settlement timing</p>
            </div>
          </div>
        </div>
      </FeatureGatedSection>
    </div>
  );
}
