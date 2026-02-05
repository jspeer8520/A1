import { useWallet } from "@solana/wallet-adapter-react";
import { useEffect, useState } from "react";

export interface WalletConnectionStatus {
  isConnected: boolean;
  publicKey: string | null;
  status: "200 OK" | "CONNECTING" | "ERROR";
  error: string | null;
  timestamp: string;
}

export class WalletConnectionAgent {
  private maxRetries = 10;
  private retryCount = 0;
  private retryDelay = 1000;
  private statusCallback?: (status: WalletConnectionStatus) => void;

  async initializeWallet(): Promise<WalletConnectionStatus> {
    return new Promise((resolve) => {
      const attemptConnection = async () => {
        try {
          // Check if Phantom is available
          if (!window.solana?.isPhantom) {
            if (this.retryCount < this.maxRetries) {
              this.retryCount++;
              console.log(`Retry ${this.retryCount}/${this.maxRetries}: Waiting for Phantom...`);
              setTimeout(() => attemptConnection(), this.retryDelay);
              return;
            }
            throw new Error("Phantom wallet not found");
          }

          // Phantom is available
          const status: WalletConnectionStatus = {
            isConnected: false,
            publicKey: null,
            status: "200 OK",
            error: null,
            timestamp: new Date().toISOString(),
          };

          if (this.statusCallback) {
            this.statusCallback(status);
          }

          resolve(status);
        } catch (error) {
          const errorMsg = error instanceof Error ? error.message : "Unknown error";
          
          if (this.retryCount < this.maxRetries) {
            this.retryCount++;
            console.error(`Connection error (retry ${this.retryCount}/${this.maxRetries}):`, errorMsg);
            setTimeout(() => attemptConnection(), this.retryDelay);
          } else {
            const status: WalletConnectionStatus = {
              isConnected: false,
              publicKey: null,
              status: "ERROR",
              error: errorMsg,
              timestamp: new Date().toISOString(),
            };

            if (this.statusCallback) {
              this.statusCallback(status);
            }

            resolve(status);
          }
        }
      };

      attemptConnection();
    });
  }

  onStatusChange(callback: (status: WalletConnectionStatus) => void) {
    this.statusCallback = callback;
  }

  setMaxRetries(count: number) {
    this.maxRetries = count;
  }

  setRetryDelay(ms: number) {
    this.retryDelay = ms;
  }
}

export function useWalletConnectionAgent() {
  const { connect, publicKey, connecting, wallet, disconnect } = useWallet();
  const [connectionStatus, setConnectionStatus] = useState<WalletConnectionStatus>({
    isConnected: !!publicKey,
    publicKey: publicKey?.toString() || null,
    status: publicKey ? "200 OK" : "CONNECTING",
    error: null,
    timestamp: new Date().toISOString(),
  });

  const agent = new WalletConnectionAgent();
  agent.onStatusChange(setConnectionStatus);

  useEffect(() => {
    agent.initializeWallet().then((status) => {
      setConnectionStatus(status);
    });
  }, []);

  useEffect(() => {
    // Update status when publicKey changes
    if (publicKey) {
      setConnectionStatus({
        isConnected: true,
        publicKey: publicKey.toString(),
        status: "200 OK",
        error: null,
        timestamp: new Date().toISOString(),
      });
    }
  }, [publicKey]);

  return {
    connectionStatus,
    connect,
    disconnect,
    wallet,
    connecting,
  };
}
