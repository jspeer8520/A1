'use client';

import React, { useState } from 'react';
import { useSubscription } from '@/context/SubscriptionContext';
import { FeatureGatedSection } from '@/components/FeatureGatedSection';

interface Product {
  id: string;
  name: string;
  price: number;
  currency: string;
  status: 'active' | 'draft' | 'archived';
  createdAt: string;
}

export default function ProductsPage() {
  const { storeProfile, loading } = useSubscription();
  const [products] = useState<Product[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);

  if (loading) {
    return (
      <div className="container mx-auto">
        <div className="text-center py-12">
          <p className="text-gray-400">Loading products...</p>
        </div>
      </div>
    );
  }

  if (!storeProfile) {
    return (
      <div className="container mx-auto space-y-8">
        <h2 className="text-3xl font-bold mb-6 text-white">Product & Catalog Management</h2>
        
        {/* Product Management Instructions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4">
            <h3 className="font-bold text-blue-300 mb-3">📦 Add Products</h3>
            <p className="text-sm text-gray-300">Click "Add Product" to create</p>
            <p className="text-sm text-gray-300 mb-2">new items for your catalog</p>
            <p className="text-xs text-gray-400">Set name, price, and description</p>
          </div>
          <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4">
            <h3 className="font-bold text-blue-300 mb-3">✏️ Manage Inventory</h3>
            <p className="text-sm text-gray-300">Track stock levels per product</p>
            <p className="text-sm text-gray-300 mb-2">Set visibility (active/draft)</p>
            <p className="text-xs text-gray-400">Archive when out of stock</p>
          </div>
          <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4">
            <h3 className="font-bold text-blue-300 mb-3">🔗 Publish to Store</h3>
            <p className="text-sm text-gray-300">Make products live instantly</p>
            <p className="text-sm text-gray-300 mb-2">Changes sync automatically</p>
            <p className="text-xs text-gray-400">Visible to all customers</p>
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
      {/* Product Management Instructions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4">
          <h3 className="font-bold text-blue-300 mb-3">📦 Add Products</h3>
          <p className="text-sm text-gray-300">Click "Add Product" to create</p>
          <p className="text-sm text-gray-300 mb-2">new items for your catalog</p>
          <p className="text-xs text-gray-400">Set name, price, and description</p>
        </div>
        <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4">
          <h3 className="font-bold text-blue-300 mb-3">✏️ Manage Inventory</h3>
          <p className="text-sm text-gray-300">Track stock levels per product</p>
          <p className="text-sm text-gray-300 mb-2">Set visibility (active/draft)</p>
          <p className="text-xs text-gray-400">Archive when out of stock</p>
        </div>
        <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4">
          <h3 className="font-bold text-blue-300 mb-3">🔗 Publish to Store</h3>
          <p className="text-sm text-gray-300">Make products live instantly</p>
          <p className="text-sm text-gray-300 mb-2">Changes sync automatically</p>
          <p className="text-xs text-gray-400">Visible to all customers</p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Product & Catalog Management</h1>
          <p className="text-gray-400">
            Create, edit, and manage your product catalog.
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          {showAddForm ? 'Cancel' : 'Add Product'}
        </button>
      </div>

      {/* Add Product Form */}
      {showAddForm && (
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
          <h2 className="text-lg font-bold mb-4 text-white">New Product</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-400 text-sm mb-1">Product Name</label>
              <input
                type="text"
                placeholder="Enter product name..."
                className="w-full bg-gray-800 border border-gray-600 rounded-md px-3 py-2 text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-1">Price (USDC)</label>
              <input
                type="number"
                placeholder="0.00"
                className="w-full bg-gray-800 border border-gray-600 rounded-md px-3 py-2 text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-blue-500"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-gray-400 text-sm mb-1">Description</label>
              <textarea
                rows={3}
                placeholder="Enter product description..."
                className="w-full bg-gray-800 border border-gray-600 rounded-md px-3 py-2 text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-blue-500 resize-none"
              />
            </div>
          </div>
          <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors">
            Create Product
          </button>
        </div>
      )}

      {/* Product Stats */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-5">
          <p className="text-gray-400 text-sm">Total Products</p>
          <p className="text-2xl font-bold text-white mt-1">{products.length}</p>
        </div>
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-5">
          <p className="text-gray-400 text-sm">Active</p>
          <p className="text-2xl font-bold text-green-400 mt-1">
            {products.filter((p) => p.status === 'active').length}
          </p>
        </div>
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-5">
          <p className="text-gray-400 text-sm">Draft</p>
          <p className="text-2xl font-bold text-yellow-400 mt-1">
            {products.filter((p) => p.status === 'draft').length}
          </p>
        </div>
      </div>

      {/* Product List */}
      <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4 text-white">Products</h2>
        {products.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500 text-sm">No products yet.</p>
            <p className="text-gray-600 text-xs mt-1">
              Add your first product to get started.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {products.map((product) => (
              <div
                key={product.id}
                className="flex items-center justify-between bg-gray-800 rounded-lg p-4"
              >
                <div>
                  <p className="text-white font-medium">{product.name}</p>
                  <p className="text-gray-400 text-xs mt-1">
                    {product.price} {product.currency}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`text-xs font-semibold px-2 py-1 rounded ${
                      product.status === 'active'
                        ? 'text-green-400 bg-green-900/30'
                        : product.status === 'draft'
                          ? 'text-yellow-400 bg-yellow-900/30'
                          : 'text-gray-400 bg-gray-700'
                    }`}
                  >
                    {product.status}
                  </span>
                  <button className="text-red-400 text-xs hover:text-red-300 transition-colors">
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Commerce Operations AI Agent */}
      <FeatureGatedSection feature="commerce_operations">
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4 text-white">Commerce Operations AI Agent</h2>
          <p className="text-gray-400 text-sm mb-4">
            AI-powered product catalog optimization, pricing suggestions, and inventory management.
          </p>
          <div className="grid md:grid-cols-2 gap-3">
            <div className="bg-gray-800 rounded-lg p-4">
              <p className="text-white font-medium text-sm">Pricing Optimization</p>
              <p className="text-gray-400 text-xs mt-1">AI-recommended pricing based on market data</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4">
              <p className="text-white font-medium text-sm">Catalog Analysis</p>
              <p className="text-gray-400 text-xs mt-1">Identify gaps and opportunities in your product catalog</p>
            </div>
          </div>
        </div>
      </FeatureGatedSection>
    </div>
  );
}
