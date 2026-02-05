'use client';

import React, { useState } from 'react';
import { useSubscription } from '@/context/SubscriptionContext';

export default function IdentityPage() {
  const { storeProfile, loading } = useSubscription();
  const [showRevokeConfirm, setShowRevokeConfirm] = useState(false);

  if (loading) {
    return (
      <div className="container mx-auto">
        <div className="text-center py-12">
          <p className="text-gray-400">Loading identity details...</p>
        </div>
      </div>
    );
  }

  if (!storeProfile) {
    return (
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-white">Store Identity & Licensing</h2>
        <div className="bg-yellow-900/30 border border-yellow-700 text-yellow-300 px-4 py-3 rounded-md">
          <p className="font-semibold">No store identity found</p>
          <p className="text-sm mt-1">
            Complete onboarding to mint your Store Identity NFT.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto space-y-8">
      {/* Instructions Card */}
      <div className="bg-amber-900/20 border border-amber-500/30 rounded-lg p-6">
        <h2 className="text-xl font-bold text-amber-300 mb-4">🎫 Store Identity NFT</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-300">
          <div>
            <p className="font-semibold text-amber-300 mb-2">What is it?</p>
            <ul className="space-y-1">
              <li>✓ Soulbound (non-transferable) NFT</li>
              <li>✓ Backed by OPTIK tokens</li>
              <li>✓ Proof of merchant status</li>
              <li>✓ Activates Revenue Router</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-amber-300 mb-2">Why you need it</p>
            <ul className="space-y-1">
              <li>✓ Prevents platform lock-in</li>
              <li>✓ Multi-chain settlement</li>
              <li>✓ Regulatory compliance</li>
              <li>✓ Your asset, forever</li>
            </ul>
          </div>
        </div>
      </div>

      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Store Identity & Licensing</h1>
        <p className="text-gray-400">
          Manage your cryptographic identity, soulbound NFT, and legal compliance posture.
        </p>
      </div>

      {/* Soulbound NFT Status */}
      <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4 text-white">Store Identity NFT</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <p className="text-gray-400 text-sm">NFT Status</p>
            <div className="flex items-center gap-2 mt-1">
              <div className="w-2 h-2 bg-green-400 rounded-full" />
              <p className="text-green-400 font-semibold">Active (Soulbound)</p>
            </div>
          </div>
          <div>
            <p className="text-gray-400 text-sm">Mint Address</p>
            <p className="text-white font-mono text-sm mt-1 break-all">
              {storeProfile.nftMintAddress || 'Pending mint...'}
            </p>
          </div>
          <div>
            <p className="text-gray-400 text-sm">Owner Wallet</p>
            <p className="text-white font-mono text-sm mt-1 break-all">
              {storeProfile.walletAddress}
            </p>
          </div>
          <div>
            <p className="text-gray-400 text-sm">Issued At</p>
            <p className="text-white mt-1">
              {new Date(storeProfile.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
        <div className="mt-4 bg-gray-800 rounded-lg p-3">
          <p className="text-xs text-gray-400">
            This NFT is non-transferable (soulbound). It serves as your on-chain merchant
            credential and cannot be sold, traded, or moved to another wallet.
          </p>
        </div>
      </div>

      {/* Legal Entity */}
      <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4 text-white">Legal Entity</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <p className="text-gray-400 text-sm">Legal Business Name</p>
            <p className="text-white mt-1">{storeProfile.legalBusinessName}</p>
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
            <p className="text-gray-400 text-sm">Business Type</p>
            <p className="text-white mt-1">{storeProfile.businessType}</p>
          </div>
        </div>
      </div>

      {/* Licensing Status */}
      <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4 text-white">License Status</h2>
        <div className="space-y-3">
          <div className="flex items-center justify-between bg-gray-800 rounded-lg p-4">
            <div>
              <p className="text-white font-medium">OptiK Platform License</p>
              <p className="text-gray-400 text-xs">Non-exclusive, non-transferable, revocable</p>
            </div>
            <span className="text-green-400 text-sm font-semibold">Active</span>
          </div>
          <div className="flex items-center justify-between bg-gray-800 rounded-lg p-4">
            <div>
              <p className="text-white font-medium">Operators Agreement</p>
              <p className="text-gray-400 text-xs">Accepted during onboarding</p>
            </div>
            <span className="text-green-400 text-sm font-semibold">Signed</span>
          </div>
          <div className="flex items-center justify-between bg-gray-800 rounded-lg p-4">
            <div>
              <p className="text-white font-medium">Terms & Conditions</p>
              <p className="text-gray-400 text-xs">Platform terms of service</p>
            </div>
            <span className="text-green-400 text-sm font-semibold">Accepted</span>
          </div>
        </div>
      </div>

      {/* Danger Zone - Revocation */}
      <div className="bg-red-900/20 border border-red-700/50 rounded-lg p-6">
        <h2 className="text-xl font-bold mb-2 text-red-400">Danger Zone</h2>
        <p className="text-gray-400 text-sm mb-4">
          Revoking your Store Identity NFT will permanently deactivate your store, disable all
          agents, and terminate your platform access. This action is processed through the
          MSA-ROOT validation layer and cannot be undone.
        </p>
        {!showRevokeConfirm ? (
          <button
            onClick={() => setShowRevokeConfirm(true)}
            className="bg-red-600/20 text-red-400 border border-red-600/50 px-4 py-2 rounded-md text-sm font-medium hover:bg-red-600/30 transition-colors"
          >
            Request Identity Revocation
          </button>
        ) : (
          <div className="bg-red-900/30 rounded-lg p-4 space-y-3">
            <p className="text-red-300 text-sm font-semibold">
              Are you sure? This will permanently revoke your Store Identity NFT.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowRevokeConfirm(false)}
                className="bg-gray-700 text-white px-4 py-2 rounded-md text-sm hover:bg-gray-600 transition-colors"
              >
                Cancel
              </button>
              <button
                className="bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-red-700 transition-colors"
              >
                Confirm Revocation
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
