'use client';

import React, { useState } from 'react';
import { useSubscription } from '@/context/SubscriptionContext';

interface SupportTicket {
  id: string;
  subject: string;
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'critical';
  createdAt: string;
}

export default function SupportPage() {
  const { storeProfile, loading } = useSubscription();
  const [tickets] = useState<SupportTicket[]>([]);
  const [showNewTicket, setShowNewTicket] = useState(false);
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high' | 'critical'>('medium');

  if (loading) {
    return (
      <div className="container mx-auto">
        <div className="text-center py-12">
          <p className="text-gray-400">Loading support data...</p>
        </div>
      </div>
    );
  }

  if (!storeProfile) {
    return (
      <div className="container mx-auto space-y-8">
        <h2 className="text-3xl font-bold mb-6 text-white">Support & Incidents</h2>
        
        {/* Support Resources */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-indigo-900/20 border border-indigo-500/30 rounded-lg p-4">
            <h3 className="font-bold text-indigo-300 mb-3">💬 Chat with AI</h3>
            <p className="text-sm text-gray-300">Ask any question in the 💬 chat widget</p>
            <p className="text-xs text-gray-400 mt-2">Available 24/7 (fees, tiers, setup, NFTs)</p>
          </div>
          <div className="bg-indigo-900/20 border border-indigo-500/30 rounded-lg p-4">
            <h3 className="font-bold text-indigo-300 mb-3">🎫 Open a Ticket</h3>
            <p className="text-sm text-gray-300">Submit technical issues or feature requests</p>
            <p className="text-xs text-gray-400 mt-2">Expert team responds within 2 hours</p>
          </div>
          <div className="bg-indigo-900/20 border border-indigo-500/30 rounded-lg p-4">
            <h3 className="font-bold text-indigo-300 mb-3">📚 Documentation</h3>
            <p className="text-sm text-gray-300">Read guides for setup, API, and integration</p>
            <p className="text-xs text-gray-400 mt-2">Searchable knowledge base + video tutorials</p>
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
      {/* Support Resources */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-indigo-900/20 border border-indigo-500/30 rounded-lg p-4">
          <h3 className="font-bold text-indigo-300 mb-3">💬 Chat with AI</h3>
          <p className="text-sm text-gray-300">Ask any question in the 💬 chat widget</p>
          <p className="text-xs text-gray-400 mt-2">Available 24/7 (fees, tiers, setup, NFTs)</p>
        </div>
        <div className="bg-indigo-900/20 border border-indigo-500/30 rounded-lg p-4">
          <h3 className="font-bold text-indigo-300 mb-3">🎫 Open a Ticket</h3>
          <p className="text-sm text-gray-300">Submit technical issues or feature requests</p>
          <p className="text-xs text-gray-400 mt-2">Expert team responds within 2 hours</p>
        </div>
        <div className="bg-indigo-900/20 border border-indigo-500/30 rounded-lg p-4">
          <h3 className="font-bold text-indigo-300 mb-3">📚 Documentation</h3>
          <p className="text-sm text-gray-300">Read guides for setup, API, and integration</p>
          <p className="text-xs text-gray-400 mt-2">Searchable knowledge base + video tutorials</p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Support & Incidents</h1>
          <p className="text-gray-400">
            Submit support tickets, view system notices, and track incident resolution.
          </p>
        </div>
        <button
          onClick={() => setShowNewTicket(!showNewTicket)}
          className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          {showNewTicket ? 'Cancel' : 'New Ticket'}
        </button>
      </div>

      {/* New Ticket Form */}
      {showNewTicket && (
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
          <h2 className="text-lg font-bold mb-4 text-white">Submit Support Ticket</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-gray-400 text-sm mb-1">Subject</label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Brief description of the issue..."
                className="w-full bg-gray-800 border border-gray-600 rounded-md px-3 py-2 text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-1">Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as typeof priority)}
                className="w-full bg-gray-800 border border-gray-600 rounded-md px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-1">Description</label>
              <textarea
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the issue in detail..."
                className="w-full bg-gray-800 border border-gray-600 rounded-md px-3 py-2 text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-blue-500 resize-none"
              />
            </div>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors">
              Submit Ticket
            </button>
          </div>
        </div>
      )}

      {/* System Notices */}
      <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4 text-white">System Notices</h2>
        <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4">
          <p className="text-blue-300 text-sm font-medium">All systems operational</p>
          <p className="text-gray-400 text-xs mt-1">
            No active incidents or scheduled maintenance at this time.
          </p>
        </div>
      </div>

      {/* Tickets */}
      <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4 text-white">Your Tickets</h2>
        {tickets.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500 text-sm">No support tickets.</p>
            <p className="text-gray-600 text-xs mt-1">
              Submit a ticket if you need help with your store or account.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {tickets.map((ticket) => (
              <div
                key={ticket.id}
                className="flex items-center justify-between bg-gray-800 rounded-lg p-4"
              >
                <div>
                  <p className="text-white font-medium text-sm">{ticket.subject}</p>
                  <p className="text-gray-400 text-xs mt-1">
                    Opened {new Date(ticket.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`text-xs font-semibold px-2 py-1 rounded ${
                      ticket.priority === 'critical'
                        ? 'text-red-400 bg-red-900/30'
                        : ticket.priority === 'high'
                          ? 'text-orange-400 bg-orange-900/30'
                          : ticket.priority === 'medium'
                            ? 'text-yellow-400 bg-yellow-900/30'
                            : 'text-gray-400 bg-gray-700'
                    }`}
                  >
                    {ticket.priority}
                  </span>
                  <span
                    className={`text-xs font-semibold px-2 py-1 rounded ${
                      ticket.status === 'open'
                        ? 'text-blue-400 bg-blue-900/30'
                        : ticket.status === 'in_progress'
                          ? 'text-yellow-400 bg-yellow-900/30'
                          : ticket.status === 'resolved'
                            ? 'text-green-400 bg-green-900/30'
                            : 'text-gray-400 bg-gray-700'
                    }`}
                  >
                    {ticket.status.replace('_', ' ')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Contact */}
      <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4 text-white">Contact</h2>
        <div className="space-y-2 text-sm text-gray-300">
          <p>
            Email:{' '}
            <a href="mailto:support@optik.eco" className="text-blue-400">
              support@optik.eco
            </a>
          </p>
          <p>
            Documentation:{' '}
            <a href="#" className="text-blue-400">
              docs.optik.eco
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
