"use client";

import { ReactNode } from "react";
import WalletProvider from "./WalletProvider";
import { SubscriptionProvider } from "@/context/SubscriptionContext";
import Navbar from "./Navbar";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <WalletProvider>
      <SubscriptionProvider>
        <Navbar />
        <main className="max-w-4xl mx-auto px-4 py-10">
          {children}
        </main>
      </SubscriptionProvider>
    </WalletProvider>
  );
}
