'use client';

import React from 'react';
import { useSubscription } from '@/context/SubscriptionContext';
import { TierBadge } from '@/components/TierBadge';
import { AI_AGENT_NAMES } from '@/types/subscription';

export default function OverviewPage() {
  const { storeProfile, loading, getTierName, getTierFee, getAvailableAgents } =
    useSubscription();

  if (loading) {
    return (
      <div className="container mx-auto">
        <div className="text-center py-12">
          <p className="text-gray-400">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!storeProfile) {
    return (
      <div className="container mx-auto space-y-8">
        <h2 className="text-3xl font-bold mb-6 text-white">Overview</h2>
        
        {/* Onboarding Checklist */}
        <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-6">
          <h3 className="font-bold text-blue-300 mb-4 text-lg">🚀 Onboarding Checklist</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-blue-500/30 flex items-center justify-center text-sm font-bold text-blue-300">1</div>
              <div>
                <p className="text-white font-medium">Complete Store Setup</p>
                <p className="text-xs text-gray-400">Provide business info and choose your tier</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-blue-500/30 flex items-center justify-center text-sm font-bold text-blue-300">2</div>
              <div>
                <p className="text-white font-medium">Mint Store Identity NFT</p>
                <p className="text-xs text-gray-400">Go to Store Identity tab to create your NFT</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-blue-500/30 flex items-center justify-center text-sm font-bold text-blue-300">3</div>
              <div>
                <p className="text-white font-medium">Configure API Keys</p>
                <p className="text-xs text-gray-400">Set up in dApp Configuration for transactions</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-blue-500/30 flex items-center justify-center text-sm font-bold text-blue-300">4</div>
              <div>
                <p className="text-white font-medium">Add Your Products</p>
                <p className="text-xs text-gray-400">Create product catalog in Products tab</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-blue-500/30 flex items-center justify-center text-sm font-bold text-blue-300">5</div>
              <div>
                <p className="text-white font-medium">Test & Go Live</p>
                <p className="text-xs text-gray-400">Test transactions then deploy to production</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <h3 className="font-bold text-white mb-3">⚡ Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <a href="/dashboard/identity" className="bg-purple-900/20 border border-purple-500/30 hover:border-purple-500 rounded-lg p-4 transition-all">
              <p className="text-purple-300 font-semibold text-sm">🎫 Mint NFT</p>
              <p className="text-xs text-gray-400 mt-1">Create your Store Identity</p>
            </a>
            <a href="/dashboard/dapp-config" className="bg-cyan-900/20 border border-cyan-500/30 hover:border-cyan-500 rounded-lg p-4 transition-all">
              <p className="text-cyan-300 font-semibold text-sm">🔑 API Keys</p>
              <p className="text-xs text-gray-400 mt-1">Configure your integration</p>
            </a>
            <a href="/dashboard/products" className="bg-green-900/20 border border-green-500/30 hover:border-green-500 rounded-lg p-4 transition-all">
              <p className="text-green-300 font-semibold text-sm">📦 Products</p>
              <p className="text-xs text-gray-400 mt-1">Add your catalog</p>
            </a>
            <a href="/dashboard/users" className="bg-orange-900/20 border border-orange-500/30 hover:border-orange-500 rounded-lg p-4 transition-all">
              <p className="text-orange-300 font-semibold text-sm">👥 Invite Team</p>
              <p className="text-xs text-gray-400 mt-1">Add team members</p>
            </a>
          </div>
        </div>

        {/* Feature Highlights */}
        <div>
          <h3 className="font-bold text-white mb-3">✨ Why Choose OPTIK?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gray-900 border border-gray-700 rounded-lg p-4">
              <p className="text-lg font-bold text-blue-400">⚙️ Revenue Router</p>
              <p className="text-xs text-gray-400 mt-2">Automatic fee deduction and 24-hour settlement to your wallet</p>
            </div>
            <div className="bg-gray-900 border border-gray-700 rounded-lg p-4">
              <p className="text-lg font-bold text-green-400">🔐 Your NFT</p>
              <p className="text-xs text-gray-400 mt-2">Soulbound token proves merchant status forever</p>
            </div>
            <div className="bg-gray-900 border border-gray-700 rounded-lg p-4">
              <p className="text-lg font-bold text-purple-400">📊 Tier System</p>
              <p className="text-xs text-gray-400 mt-2">Upgrade to unlock compliance features and lower fees</p>
            </div>
          </div>
        </div>
        
        <div className="bg-yellow-900/30 border border-yellow-700 text-yellow-300 px-4 py-3 rounded-md">
          <p className="font-semibold">No store profile found</p>
          <p className="text-sm mt-1">
            Complete the onboarding process to set up your store.
          </p>
        </div>
      </div>
    );
  }

  const agents = getAvailableAgents();

  return (
    <div className="container mx-auto space-y-8">
      {/* Quick Start Guide */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4">
          <h3 className="font-bold text-blue-300 mb-2">📋 Setup Steps</h3>
          <ol className="text-sm text-gray-300 space-y-1">
            <li>1. Go to <strong>Store Identity</strong> → Mint NFT</li>
            <li>2. Set API keys in <strong>dApp Config</strong></li>
            <li>3. Configure products in <strong>Products</strong> tab</li>
            <li>4. Test transactions in <strong>Finance</strong></li>
            <li>5. Invite team in <strong>Users & Permissions</strong></li>
          </ol>
        </div>
        <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-4">
          <h3 className="font-bold text-green-300 mb-2">💰 Fee Structure</h3>
          <div className="text-sm text-gray-300 space-y-1">
            <p>Your tier includes:</p>
            <li>✓ Revenue Router (auto fee deduction)</li>
            <li>✓ Settlement every 24 hours</li>
            <li>✓ Multi-chain support (Solana + EVM)</li>
            <li>✓ Compliance features (Tier 5+)</li>
          </div>
        </div>
        <div className="bg-purple-900/20 border border-purple-500/30 rounded-lg p-4">
          <h3 className="font-bold text-purple-300 mb-2">❓ Need Help?</h3>
          <div className="text-sm text-gray-300 space-y-1">
            <p>Click the <strong>💬 Chat Button</strong> to ask:</p>
            <li>• "How do I configure my dapp?"</li>
            <li>• "What tier should I choose?"</li>
            <li>• "How much will I save?"</li>
            <li>• Or ask anything about OPTIK</li>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">
            Welcome back, {storeProfile.legalBusinessName}
          </h1>
          <p className="text-gray-400">
            Store ID: <span className="font-mono text-sm">{storeProfile.storeId}</span>
          </p>
        </div>
        <TierBadge />
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-5">
          <p className="text-gray-400 text-sm">Subscription Tier</p>
          <p className="text-2xl font-bold text-white mt-1">{getTierName()}</p>
        </div>
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-5">
          <p className="text-gray-400 text-sm">Platform Fee</p>
          <p className="text-2xl font-bold text-blue-400 mt-1">{getTierFee()}%</p>
        </div>
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-5">
          <p className="text-gray-400 text-sm">Active Agents</p>
          <p className="text-2xl font-bold text-green-400 mt-1">{agents.length}</p>
        </div>
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-5">
          <p className="text-gray-400 text-sm">Jurisdiction</p>
          <p className="text-2xl font-bold text-white mt-1">{storeProfile.jurisdiction}</p>
        </div>
      </div>

      {/* Quick Actions Bar */}
      <div>
        <h3 className="font-bold text-white mb-3">⚡ Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {!storeProfile.nftMintAddress && (
            <a href="/dashboard/identity" className="bg-purple-900/20 border border-purple-500/30 hover:border-purple-500 rounded-lg p-4 transition-all">
              <p className="text-purple-300 font-semibold text-sm">🎫 Mint NFT</p>
              <p className="text-xs text-gray-400 mt-1">Haven't created yet</p>
            </a>
          )}
          <a href="/dashboard/dapp-config" className="bg-cyan-900/20 border border-cyan-500/30 hover:border-cyan-500 rounded-lg p-4 transition-all">
            <p className="text-cyan-300 font-semibold text-sm">🔑 API Keys</p>
            <p className="text-xs text-gray-400 mt-1">Configure integration</p>
          </a>
          <a href="/dashboard/products" className="bg-green-900/20 border border-green-500/30 hover:border-green-500 rounded-lg p-4 transition-all">
            <p className="text-green-300 font-semibold text-sm">📦 Products</p>
            <p className="text-xs text-gray-400 mt-1">Manage catalog</p>
          </a>
          <a href="/dashboard/finance" className="bg-blue-900/20 border border-blue-500/30 hover:border-blue-500 rounded-lg p-4 transition-all">
            <p className="text-blue-300 font-semibold text-sm">💰 Finance</p>
            <p className="text-xs text-gray-400 mt-1">View settlements</p>
          </a>
        </div>
      </div>

      <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4 text-white">Store Details</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <p className="text-gray-400 text-sm">Wallet Address</p>
            <p className="text-white font-mono text-sm mt-1 break-all">
              {storeProfile.walletAddress}
            </p>
          </div>
          {storeProfile.nftMintAddress && (
            <div>
              <p className="text-gray-400 text-sm">NFT Mint Address</p>
              <p className="text-white font-mono text-sm mt-1 break-all">
                {storeProfile.nftMintAddress}
              </p>
            </div>
          )}
          <div>
            <p className="text-gray-400 text-sm">Business Type</p>
            <p className="text-white mt-1">{storeProfile.businessType}</p>
          </div>
          <div>
            <p className="text-gray-400 text-sm">Contact Email</p>
            <p className="text-white mt-1">{storeProfile.contactEmail}</p>
          </div>
          {storeProfile.website && (
            <div>
              <p className="text-gray-400 text-sm">Website</p>
              <p className="text-white mt-1">{storeProfile.website}</p>
            </div>
          )}
          <div>
            <p className="text-gray-400 text-sm">Member Since</p>
            <p className="text-white mt-1">
              {new Date(storeProfile.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4 text-white">Active AI Agents</h2>
        {agents.length === 0 ? (
          <p className="text-gray-400 text-sm">
            No AI agents available on your current tier. Upgrade to unlock intelligent automation.
          </p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
            {agents.map((agent) => (
              <div
                key={agent}
                className="bg-gray-800 rounded-lg p-4 flex items-center gap-3"
              >
                <div className="w-2 h-2 bg-green-400 rounded-full" />
                <span className="text-white text-sm font-medium">
                  {AI_AGENT_NAMES[agent]}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
