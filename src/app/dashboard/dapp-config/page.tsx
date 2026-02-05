'use client';

import React from 'react';
import { useSubscription } from '@/context/SubscriptionContext';
import { FeatureGatedSection } from '@/components/FeatureGatedSection';

export default function DappConfigPage() {
  const { storeProfile, loading, getTierName } = useSubscription();

  if (loading) {
    return (
      <div className="container mx-auto">
        <div className="text-center py-12">
          <p className="text-gray-400">Loading dApp configuration...</p>
        </div>
      </div>
    );
  }

  if (!storeProfile) {
    return (
      <div className="container mx-auto space-y-8">
        <h2 className="text-3xl font-bold mb-6 text-white">dApp Configuration</h2>
        
        {/* Setup Instructions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-cyan-900/20 border border-cyan-500/30 rounded-lg p-4">
            <h3 className="font-bold text-cyan-300 mb-3">🔑 API Keys</h3>
            <p className="text-sm text-gray-300 mb-2">1. Copy API keys below</p>
            <p className="text-sm text-gray-300 mb-2">2. Add to your e-commerce platform</p>
            <p className="text-sm text-gray-300">3. Test with sandbox transactions</p>
          </div>
          <div className="bg-cyan-900/20 border border-cyan-500/30 rounded-lg p-4">
            <h3 className="font-bold text-cyan-300 mb-3">🌐 Network Settings</h3>
            <p className="text-sm text-gray-300 mb-2"><strong>Devnet:</strong> Testing (free SOL)</p>
            <p className="text-sm text-gray-300 mb-2"><strong>Mainnet:</strong> Production (real SOL)</p>
            <p className="text-sm text-gray-300">Switch networks anytime</p>
          </div>
          <div className="bg-cyan-900/20 border border-cyan-500/30 rounded-lg p-4">
            <h3 className="font-bold text-cyan-300 mb-3">⚙️ Revenue Router</h3>
            <p className="text-sm text-gray-300 mb-2">✓ Auto-deducts fees</p>
            <p className="text-sm text-gray-300 mb-2">✓ 24-hour settlement</p>
            <p className="text-sm text-gray-300">✓ Immutable on-chain</p>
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
      {/* Setup Instructions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-cyan-900/20 border border-cyan-500/30 rounded-lg p-4">
          <h3 className="font-bold text-cyan-300 mb-3">🔑 API Keys</h3>
          <p className="text-sm text-gray-300 mb-2">1. Copy API keys below</p>
          <p className="text-sm text-gray-300 mb-2">2. Add to your e-commerce platform</p>
          <p className="text-sm text-gray-300">3. Test with sandbox transactions</p>
        </div>
        <div className="bg-cyan-900/20 border border-cyan-500/30 rounded-lg p-4">
          <h3 className="font-bold text-cyan-300 mb-3">🌐 Network Settings</h3>
          <p className="text-sm text-gray-300 mb-2"><strong>Devnet:</strong> Testing (free SOL)</p>
          <p className="text-sm text-gray-300 mb-2"><strong>Mainnet:</strong> Production (real SOL)</p>
          <p className="text-sm text-gray-300">Switch networks anytime</p>
        </div>
        <div className="bg-cyan-900/20 border border-cyan-500/30 rounded-lg p-4">
          <h3 className="font-bold text-cyan-300 mb-3">⚙️ Revenue Router</h3>
          <p className="text-sm text-gray-300 mb-2">✓ Auto-deducts fees</p>
          <p className="text-sm text-gray-300 mb-2">✓ 24-hour settlement</p>
          <p className="text-sm text-gray-300">✓ Immutable on-chain</p>
        </div>
      </div>

      <div>
        <h1 className="text-3xl font-bold text-white mb-2">dApp Configuration</h1>
        <p className="text-gray-400">
          Feature-level control of your decentralized store application.
        </p>
      </div>

      {/* dApp Identity */}
      <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4 text-white">dApp Identity</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <p className="text-gray-400 text-sm">Store Name</p>
            <p className="text-white mt-1">{storeProfile.legalBusinessName}</p>
          </div>
          <div>
            <p className="text-gray-400 text-sm">Subscription Tier</p>
            <p className="text-white mt-1">{getTierName()}</p>
          </div>
          <div>
            <p className="text-gray-400 text-sm">Website</p>
            <p className="text-white mt-1">{storeProfile.website || 'Not configured'}</p>
          </div>
          <div>
            <p className="text-gray-400 text-sm">Network</p>
            <p className="text-white mt-1">Solana Mainnet</p>
          </div>
        </div>
      </div>

      {/* Smart Contract Configuration */}
      <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4 text-white">Smart Contract Configuration</h2>
        <div className="space-y-3">
          <div className="bg-gray-800 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white font-medium text-sm">Store Identity NFT Program</p>
                <p className="text-gray-400 font-mono text-xs mt-1">StoreIdentity2222222222222222222222222222222</p>
              </div>
              <span className="text-green-400 text-xs font-semibold">Deployed</span>
            </div>
          </div>
          <div className="bg-gray-800 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white font-medium text-sm">Access Control Contract</p>
                <p className="text-gray-400 font-mono text-xs mt-1">EVM-based (OptikAccessControl)</p>
              </div>
              <span className="text-green-400 text-xs font-semibold">Active</span>
            </div>
          </div>
          <div className="bg-gray-800 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white font-medium text-sm">Revenue Router</p>
                <p className="text-gray-400 text-xs mt-1">Fee distribution and settlement</p>
              </div>
              <span className="text-green-400 text-xs font-semibold">Active</span>
            </div>
          </div>
        </div>
      </div>

      {/* dApp Feature Flags */}
      <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4 text-white">Feature Flags</h2>
        <p className="text-gray-400 text-sm mb-4">
          Enable or disable specific features in your storefront dApp.
        </p>
        <div className="space-y-3">
          {[
            { name: 'Crypto Payments', description: 'Accept SOL, USDC, and SPL tokens', enabled: true },
            { name: 'NFT Gated Content', description: 'Restrict content access to NFT holders', enabled: false },
            { name: 'Token Loyalty Program', description: 'Issue reward tokens to customers', enabled: false },
            { name: 'Decentralized Reviews', description: 'On-chain product reviews and ratings', enabled: false },
            { name: 'IPFS Media Storage', description: 'Store product images on IPFS', enabled: true },
          ].map((feature) => (
            <div
              key={feature.name}
              className="flex items-center justify-between bg-gray-800 rounded-lg p-4"
            >
              <div>
                <p className="text-white font-medium text-sm">{feature.name}</p>
                <p className="text-gray-400 text-xs mt-1">{feature.description}</p>
              </div>
              <div
                className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${
                  feature.enabled ? 'bg-blue-600' : 'bg-gray-600'
                }`}
              >
                <div
                  className={`w-4 h-4 bg-white rounded-full absolute top-0.5 transition-transform ${
                    feature.enabled ? 'translate-x-5' : 'translate-x-0.5'
                  }`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Marketing AI Agent */}
      <FeatureGatedSection feature="marketing_growth">
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4 text-white">Marketing & Growth AI Agent</h2>
          <p className="text-gray-400 text-sm mb-4">
            AI-powered growth strategies, SEO optimization, and campaign management for your dApp.
          </p>
          <div className="grid md:grid-cols-2 gap-3">
            <div className="bg-gray-800 rounded-lg p-4">
              <p className="text-white font-medium text-sm">SEO Optimization</p>
              <p className="text-gray-400 text-xs mt-1">Automated metadata and content recommendations</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4">
              <p className="text-white font-medium text-sm">Campaign Automation</p>
              <p className="text-gray-400 text-xs mt-1">AI-generated marketing campaigns and A/B testing</p>
            </div>
          </div>
        </div>
      </FeatureGatedSection>
    </div>
  );
}
