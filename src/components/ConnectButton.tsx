"use client";

import { useWallet } from "@solana/wallet-adapter-react";
import { useEffect, useState } from "react";

export default function ConnectButton() {
  const { connected, publicKey, disconnect, connecting, disconnecting, wallets, select, connect } = useWallet();
  const [mounted, setMounted] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Log state changes for debugging
  useEffect(() => {
    console.log("State update - connected:", connected, "publicKey:", publicKey?.toBase58(), "connecting:", connecting);
  }, [connected, publicKey, connecting]);

  const handleSelectAndConnect = async (walletName: string) => {
    try {
      console.log("1. Selecting wallet:", walletName);
      // Select the wallet first
      select(walletName as any);
      
      // Wait for wallet state to update
      await new Promise(resolve => setTimeout(resolve, 500));
      
      console.log("2. Wallet selected, attempting connection...");
      console.log("3. Calling connect()...");
      
      // Now connect - the wallet should be selected
      if (wallets.length > 0) {
        await connect();
        console.log("4. ✅ Connect call completed");
      } else {
        console.error("No wallets available");
      }
      
      setShowModal(false);
    } catch (error) {
      console.error("❌ Connection error:", error);
      // Keep modal open on error so user can try again
    }
  };

  if (!mounted) {
    return null;
  }

  const isLoading = connecting || disconnecting;

  // Connected state - show wallet address
  if (connected && publicKey) {
    console.log("Rendering CONNECTED state with address:", publicKey.toBase58());
    return (
      <button
        onClick={async () => {
          try {
            console.log("Disconnecting...");
            await disconnect();
            console.log("✅ Disconnected");
          } catch (error) {
            console.error("Disconnect error:", error);
          }
        }}
        disabled={isLoading}
        className="px-4 py-2 bg-green-500 text-white rounded-md font-semibold hover:bg-green-600 transition-colors text-sm disabled:opacity-50"
      >
        {isLoading ? "Disconnecting..." : `${publicKey.toBase58().slice(0, 6)}...${publicKey.toBase58().slice(-4)}`}
      </button>
    );
  }

  // Disconnected state - show connect button
  console.log("Rendering DISCONNECTED state, connecting:", connecting);
  return (
    <>
      <button
        onClick={() => {
          console.log("Connect button clicked, wallets available:", wallets.length);
          setShowModal(true);
        }}
        disabled={isLoading}
        className="px-4 py-2 bg-[var(--accent)] text-[var(--bg-dark)] rounded-md font-semibold hover:bg-[var(--accent-hover)] transition-colors text-sm disabled:opacity-50"
      >
        {isLoading ? "Connecting..." : "Connect Wallet"}
      </button>

      {/* Wallet Selection Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-sm w-full mx-4">
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">Select a Wallet</h2>
              <div className="space-y-2">
                {wallets && wallets.length > 0 ? (
                  wallets.map((w) => (
                    <button
                      key={w.adapter.name}
                      onClick={() => handleSelectAndConnect(w.adapter.name)}
                      disabled={connecting}
                      className="w-full px-4 py-3 text-left rounded-lg border border-gray-300 hover:bg-blue-50 hover:border-blue-500 transition-colors text-gray-800 font-medium disabled:opacity-50"
                    >
                      {w.adapter.name}
                    </button>
                  ))
                ) : (
                  <p className="text-gray-600 text-center py-4">
                    No wallets found. Please install Phantom wallet.
                  </p>
                )}
              </div>
              <button
                onClick={() => setShowModal(false)}
                disabled={connecting}
                className="w-full mt-4 px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
