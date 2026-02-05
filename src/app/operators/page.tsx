"use client";

import { useState } from "react";
import PipelineLayout from "@/components/PipelineLayout";

export default function OperatorsPage() {
  const [signed, setSigned] = useState(false);

  function handleSign() {
    setSigned(true);
    localStorage.setItem("signedOperators", "true");
  }

  return (
    <PipelineLayout
      nextHref="/licensing"
      nextLabel="Sign & Continue"
      onNext={handleSign}
      disableNext={!signed}
    >
      <h2 className="text-xl font-bold text-[var(--accent)] mb-2">
        Step 2: Operators Agreement
      </h2>
      <p className="text-[var(--text-secondary)] text-sm mb-8">
        Review and sign the Operators Agreement to define your responsibilities
        as a merchant within the OPTIK ecosystem.
      </p>

      <div className="space-y-6 text-sm leading-relaxed text-[var(--text-secondary)]">
        <div>
          <h3 className="text-[var(--text-primary)] font-semibold mb-2">
            1. Operational Standards
          </h3>
          <p>
            Operators must maintain fair business practices, provide accurate
            product descriptions, fulfill orders in a timely manner, and
            respond to customer inquiries. OPTIK&apos;s AI continuously
            monitor compliance with these standards through on-chain
            transaction data.
          </p>
        </div>

        <div>
          <h3 className="text-[var(--text-primary)] font-semibold mb-2">
            2. Revenue Routing
          </h3>
          <p>
            All transaction revenue is processed through the Revenue Router
            smart contract. The immutable 3-15% protocol fee is automatically
            deducted on-chain, and the remaining percent, depending on teir selected, is settled directly to
            your connected wallet. Settlement occurs in under 2 seconds on
            Solana. There are no holds, escrows, or delayed payouts.
          </p>
        </div>

        <div>
          <h3 className="text-[var(--text-primary)] font-semibold mb-2">
            3. Multi-Chain Operations
          </h3>
          <p>
            Your Store Identity NFT is valid across Solana (primary) and all
            supported EVM chains (Ethereum, Polygon, and others). You may
            operate storefronts on multiple chains under a single identity.
            The same 3-15% fee structure applies on all chains.
          </p>
        </div>

        <div>
          <h3 className="text-[var(--text-primary)] font-semibold mb-2">
            4. Prohibited Activities
          </h3>
          <p>
            Operators may not sell prohibited goods or services, engage in
            money laundering, bypass the Revenue Router, attempt to transfer
            their Store Identity NFT, or interfere with other merchants&apos;
            operations. Violations are detected by verification agents and
            may result in NFT revocation.
          </p>
        </div>

        <div>
          <h3 className="text-[var(--text-primary)] font-semibold mb-2">
            5. Dispute Resolution
          </h3>
          <p>
            Disputes between operators, or between operators and customers,
            are resolved through the on-chain governance mechanism. All
            evidence is cryptographically verified. Decisions are recorded
            immutably and are final.
          </p>
        </div>

        <div>
          <h3 className="text-[var(--text-primary)] font-semibold mb-2">
            6. Termination
          </h3>
          <p>
            Operators may voluntarily cease operations at any time. Your
            Store Identity NFT remains on-chain as a historical record.
            Involuntary termination (revocation) only occurs for verified
            compliance violations and is processed through the MSA-ROOT
            validation layer.
          </p>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-[var(--border)]">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={signed}
            onChange={(e) => setSigned(e.target.checked)}
            className="mt-1 w-4 h-4 accent-[var(--accent)]"
          />
          <span className="text-sm text-[var(--text-primary)]">
            I agree to operate my store in accordance with the OPTIK Operators
            Agreement, including compliance with operational standards, revenue
            routing through the protocol, and acceptance of on-chain dispute
            resolution.
          </span>
        </label>
      </div>
    </PipelineLayout>
  );
}
