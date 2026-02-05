"use client";

import { useWalletConnectionAgent } from "@/services/wallet_connection_agent";
import { useEffect, useState } from "react";

export default function WalletStatusDisplay() {
  const { connectionStatus, connect, disconnect, wallet, connecting } = useWalletConnectionAgent();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) return null;

  const isConnected = connectionStatus.status === "200 OK" && connectionStatus.isConnected;

  return (
    <div className="space-y-2">
      {/* Status Badge */}
      <div className="flex items-center gap-2">
        <div
          className={`w-3 h-3 rounded-full ${
            isConnected ? "bg-green-500" : connectionStatus.error ? "bg-red-500" : "bg-yellow-500"
          }`}
        />
        <span className="text-sm font-semibold">
          {connectionStatus.status}
        </span>
      </div>

      {/* Connection Button or Address */}
      {isConnected ? (
        <button
          onClick={() => disconnect()}
          className="px-4 py-2 bg-green-600 text-white rounded-md font-semibold hover:bg-green-700 transition-colors cursor-pointer"
        >
          {connectionStatus.publicKey
            ? `${connectionStatus.publicKey.slice(0, 4)}...${connectionStatus.publicKey.slice(-4)}`
            : "Connected"}
        </button>
      ) : (
        <button
          onClick={() => connect()}
          disabled={connecting}
          className={`px-4 py-2 rounded-md font-semibold transition-colors ${
            connecting
              ? "bg-blue-500 text-white opacity-70 cursor-wait"
              : "bg-blue-600 text-white hover:bg-blue-700 cursor-pointer"
          }`}
        >
          {connecting ? "Connecting..." : "Connect Wallet"}
        </button>
      )}

      {/* Error Display */}
      {connectionStatus.error && (
        <div className="p-3 bg-red-100 border border-red-300 rounded-md">
          <p className="text-sm text-red-800">
            <strong>Error:</strong> {connectionStatus.error}
          </p>
          <p className="text-xs text-red-600 mt-1">
            Make sure Phantom wallet is installed and enabled.
          </p>
        </div>
      )}

      {/* Status Info */}
      <div className="text-xs text-[var(--text-secondary)]">
        <p>Status: {connectionStatus.status}</p>
        <p>Time: {new Date(connectionStatus.timestamp).toLocaleTimeString()}</p>
      </div>
    </div>
  );
}
