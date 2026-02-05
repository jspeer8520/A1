"use client";

import { useState } from "react";
import PipelineLayout from "@/components/PipelineLayout";

export default function LicensingPage() {
  const [accepted, setAccepted] = useState(false);

  function handleAccept() {
    setAccepted(true);
    localStorage.setItem("acceptedLicensing", "true");
  }

  return (
    <PipelineLayout
      nextHref="/integration"
      nextLabel="Accept & Proceed to Store Integration"
      onNext={handleAccept}
      disableNext={!accepted}
    >
      <h2 className="text-xl font-bold text-[var(--accent)] mb-2">
        Step 3: Licensing Agreement
      </h2>
      <p className="text-[var(--text-secondary)] text-sm mb-8">
        Review the licensing terms that govern your use of the OPTIK platform
        and its technology. Once accepted, you can proceed to the onboarding
        application.
      </p>

      <div className="space-y-6 text-sm leading-relaxed text-[var(--text-secondary)]">
        <div>
          <h3 className="text-[var(--text-primary)] font-semibold mb-2">
            1. Platform License
          </h3>
          <p>
            By completing onboarding, you are granted a non-exclusive,
            non-transferable license to operate a store within the OPTIK
            ecosystem. This license is bound to your Store Identity NFT and
            your connected wallet address. The license is valid for as long as
            your NFT remains active and unrevoked.
          </p>
        </div>

        <div>
          <h3 className="text-[var(--text-primary)] font-semibold mb-2">
            2. Smart Contract Interaction
          </h3>
          <p>
            All smart contracts within the ecosystem — Revenue Router, Store
            Identity NFT, Store Registry, and Access Control —
            are proprietary OPTIK protocol contracts. Operators interact with
            these contracts exclusively through the OPTIK platform interface
            and approved APIs. Direct contract interaction outside the platform
            is not supported.
          </p>
        </div>

        <div>
          <h3 className="text-[var(--text-primary)] font-semibold mb-2">
            3. OPTIK Token
          </h3>
          <p>
            The OPTIK token (Solana SPL, 1 billion total supply, 6 decimals)
            is the native utility token of the ecosystem. Token holders may
            participate in governance, staking, and ecosystem incentives.
            The token is not a security and does not represent equity or
            ownership in OPTIK.
          </p>
        </div>

        <div>
          <h3 className="text-[var(--text-primary)] font-semibold mb-2">
            4. Intellectual Property
          </h3>
          <p>
            The OPTIK brand, OPTIK AI architecture, proof chain system, and
            protocol design are protected intellectual property. Your license
            grants you the right to use the platform for commerce — it does
            not grant rights to the underlying technology, source code, or
            agent infrastructure.
          </p>
        </div>

        <div>
          <h3 className="text-[var(--text-primary)] font-semibold mb-2">
            5. License Revocation
          </h3>
          <p>
            Violation of the Terms & Conditions or Operators Agreement may
            result in license revocation. Revocation is processed through
            the MSA-ROOT validation layer and results in your Store Identity
            NFT being flagged on-chain. Revocation decisions are final and
            cryptographically recorded.
          </p>
        </div>

        <div>
          <h3 className="text-[var(--text-primary)] font-semibold mb-2">
            6. Liability Limitations
          </h3>
          <p>
            OPTIK provides the protocol infrastructure on an as-is basis.
            Smart contract interactions are irreversible by design. OPTIK
            is not liable for losses resulting from wallet compromise,
            incorrect transaction parameters, or blockchain network issues.
            Merchants are responsible for securing their own wallets and
            private keys.
          </p>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-[var(--border)]">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={accepted}
            onChange={(e) => setAccepted(e.target.checked)}
            className="mt-1 w-4 h-4 accent-[var(--accent)]"
          />
          <span className="text-sm text-[var(--text-primary)]">
            I accept the OPTIK Licensing Agreement and understand that my
            platform license is tied to my Store Identity NFT and wallet
            address.
          </span>
        </label>
      </div>
    </PipelineLayout>
  );
}
