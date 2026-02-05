"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useWallet } from "@solana/wallet-adapter-react";
import PipelineLayout from "@/components/PipelineLayout";
import { TierComparison } from "@/components/TierComparison";
import { SubscriptionTier } from "@/types/subscription";

export default function OnboardingPage() {
  const router = useRouter();
  const { publicKey, connected } = useWallet();
  const [step, setStep] = useState<"tier" | "details">("tier");
  const [selectedTier, setSelectedTier] = useState<SubscriptionTier | null>(null);
  const [storeName, setStoreName] = useState("");
  const [dbaName, setDbaName] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [jurisdiction, setJurisdiction] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState<{
    tokenId: string;
    storeName: string;
    tier: SubscriptionTier;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(null);

    if (!selectedTier) {
      setError("Please select a subscription tier");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/onboarding/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          storeName,
          dbaName,
          email,
          website,
          jurisdiction,
          businessType,
          wallet: publicKey?.toBase58(),
          tier: selectedTier,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Onboarding failed");
      }

      setSuccess({ tokenId: data.tokenId, storeName: data.storeName, tier: selectedTier });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Onboarding failed");
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    const tierNames: Record<SubscriptionTier, string> = {
      1: "Basic",
      2: "Growth",
      3: "Analytics+",
      4: "Commerce Pro",
      5: "Enterprise",
      6: "Ultimate",
    };

    const tierFees: Record<SubscriptionTier, number> = {
      1: 3,
      2: 5,
      3: 7,
      4: 9,
      5: 12,
      6: 15,
    };

    return (
      <PipelineLayout>
        <div className="text-center space-y-6 py-4">
          <div className="w-16 h-16 rounded-full bg-[var(--accent)] text-[var(--bg-dark)] flex items-center justify-center text-3xl font-bold mx-auto">
            &#10003;
          </div>
          <h2 className="text-2xl font-bold text-[var(--text-primary)]">
            Onboarding Complete
          </h2>
          <p className="text-[var(--text-secondary)] max-w-md mx-auto">
            <strong className="text-[var(--text-primary)]">{success.storeName}</strong>{" "}
            has been successfully registered on the OPTIK ecosystem with the{" "}
            <strong>{tierNames[success.tier]}</strong> subscription tier. Your Store
            Identity NFT has been minted.
          </p>

          <div className="bg-[var(--bg-page)] border border-[var(--border)] rounded-lg p-5 text-left max-w-md mx-auto space-y-3">
            <div>
              <p className="text-xs text-[var(--text-secondary)]">
                Store Identity NFT Token ID
              </p>
              <p className="text-[var(--accent)] font-mono text-sm break-all mt-1">
                {success.tokenId}
              </p>
            </div>
            <div>
              <p className="text-xs text-[var(--text-secondary)]">
                Subscription Tier
              </p>
              <p className="text-[var(--text-primary)] font-semibold text-sm mt-1">
                {tierNames[success.tier]} ({tierFees[success.tier]}% platform fee)
              </p>
            </div>
            <div>
              <p className="text-xs text-[var(--text-secondary)]">
                Wallet Address
              </p>
              <p className="text-[var(--text-primary)] font-mono text-sm break-all mt-1">
                {publicKey?.toBase58()}
              </p>
            </div>
            <div>
              <p className="text-xs text-[var(--text-secondary)]">Status</p>
              <p className="text-[var(--accent)] font-semibold text-sm mt-1">
                LIVE — Revenue Routing Active
              </p>
            </div>
          </div>

          <div className="text-xs text-[var(--text-secondary)] max-w-sm mx-auto space-y-1">
            <p>Your OPTIK AI are now operational:</p>
            <p>
              Wallet Audited &middot; KYC Verified &middot; Store Synced &middot; NFT Minted &middot; Registry Updated &middot;
              Revenue Router Active &middot; Dashboard Ready
            </p>
          </div>

          {/* Dashboard Access Instructions */}
          <div className="bg-[var(--bg-page)] border border-[var(--border)] rounded-lg p-5 text-left max-w-md mx-auto space-y-4">
            <h3 className="text-sm font-bold text-[var(--text-primary)]">
              How to Access Your Dashboard
            </h3>
            <div className="space-y-3 text-xs text-[var(--text-secondary)]">
              <div className="flex items-start gap-3">
                <span className="text-[var(--accent)] font-bold shrink-0">1.</span>
                <p>
                  Click the <strong className="text-[var(--text-primary)]">Go to Dashboard</strong> button
                  below to access your store management panel.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-[var(--accent)] font-bold shrink-0">2.</span>
                <p>
                  Your dashboard is always available at <strong className="text-[var(--text-primary)] font-mono">/dashboard</strong>.
                  Connect with the same wallet used during onboarding to authenticate.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-[var(--accent)] font-bold shrink-0">3.</span>
                <p>
                  From the dashboard you can manage your store identity, products, users,
                  finances, compliance logs, mobile apps, and dApp configuration.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-[var(--accent)] font-bold shrink-0">4.</span>
                <p>
                  AI agents unlocked by your <strong className="text-[var(--text-primary)]">{tierNames[success.tier]}</strong> tier
                  are already active and will appear in their respective dashboard sections.
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={() => router.push("/dashboard")}
            className="bg-[var(--accent)] text-[var(--bg-dark)] font-bold py-3 px-8 rounded-md hover:bg-[var(--accent-hover)] transition-colors text-sm"
          >
            Go to Dashboard
          </button>
        </div>
      </PipelineLayout>
    );
  }

  return (
    <PipelineLayout>
      <h2 className="text-xl font-bold text-[var(--accent)] mb-2">
        Step 5: Store Onboarding Application
      </h2>
      <p className="text-[var(--text-secondary)] text-sm mb-8">
        {step === "tier"
          ? "Choose your subscription tier to unlock OPTIK AI and advanced features."
          : "Submit your store details to begin the automated onboarding process."}
      </p>

      {step === "tier" ? (
        <div className="space-y-6">
          <TierComparison
            selectedTier={selectedTier || undefined}
            onSelectTier={setSelectedTier}
          />
          <button
            type="button"
            onClick={() => setStep("details")}
            disabled={!selectedTier}
            className="w-full bg-[var(--accent)] text-[var(--bg-dark)] font-bold py-3 rounded-md hover:bg-[var(--accent-hover)] transition-colors disabled:opacity-40 disabled:cursor-not-allowed text-sm"
          >
            Continue to Details
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
        {error && (
          <div className="bg-red-900/30 border border-red-700 text-red-300 px-4 py-3 rounded-md text-sm">
            {error}
          </div>
        )}

        {/* Wallet (read-only) */}
        <div className="bg-[var(--bg-page)] border border-[var(--border)] rounded-md p-4">
          <p className="text-xs text-[var(--text-secondary)] mb-1">
            Connected Wallet
          </p>
          <p className="text-[var(--accent)] font-mono text-sm break-all">
            {publicKey?.toBase58()}
          </p>
        </div>

        {/* Store Identity Section */}
        <fieldset className="space-y-4">
          <legend className="text-[var(--text-primary)] font-semibold text-sm mb-3">
            Store Identity
          </legend>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[var(--text-secondary)] text-xs mb-1">
                Legal Business Name *
              </label>
              <input
                type="text"
                placeholder="ACME Commerce LLC"
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                required
                className="w-full bg-[var(--bg-page)] border border-[var(--border)] rounded-md px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/50 focus:outline-none focus:border-[var(--accent)] transition-colors"
              />
            </div>
            <div>
              <label className="block text-[var(--text-secondary)] text-xs mb-1">
                DBA / Trade Name
              </label>
              <input
                type="text"
                placeholder="ACME Store"
                value={dbaName}
                onChange={(e) => setDbaName(e.target.value)}
                className="w-full bg-[var(--bg-page)] border border-[var(--border)] rounded-md px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/50 focus:outline-none focus:border-[var(--accent)] transition-colors"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[var(--text-secondary)] text-xs mb-1">
                Contact Email *
              </label>
              <input
                type="email"
                placeholder="contact@store.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-[var(--bg-page)] border border-[var(--border)] rounded-md px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/50 focus:outline-none focus:border-[var(--accent)] transition-colors"
              />
            </div>
            <div>
              <label className="block text-[var(--text-secondary)] text-xs mb-1">
                Store Website *
              </label>
              <input
                type="url"
                placeholder="https://mystore.com"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                required
                className="w-full bg-[var(--bg-page)] border border-[var(--border)] rounded-md px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/50 focus:outline-none focus:border-[var(--accent)] transition-colors"
              />
            </div>
          </div>
        </fieldset>

        {/* Business Details Section */}
        <fieldset className="space-y-4">
          <legend className="text-[var(--text-primary)] font-semibold text-sm mb-3">
            Business Details
          </legend>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[var(--text-secondary)] text-xs mb-1">
                Jurisdiction *
              </label>
              <input
                type="text"
                placeholder="United States, Delaware"
                value={jurisdiction}
                onChange={(e) => setJurisdiction(e.target.value)}
                required
                className="w-full bg-[var(--bg-page)] border border-[var(--border)] rounded-md px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/50 focus:outline-none focus:border-[var(--accent)] transition-colors"
              />
            </div>
            <div>
              <label className="block text-[var(--text-secondary)] text-xs mb-1">
                Business Type *
              </label>
              <select
                value={businessType}
                onChange={(e) => setBusinessType(e.target.value)}
                required
                className="w-full bg-[var(--bg-page)] border border-[var(--border)] rounded-md px-4 py-3 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] transition-colors"
              >
                <option value="">Select type...</option>
                <option value="sole_proprietorship">Sole Proprietorship</option>
                <option value="llc">LLC</option>
                <option value="corporation">Corporation</option>
                <option value="partnership">Partnership</option>
                <option value="nonprofit">Nonprofit</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
        </fieldset>

        {/* What Happens Next */}
        <div className="bg-[var(--bg-page)] border border-[var(--border)] rounded-md p-4 space-y-2">
          <p className="text-xs font-semibold text-[var(--text-primary)]">
            What happens after you submit:
          </p>
          <ul className="text-xs text-[var(--text-secondary)] space-y-1 list-none">
            <li>1. OPTIK token backing is verified for your NFT</li>
            <li>2. Wallet Connection Audit Agent verifies wallet authorization and signature integrity</li>
            <li>3. Form Validation Agent checks all fields</li>
            <li>4. KYC/KYB Verification Agents run identity checks</li>
            <li>5. Sanctions Screening Agent performs OFAC review</li>
            <li>6. Store Integration Agent validates API credentials and syncs your store catalog</li>
            <li>7. Metadata Builder uploads your profile to IPFS</li>
            <li>8. Store Identity NFT is minted and backed with OPTIK</li>
            <li>9. Store Registry is updated on-chain</li>
            <li>10. Revenue Router activates (2% of gross income)</li>
          </ul>
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setStep("tier")}
            className="flex-1 bg-[var(--bg-page)] border border-[var(--border)] text-[var(--text-primary)] font-bold py-3 rounded-md hover:border-[var(--accent)] transition-colors text-sm"
          >
            Back
          </button>
          <button
            type="submit"
            disabled={loading || !connected}
            className="flex-1 bg-[var(--accent)] text-[var(--bg-dark)] font-bold py-3 rounded-md hover:bg-[var(--accent-hover)] transition-colors disabled:opacity-40 disabled:cursor-not-allowed text-sm"
          >
            {loading ? "Processing — Agents Running..." : "Submit Onboarding Application"}
          </button>
        </div>
      </form>
      )}
    </PipelineLayout>
  );
}
