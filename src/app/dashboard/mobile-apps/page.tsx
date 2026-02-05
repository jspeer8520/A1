'use client';

import React from 'react';
import { useSubscription } from '@/context/SubscriptionContext';
import { FeatureGatedSection } from '@/components/FeatureGatedSection';

export default function MobileAppsPage() {
  const { storeProfile, loading } = useSubscription();

  if (loading) {
    return (
      <div className="container mx-auto">
        <div className="text-center py-12">
          <p className="text-gray-400">Loading mobile app settings...</p>
        </div>
      </div>
    );
  }

  if (!storeProfile) {
    return (
      <div className="container mx-auto space-y-8">
        <h2 className="text-3xl font-bold mb-6 text-white">Mobile App Control (Android / iOS)</h2>
        
        {/* Mobile App Setup Instructions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-orange-900/20 border border-orange-500/30 rounded-lg p-4">
            <h3 className="font-bold text-orange-300 mb-3">📥 Download SDK</h3>
            <p className="text-sm text-gray-300">Install OPTIK SDK in your mobile app</p>
            <p className="text-xs text-gray-400 mt-2">npm i @optik/mobile-sdk</p>
          </div>
          <div className="bg-orange-900/20 border border-orange-500/30 rounded-lg p-4">
            <h3 className="font-bold text-orange-300 mb-3">🔐 Initialize SDK</h3>
            <p className="text-sm text-gray-300">Add your API key to app config</p>
            <p className="text-xs text-gray-400 mt-2">One-time setup in your code</p>
          </div>
          <div className="bg-orange-900/20 border border-orange-500/30 rounded-lg p-4">
            <h3 className="font-bold text-orange-300 mb-3">🚀 Deploy to App Store</h3>
            <p className="text-sm text-gray-300">Submit to Google Play & Apple App Store</p>
            <p className="text-xs text-gray-400 mt-2">Review takes 24-48 hours</p>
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
      {/* Mobile App Setup Instructions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-orange-900/20 border border-orange-500/30 rounded-lg p-4">
          <h3 className="font-bold text-orange-300 mb-3">📥 Download SDK</h3>
          <p className="text-sm text-gray-300">Install OPTIK SDK in your mobile app</p>
          <p className="text-xs text-gray-400 mt-2">npm i @optik/mobile-sdk</p>
        </div>
        <div className="bg-orange-900/20 border border-orange-500/30 rounded-lg p-4">
          <h3 className="font-bold text-orange-300 mb-3">🔐 Initialize SDK</h3>
          <p className="text-sm text-gray-300">Add your API key to app config</p>
          <p className="text-xs text-gray-400 mt-2">One-time setup in your code</p>
        </div>
        <div className="bg-orange-900/20 border border-orange-500/30 rounded-lg p-4">
          <h3 className="font-bold text-orange-300 mb-3">🚀 Deploy to App Store</h3>
          <p className="text-sm text-gray-300">Submit to Google Play & Apple App Store</p>
          <p className="text-xs text-gray-400 mt-2">Review takes 24-48 hours</p>
        </div>
      </div>

      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Mobile App Control (Android / iOS)</h1>
        <p className="text-gray-400">
          Manage mobile app deployment, feature toggles, and platform-specific settings.
        </p>
      </div>

      {/* App Status */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-green-900/30 rounded-lg flex items-center justify-center">
              <span className="text-green-400 text-lg font-bold">A</span>
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Android App</h2>
              <p className="text-gray-400 text-xs">Google Play Store</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-400 text-sm">Status</span>
              <span className="text-yellow-400 text-sm font-medium">Not Deployed</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400 text-sm">Version</span>
              <span className="text-gray-500 text-sm">--</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400 text-sm">Downloads</span>
              <span className="text-gray-500 text-sm">--</span>
            </div>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-blue-900/30 rounded-lg flex items-center justify-center">
              <span className="text-blue-400 text-lg font-bold">i</span>
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">iOS App</h2>
              <p className="text-gray-400 text-xs">Apple App Store</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-400 text-sm">Status</span>
              <span className="text-yellow-400 text-sm font-medium">Not Deployed</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400 text-sm">Version</span>
              <span className="text-gray-500 text-sm">--</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400 text-sm">Downloads</span>
              <span className="text-gray-500 text-sm">--</span>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Toggles */}
      <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4 text-white">Feature Toggles</h2>
        <p className="text-gray-400 text-sm mb-4">
          Control which features are enabled in your mobile applications.
        </p>
        <div className="space-y-3">
          {[
            { name: 'Push Notifications', description: 'Send order updates and promotions', enabled: true },
            { name: 'In-App Payments', description: 'Accept crypto payments within the app', enabled: true },
            { name: 'Biometric Auth', description: 'Enable fingerprint and face ID login', enabled: false },
            { name: 'Offline Mode', description: 'Allow browsing catalog without internet', enabled: false },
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

      {/* Engineering AI Agent */}
      <FeatureGatedSection feature="engineering_enhancement">
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4 text-white">Engineering & Enhancement AI Agent</h2>
          <p className="text-gray-400 text-sm mb-4">
            AI-powered mobile app optimization, crash analysis, and performance monitoring.
          </p>
          <div className="grid md:grid-cols-2 gap-3">
            <div className="bg-gray-800 rounded-lg p-4">
              <p className="text-white font-medium text-sm">Crash Analysis</p>
              <p className="text-gray-400 text-xs mt-1">Automated crash report analysis and fix suggestions</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4">
              <p className="text-white font-medium text-sm">Performance Monitoring</p>
              <p className="text-gray-400 text-xs mt-1">Track app performance metrics and optimization tips</p>
            </div>
          </div>
        </div>
      </FeatureGatedSection>
    </div>
  );
}
