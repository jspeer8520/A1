

"use client";

import { useState, useEffect } from "react";
import { useWallet } from "@solana/wallet-adapter-react";

export default function PhantomConnectionModal() {
  const { wallet, connect, publicKey, connecting, disconnect } = useWallet();
  const [isOpen, setIsOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isAttemptingConnection, setIsAttemptingConnection] = useState(false);

  const handleConnectPhantom = async () => {
    try {
      setError(null);
      setIsAttemptingConnection(true);
      setIsOpen(true);

      if (!window.solana?.isPhantom) {
        setError("Phantom wallet not detected. Please install it first.");
        setIsAttemptingConnection(false);
        setTimeout(() => setIsOpen(false), 3000);
        return;
      }

      if (!publicKey && wallet) {
        await connect();
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to connect";
      setError(errorMessage);
      setIsAttemptingConnection(false);
      setTimeout(() => setIsOpen(false), 3000);
    }
  };

  useEffect(() => {
    if (publicKey && isOpen) {
      setIsAttemptingConnection(false);
      setTimeout(() => setIsOpen(false), 1000);
    }
  }, [publicKey, isOpen]);

  useEffect(() => {
    if (!connecting && isAttemptingConnection) {
      if (publicKey) {
        setIsAttemptingConnection(false);
      }
    }
  }, [connecting, isAttemptingConnection, publicKey]);

  const handleDisconnect = async () => {
    try {
      await disconnect();
    } catch (err) {
      console.error("Disconnect failed:", err);
    }
  };

  return (
    <>
      {!publicKey ? (
        <button
          onClick={handleConnectPhantom}
          disabled={isAttemptingConnection}
          className={`px-4 py-2 rounded-md font-semibold transition-colors ${
            isAttemptingConnection
              ? "bg-[var(--accent)] text-[var(--bg-dark)] opacity-70 cursor-wait"
              : "bg-[var(--accent)] text-[var(--bg-dark)] hover:bg-[var(--accent-hover)] active:scale-95 cursor-pointer"
          }`}
        >
          {isAttemptingConnection ? "Connecting..." : "Connect Wallet"}
        </button>
      ) : (
        <button
          onClick={handleDisconnect}
          className="px-4 py-2 bg-[var(--border)] text-[var(--text-primary)] rounded-md font-semibold hover:bg-[var(--accent)] transition-colors cursor-pointer"
        >
          {publicKey.toString().slice(0, 4)}...{publicKey.toString().slice(-4)}
        </button>
      )}

      {isOpen && isAttemptingConnection && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-[var(--bg-card)] rounded-lg w-96 max-w-sm mx-auto overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between p-4 border-b border-[var(--border)]">
              <div />
              <button
                onClick={() => {
                  setIsOpen(false);
                  setIsAttemptingConnection(false);
                }}
                className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="p-8 text-center">
              {error ? (
                <>
                  <div className="mb-4 text-red-500 font-semibold">Connection Error</div>
                  <p className="text-[var(--text-secondary)] mb-4">{error}</p>
                  <button onClick={() => setIsOpen(false)} className="px-4 py-2 bg-[var(--accent)] text-[var(--bg-dark)] rounded-md font-semibold">
                    Close
                  </button>
                </>
              ) : (
                <>
                  <div className="mb-6 flex justify-center">
                    <div className="w-20 h-20 bg-purple-600 rounded-full flex items-center justify-center animate-pulse">
                      <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
                      </svg>
                    </div>
                  </div>
                  <h2 className="text-xl font-bold text-[var(--text-primary)] mb-2">Opening Phantom...</h2>
                  <p className="text-[var(--text-secondary)] mb-6">Confirm connection in the extension</p>
                  <div className="flex justify-center mb-4">
                    <div className="w-8 h-8 border-4 border-[var(--border)] border-t-[var(--accent)] rounded-full animate-spin" />
                  </div>
                  <p className="text-sm text-[var(--text-secondary)]">A window should appear asking you to confirm. If it doesn't, click the Phantom extension icon.</p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
