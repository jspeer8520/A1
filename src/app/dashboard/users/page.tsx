'use client';

import React, { useState } from 'react';
import { useSubscription } from '@/context/SubscriptionContext';

interface TeamMember {
  id: string;
  walletAddress: string;
  role: string;
  addedAt: string;
  status: 'active' | 'pending' | 'revoked';
}

const MOCK_MEMBERS: TeamMember[] = [
  {
    id: '1',
    walletAddress: 'Owner Wallet (You)',
    role: 'ADMIN',
    addedAt: new Date().toISOString(),
    status: 'active',
  },
];

const AVAILABLE_ROLES = ['ADMIN', 'MANAGER', 'EDITOR', 'VIEWER'];

export default function UsersPage() {
  const { storeProfile, loading } = useSubscription();
  const [members] = useState<TeamMember[]>(MOCK_MEMBERS);
  const [showInvite, setShowInvite] = useState(false);
  const [inviteWallet, setInviteWallet] = useState('');
  const [inviteRole, setInviteRole] = useState('VIEWER');

  if (loading) {
    return (
      <div className="container mx-auto">
        <div className="text-center py-12">
          <p className="text-gray-400">Loading users...</p>
        </div>
      </div>
    );
  }

  if (!storeProfile) {
    return (
      <div className="container mx-auto space-y-8">
        <h2 className="text-3xl font-bold mb-6 text-white">Users & Permissions</h2>
        
        {/* Team Management Instructions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-purple-900/20 border border-purple-500/30 rounded-lg p-4">
            <h3 className="font-bold text-purple-300 mb-3">👥 Invite Team</h3>
            <p className="text-sm text-gray-300">Send invite to team member's wallet</p>
            <p className="text-sm text-gray-300 mb-2">They join with one click</p>
            <p className="text-xs text-gray-400">No onboarding needed</p>
          </div>
          <div className="bg-purple-900/20 border border-purple-500/30 rounded-lg p-4">
            <h3 className="font-bold text-purple-300 mb-3">🔐 Set Permissions</h3>
            <p className="text-sm text-gray-300"><strong>ADMIN:</strong> Full control</p>
            <p className="text-sm text-gray-300"><strong>MANAGER:</strong> Edit & delete</p>
            <p className="text-xs text-gray-400"><strong>VIEWER:</strong> Read-only access</p>
          </div>
          <div className="bg-purple-900/20 border border-purple-500/30 rounded-lg p-4">
            <h3 className="font-bold text-purple-300 mb-3">✂️ Remove Access</h3>
            <p className="text-sm text-gray-300">Revoke member permissions anytime</p>
            <p className="text-sm text-gray-300 mb-2">Access ends immediately</p>
            <p className="text-xs text-gray-400">They keep their NFT</p>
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
      {/* Team Management Instructions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-purple-900/20 border border-purple-500/30 rounded-lg p-4">
          <h3 className="font-bold text-purple-300 mb-3">👥 Invite Team</h3>
          <p className="text-sm text-gray-300">Send invite to team member's wallet</p>
          <p className="text-sm text-gray-300 mb-2">They join with one click</p>
          <p className="text-xs text-gray-400">No onboarding needed</p>
        </div>
        <div className="bg-purple-900/20 border border-purple-500/30 rounded-lg p-4">
          <h3 className="font-bold text-purple-300 mb-3">🔐 Set Permissions</h3>
          <p className="text-sm text-gray-300"><strong>ADMIN:</strong> Full control</p>
          <p className="text-sm text-gray-300"><strong>MANAGER:</strong> Edit & delete</p>
          <p className="text-xs text-gray-400"><strong>VIEWER:</strong> Read-only access</p>
        </div>
        <div className="bg-purple-900/20 border border-purple-500/30 rounded-lg p-4">
          <h3 className="font-bold text-purple-300 mb-3">✂️ Remove Access</h3>
          <p className="text-sm text-gray-300">Revoke member permissions anytime</p>
          <p className="text-sm text-gray-300 mb-2">Access ends immediately</p>
          <p className="text-xs text-gray-400">They keep their NFT</p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Users & Permissions</h1>
          <p className="text-gray-400">
            Invite team members, assign roles, and manage access control.
          </p>
        </div>
        <button
          onClick={() => setShowInvite(!showInvite)}
          className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          {showInvite ? 'Cancel' : 'Invite Member'}
        </button>
      </div>

      {/* Invite Form */}
      {showInvite && (
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
          <h2 className="text-lg font-bold mb-4 text-white">Invite Team Member</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-gray-400 text-sm mb-1">Wallet Address</label>
              <input
                type="text"
                value={inviteWallet}
                onChange={(e) => setInviteWallet(e.target.value)}
                placeholder="Enter Solana wallet address..."
                className="w-full bg-gray-800 border border-gray-600 rounded-md px-3 py-2 text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-1">Role</label>
              <select
                value={inviteRole}
                onChange={(e) => setInviteRole(e.target.value)}
                className="w-full bg-gray-800 border border-gray-600 rounded-md px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500"
              >
                {AVAILABLE_ROLES.map((role) => (
                  <option key={role} value={role}>{role}</option>
                ))}
              </select>
            </div>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors">
              Send Invitation
            </button>
          </div>
        </div>
      )}

      {/* Roles Reference */}
      <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4 text-white">Role Definitions</h2>
        <div className="grid md:grid-cols-2 gap-3">
          <div className="bg-gray-800 rounded-lg p-4">
            <p className="text-white font-medium">ADMIN</p>
            <p className="text-gray-400 text-xs mt-1">Full access. Can manage users, billing, identity, and all store settings.</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4">
            <p className="text-white font-medium">MANAGER</p>
            <p className="text-gray-400 text-xs mt-1">Can manage products, orders, and view finance. Cannot modify identity or billing.</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4">
            <p className="text-white font-medium">EDITOR</p>
            <p className="text-gray-400 text-xs mt-1">Can create and edit products and content. Read-only for other sections.</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4">
            <p className="text-white font-medium">VIEWER</p>
            <p className="text-gray-400 text-xs mt-1">Read-only access to all sections. Cannot make changes.</p>
          </div>
        </div>
      </div>

      {/* Members List */}
      <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4 text-white">Team Members</h2>
        <div className="space-y-3">
          {members.map((member) => (
            <div
              key={member.id}
              className="flex items-center justify-between bg-gray-800 rounded-lg p-4"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`w-2 h-2 rounded-full ${
                    member.status === 'active'
                      ? 'bg-green-400'
                      : member.status === 'pending'
                        ? 'bg-yellow-400'
                        : 'bg-red-400'
                  }`}
                />
                <div>
                  <p className="text-white font-mono text-sm">{member.walletAddress}</p>
                  <p className="text-gray-400 text-xs mt-1">
                    Added {new Date(member.addedAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-blue-400 bg-blue-900/30 px-2 py-1 rounded">
                  {member.role}
                </span>
                {member.role !== 'ADMIN' && (
                  <button className="text-red-400 text-xs hover:text-red-300 transition-colors">
                    Revoke
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
