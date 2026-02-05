"use client";

import { useMemo } from "react";
import {
  ConnectionProvider,
  WalletProvider as SolanaWalletProvider,
} from "@solana/wallet-adapter-react";
import { WalletModalProvider } from "@solana/wallet-adapter-react-ui";
import "@solana/wallet-adapter-react-ui/styles.css";

import { PhantomWalletAdapter } from "@solana/wallet-adapter-wallets";
import { clusterApiUrl } from "@solana/web3.js";

export default function WalletProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // Use devnet for development, mainnet-beta for production
  const network = process.env.NEXT_PUBLIC_SOLANA_NETWORK || "devnet";
  const endpoint = useMemo(
    () => {
      // Use custom RPC if provided, otherwise use cluster API
      const rpc = process.env.NEXT_PUBLIC_SOLANA_RPC_URL;
      return rpc || clusterApiUrl(network as "devnet" | "testnet" | "mainnet-beta");
    },
    [network]
  );

  const wallets = useMemo(() => {
    try {
      return [new PhantomWalletAdapter()];
    } catch (error) {
      console.warn("Failed to initialize Phantom wallet adapter:", error);
      return [];
    }
  }, []);

  return (
    <ConnectionProvider endpoint={endpoint}>
      <SolanaWalletProvider wallets={wallets} autoConnect={false}>
        <WalletModalProvider>{children}</WalletModalProvider>
      </SolanaWalletProvider>
    </ConnectionProvider>
  );
}
