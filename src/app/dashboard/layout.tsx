import React from 'react';
import Link from 'next/link';
import ChatWidget from '@/components/ChatWidget';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-gray-800 text-white p-5 overflow-y-auto">
        <h1 className="text-2xl font-bold mb-5">OptiK Dashboard</h1>
        <nav>
          <ul>
            <li className="mb-2"><Link href="/dashboard" className="hover:text-gray-300">Overview</Link></li>
            <li className="mb-2"><Link href="/dashboard/identity" className="hover:text-gray-300">Store Identity</Link></li>
            <li className="mb-2"><Link href="/dashboard/dapp-config" className="hover:text-gray-300">dApp Configuration</Link></li>
            <li className="mb-2"><Link href="/dashboard/products" className="hover:text-gray-300">Products</Link></li>
            <li className="mb-2"><Link href="/dashboard/finance" className="hover:text-gray-300">Finance</Link></li>
            <li className="mb-2"><Link href="/dashboard/mobile-apps" className="hover:text-gray-300">Mobile Apps</Link></li>
            <li className="mb-2"><Link href="/dashboard/users" className="hover:text-gray-300">Users & Permissions</Link></li>
            <li className="mb-2"><Link href="/dashboard/compliance" className="hover:text-gray-300">Compliance</Link></li>
            <li className="mb-2"><Link href="/dashboard/support" className="hover:text-gray-300">Support</Link></li>
          </ul>
        </nav>
      </div>
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <main className="flex-1 overflow-y-auto p-10 bg-black text-white">
          {children}
        </main>
      </div>

      {/* Floating Chat Widget */}
      <ChatWidget />
    </div>
  );
}
