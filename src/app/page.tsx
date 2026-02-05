"use client";

import { useWallet } from "@solana/wallet-adapter-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function LandingPage() {
  const { publicKey, connected } = useWallet();
  const router = useRouter();

  useEffect(() => {
    if (connected && publicKey) {
      localStorage.setItem("wallet", publicKey.toBase58());
    } else {
      localStorage.removeItem("wallet");
    }
  }, [connected, publicKey]);

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center py-12">
        <p className="text-[var(--accent)] font-mono text-sm tracking-widest uppercase mb-4">
          The Future of Decentralized Commerce
        </p>
        <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
          Your Store. Your Identity.{" "}
          <span className="text-[var(--accent)]">On-Chain Forever.</span>
        </h1>
        <p className="text-[var(--text-secondary)] text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          OPTIK is an AI-agent-orchestrated e-commerce ecosystem that gives
          merchants a cryptographically verified, immutable store identity —
          backed by Solana, secured by smart contracts, and powered by
          autonomous verification agents.
        </p>

        <div className="flex flex-col items-center gap-4">
          {connected ? (
            <button
              onClick={() => router.push("/terms")}
              className="bg-[var(--accent)] text-[var(--bg-dark)] font-bold py-3 px-10 rounded-md hover:bg-[var(--accent-hover)] transition-colors text-lg"
            >
              Begin Onboarding
            </button>
          ) : (
            <p className="text-[var(--text-secondary)] text-sm">
              Connect your wallet above to get started.
            </p>
          )}
        </div>
      </section>

      {/* What is OPTIK */}
      <section>
        <SectionHeading
          label="The Ecosystem"
          title="What is OPTIK E-Commerce Ecosystem?"
        />
        <div className="grid md:grid-cols-2 gap-6">
          <InfoCard
            title="Decentralized Store Identity"
            description="Every merchant receives a soulbound (non-transferable) NFT that serves as their immutable, on-chain store credential. Your identity cannot be faked, stolen, or duplicated — it is permanently tied to your wallet."
          />
          <InfoCard
            title="OPTIK AI Orchestration"
            description="36 autonomous OPTIK AI systems manage onboarding, wallet auditing, verification, contract deployment, and compliance in a four-tier hierarchy. No human bottlenecks. No manual approvals. Deterministic, cryptographically proven execution every time."
          />
          <InfoCard
            title="Multi-Chain Architecture"
            description="Built on Solana for speed and near-zero fees, with EVM compatibility for Ethereum, Polygon, and other chains. Reach customers across every major blockchain ecosystem from a single identity."
          />
          <InfoCard
            title="Cryptographic Proof Chain"
            description="Every action in the ecosystem — from KYC to NFT minting — generates a SHA-256 verified proof. File-level, folder-level, and ecosystem-level proofs create an unbreakable audit trail for your business."
          />
        </div>
      </section>

      {/* Why Merchants Should Join */}
      <section>
        <SectionHeading
          label="For Merchants"
          title="Why OPTIK is the Future of E-Commerce"
        />
        <div className="space-y-6">
          <BenefitRow
            number="01"
            title="Eliminate Platform Risk"
            description="Traditional platforms can ban your store overnight. On OPTIK, your Store Identity NFT is soulbound to your wallet — no centralized authority can revoke your right to sell. Your store exists on-chain, independent of any single company."
          />
          <BenefitRow
            number="02"
            title="Transparent, Immutable Fees"
            description="Platform fees are hardcoded into the smart contract based on your subscription tier (3-15%), scaling with your business. Fees cannot be changed, raised, or hidden. No surprise rate hikes. No hidden fees. Compare that to the 15-45% traditional marketplaces charge."
          />
          <BenefitRow
            number="03"
            title="Instant Global Settlement"
            description="Revenue is routed through the on-chain Revenue Router in under 2 seconds on Solana. No 14-day holds. No payment processing delays. Funds arrive in your wallet the moment a sale completes."
          />
          <BenefitRow
            number="04"
            title="Verified Trust Signals"
            description="Every OPTIK merchant passes KYC/KYB verification, sanctions screening, and risk assessment — all cryptographically proven. Your customers see a verified store, not an anonymous listing. Trust drives conversion."
          />
          <BenefitRow
            number="05"
            title="Own Your Customer Relationships"
            description="No platform standing between you and your customers. No algorithm deciding your visibility. Your store, your data, your relationships — stored on-chain and in your own database, not locked inside someone else's walled garden."
          />
          <BenefitRow
            number="06"
            title="Built-In Compliance"
            description="Automated KYC/KYB via Persona and Onfido APIs, OFAC sanctions screening, and continuous risk assessment. Compliance is handled at the protocol level, so you can focus on selling."
          />
        </div>
      </section>

      {/* Revenue Streams */}
      <section>
        <SectionHeading
          label="Revenue Streams"
          title="Multiple Ways to Generate Revenue"
        />
        <div className="grid md:grid-cols-3 gap-6">
          <RevenueCard
            title="Direct Product Sales"
            description="Sell physical and digital products through your verified OPTIK storefront. Accept crypto payments (SOL, USDC, OPTIK token) with instant settlement to your wallet. No chargebacks on crypto transactions."
            highlight="98% revenue retained"
          />
          <RevenueCard
            title="OPTIK Token Ecosystem"
            description="The OPTIK token (1B supply, Solana SPL) powers the ecosystem. As the merchant network grows, token utility increases. Early merchants benefit from ecosystem growth as adoption drives token demand."
            highlight="Token-powered growth"
          />
          <RevenueCard
            title="Cross-Chain Commerce"
            description="Your single OPTIK identity works across Solana, Ethereum, Polygon, and other EVM chains. Access customers on every major blockchain without managing separate storefronts or identities per chain."
            highlight="Multi-chain reach"
          />
          <RevenueCard
            title="NFT-Backed Store Credit"
            description="Your Store Identity NFT acts as an on-chain credit score. Verified, active merchants with strong transaction history can leverage their NFT reputation for preferential terms with suppliers and partners."
            highlight="Reputation as collateral"
          />
          <RevenueCard
            title="Decentralized Marketplace"
            description="List your products on the OPTIK decentralized marketplace alongside other verified merchants. Buyers trust the network because every seller is KYC-verified with a soulbound identity NFT."
            highlight="Verified seller network"
          />
          <RevenueCard
            title="Merchant-to-Merchant B2B"
            description="Leverage the OPTIK merchant registry for B2B wholesale, supply chain partnerships, and cross-merchant promotions. Every counterparty is verified — reducing fraud risk in B2B transactions."
            highlight="Trusted B2B network"
          />
        </div>
      </section>

      {/* How It Works */}
      <section>
        <SectionHeading
          label="Onboarding"
          title="How It Works"
        />
        <div className="space-y-4">
          <StepCard
            step={1}
            title="Connect Your Wallet"
            description="Connect your Phantom (Solana) or MetaMask (EVM) wallet. Your wallet address becomes your merchant identity — no usernames, no passwords."
          />
          <StepCard
            step={2}
            title="Back Your NFT with OPTIK"
            description="Stake OPTIK tokens to back your Store Identity NFT. There is no upfront flat fee — the protocol charges a percentage of gross income based on your tier (3-15%), automatically routed through the Revenue Router smart contract as you earn."
          />
          <StepCard
            step={3}
            title="Automated Verification"
            description="OPTIK AI handles wallet connection auditing, identity verification (KYC), business verification (KYB), and sanctions screening. 36 automated systems validate every step with cryptographic proofs — no manual reviews, no delays."
          />
          <StepCard
            step={4}
            title="Connect Your Store"
            description="Provide your e-commerce platform API credentials (Shopify, WooCommerce, BigCommerce, or custom). OPTIK AI uses your API key to sync products, track orders, and route revenue — with read-only access by default and full on-chain audit logging."
          />
          <StepCard
            step={5}
            title="Store Identity NFT Minted"
            description="A soulbound, non-transferable NFT is minted to your wallet with your verified store profile. Metadata is pinned to IPFS for permanent, decentralized storage."
          />
          <StepCard
            step={6}
            title="You Are Live"
            description="Revenue routing activates, your dashboard goes live, and you can start selling. Every transaction flows through the Revenue Router with your tier's transparent, immutable fee (3-15%)."
          />
        </div>
      </section>

      {/* Technical Architecture */}
      <section>
        <SectionHeading
          label="Under the Hood"
          title="Enterprise-Grade Technical Architecture"
        />
        <div className="grid md:grid-cols-2 gap-6">
          <InfoCard
            title="5 Core Smart Contracts"
            description="StoreIdentityNFT (soulbound merchant credential backed by OPTIK tokens), RevenueRouter (immutable tiered fee routing based on subscription level), StoreRegistry (on-chain merchant directory), and AccessControl (role-based permissions)."
          />
          <InfoCard
            title="Four-Tier OPTIK AI Hierarchy"
            description="File-specialized systems own individual files. Folder supervisors validate cross-file integrity. The master execution layer orchestrates all operations. MSA-ROOT provides final ecosystem-level validation."
          />
          <InfoCard
            title="Solana-First Performance"
            description="Transactions finalize in under 2 seconds with fees under $0.01. The Anchor framework provides type-safe Rust programs. Phantom wallet integration gives a seamless merchant experience."
          />
          <InfoCard
            title="IPFS + Arweave Storage"
            description="All store metadata and NFT data is pinned to IPFS via Pinata with Arweave as a permanence backup. Your store profile exists independently of any single server or company."
          />
        </div>
      </section>

      {/* Comparison */}
      <section>
        <SectionHeading
          label="Compare"
          title="OPTIK vs Shopify"
        />
        <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)]">
                <th className="text-left p-4 text-[var(--text-secondary)]">Feature</th>
                <th className="text-center p-4 text-[var(--accent)] font-bold">OPTIK</th>
                <th className="text-center p-4 text-[var(--text-secondary)]">Shopify</th>
              </tr>
            </thead>
            <tbody className="text-[var(--text-secondary)]">
              <ComparisonRow feature="Monthly Subscription" optik="$0 — always free" traditional="$39-$2,300/month" />
              <ComparisonRow feature="Transaction Fee" optik="3-15% flat (one fee, all-in)" traditional="2.5-2.9% + 30¢ + gateway + apps" />
              <ComparisonRow feature="Effective Total Cost" optik="3% (Tier 1) to 15% (Tier 6)" traditional="4.6-8.4%+ (subscription + processing + apps)" />
              <ComparisonRow feature="Per-Order Fixed Fee" optik="$0" traditional="30¢ per order (adds up fast)" />
              <ComparisonRow feature="Third-Party Gateway Fee" optik="$0" traditional="0.5-2% extra if not using Shopify Payments" />
              <ComparisonRow feature="Essential App Costs" optik="OPTIK AI included free" traditional="$50-300+/month for reviews, email, SEO, etc." />
              <ComparisonRow feature="Settlement Time" optik="< 2 seconds (on-chain)" traditional="14-day rolling hold" />
              <ComparisonRow feature="Store Ownership" optik="On-chain NFT (yours forever)" traditional="Platform-controlled (can be banned)" />
              <ComparisonRow feature="Fee Transparency" optik="Hardcoded in smart contract" traditional="Hidden fees, variable rates" />
              <ComparisonRow feature="Customer Data" optik="Merchant-owned" traditional="Platform-owned" />
              <ComparisonRow feature="Multi-Chain" optik="Solana + EVM" traditional="Single platform" />
            </tbody>
          </table>
        </div>
        <div className="mt-4 grid md:grid-cols-3 gap-4">
          <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-xl p-5 text-center">
            <div className="text-2xl font-bold text-[var(--accent)]">$163+</div>
            <div className="text-xs text-[var(--text-secondary)] mt-1">saved/month at $3K revenue vs Shopify Basic</div>
          </div>
          <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-xl p-5 text-center">
            <div className="text-2xl font-bold text-[var(--accent)]">$155+</div>
            <div className="text-xs text-[var(--text-secondary)] mt-1">saved/month at $10K revenue vs Shopify</div>
          </div>
          <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-xl p-5 text-center">
            <div className="text-2xl font-bold text-[var(--accent)]">$9,588+</div>
            <div className="text-xs text-[var(--text-secondary)] mt-1">saved/year at $50K revenue vs Shopify Advanced</div>
          </div>
        </div>
      </section>

      {/* App Replacement */}
      <section>
        <SectionHeading
          label="Built-In"
          title="How OPTIK Replaces Your Paid Shopify Apps"
        />
        <p className="text-[var(--text-secondary)] text-sm mb-8 max-w-3xl">
          Shopify merchants spend $50-300+/month on third-party apps just to run a competitive store.
          OPTIK eliminates that entire cost layer by building these capabilities directly into the platform
          as autonomous OPTIK AI — included free with your subscription tier.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AppReplacementCard
            agent="Customer Intelligence"
            tier="Tier 2+"
            replaces="Judge.me, Loox, Yotpo, Stamped.io"
            shopifyCost="$15-50/mo"
            description="Autonomous customer behavior analysis, sentiment tracking, and feedback collection — no manual review app configuration or monthly fees."
          />
          <AppReplacementCard
            agent="Engineering & Enhancement Agent"
            tier="Tier 3+"
            replaces="Lucky Orange, Lifetimely, Google Analytics apps"
            shopifyCost="$15-50/mo"
            description="Advanced store analytics, conversion funnel optimization, and performance recommendations — powered by AI, not basic dashboards."
          />
          <AppReplacementCard
            agent="Marketing & Growth Agent"
            tier="Tier 4+"
            replaces="Klaviyo, Omnisend, Privy, SMSBump"
            shopifyCost="$20-100/mo"
            description="AI-driven viral marketing, automated campaign strategies, and growth optimization — replaces your entire email and SMS marketing stack."
          />
          <AppReplacementCard
            agent="Compliance & Audit Agent"
            tier="Tier 5+"
            replaces="Consentmo, TrustedSite, Enzuzo, GDPR apps"
            shopifyCost="$10-30/mo"
            description="Automated regulatory compliance, audit trail generation, and governance enforcement — built into the protocol, not bolted on."
          />
          <AppReplacementCard
            agent="Commerce Operations Agent"
            tier="Tier 6"
            replaces="Bold Upsell, ReConvert, Vitals, PageFly"
            shopifyCost="$15-50/mo"
            description="Full commerce lifecycle management, upsell/cross-sell intelligence, and operational automation — one agent replaces a dozen apps."
          />
          <AppReplacementCard
            agent="Wallet & Payments Agent"
            tier="Tier 6"
            replaces="Third-party gateways, Coinbase Commerce, crypto plugins"
            shopifyCost="0.5-2% per txn"
            description="Native multi-chain payment processing with instant settlement to your wallet — no gateway fees, no middlemen, no 14-day holds."
          />
        </div>
        <div className="mt-6 bg-[var(--bg-card)] border border-[var(--accent)] rounded-xl p-6 text-center">
          <p className="text-[var(--text-primary)] font-semibold mb-2">
            The average Shopify merchant pays $120-300/month in app subscriptions alone.
          </p>
          <p className="text-[var(--text-secondary)] text-sm">
            On OPTIK, every OPTIK AI is included in your tier fee — no app store, no extra invoices, no surprise charges.
            Your platform fee is the only fee.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-12">
        <h2 className="text-3xl font-bold mb-4">
          Ready to Own Your E-Commerce Future?
        </h2>
        <p className="text-[var(--text-secondary)] mb-8 max-w-lg mx-auto">
          Connect your wallet and begin the onboarding process. Join the
          network of verified, sovereign merchants building the next era of
          commerce.
        </p>
        <div className="flex flex-col items-center gap-4">
          {connected ? (
            <button
              onClick={() => router.push("/terms")}
              className="bg-[var(--accent)] text-[var(--bg-dark)] font-bold py-3 px-10 rounded-md hover:bg-[var(--accent-hover)] transition-colors text-lg"
            >
              Begin Onboarding
            </button>
          ) : (
            <p className="text-[var(--text-secondary)] text-sm">
              Connect your wallet above to get started.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}

/* ---- Sub-components ---- */

function SectionHeading({ label, title }: { label: string; title: string }) {
  return (
    <div className="mb-8">
      <p className="text-[var(--accent)] font-mono text-xs tracking-widest uppercase mb-2">
        {label}
      </p>
      <h2 className="text-2xl md:text-3xl font-bold">{title}</h2>
    </div>
  );
}

function InfoCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-xl p-6">
      <h3 className="text-[var(--text-primary)] font-semibold mb-3">
        {title}
      </h3>
      <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
        {description}
      </p>
    </div>
  );
}

function BenefitRow({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex gap-5 bg-[var(--bg-card)] border border-[var(--border)] rounded-xl p-6">
      <span className="text-[var(--accent)] font-mono text-2xl font-bold shrink-0">
        {number}
      </span>
      <div>
        <h3 className="text-[var(--text-primary)] font-semibold mb-2">
          {title}
        </h3>
        <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}

function RevenueCard({
  title,
  description,
  highlight,
}: {
  title: string;
  description: string;
  highlight: string;
}) {
  return (
    <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-xl p-6 flex flex-col">
      <span className="text-[var(--accent)] text-xs font-mono uppercase tracking-wider mb-3">
        {highlight}
      </span>
      <h3 className="text-[var(--text-primary)] font-semibold mb-3">
        {title}
      </h3>
      <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
        {description}
      </p>
    </div>
  );
}

function StepCard({
  step,
  title,
  description,
}: {
  step: number;
  title: string;
  description: string;
}) {
  return (
    <div className="flex gap-5 bg-[var(--bg-card)] border border-[var(--border)] rounded-xl p-6">
      <div className="w-10 h-10 rounded-full bg-[var(--accent)] text-[var(--bg-dark)] flex items-center justify-center font-bold text-sm shrink-0">
        {step}
      </div>
      <div>
        <h3 className="text-[var(--text-primary)] font-semibold mb-2">
          {title}
        </h3>
        <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}

function ComparisonRow({
  feature,
  optik,
  traditional,
}: {
  feature: string;
  optik: string;
  traditional: string;
}) {
  return (
    <tr className="border-b border-[var(--border)] last:border-b-0">
      <td className="p-4 font-medium text-[var(--text-primary)]">{feature}</td>
      <td className="p-4 text-center text-[var(--accent)] font-semibold">
        {optik}
      </td>
      <td className="p-4 text-center">{traditional}</td>
    </tr>
  );
}

function AppReplacementCard({
  agent,
  tier,
  replaces,
  shopifyCost,
  description,
}: {
  agent: string;
  tier: string;
  replaces: string;
  shopifyCost: string;
  description: string;
}) {
  return (
    <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-xl p-5 flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <span className="text-[var(--accent)] text-xs font-mono uppercase tracking-wider">
          {tier}
        </span>
        <span className="text-red-400 text-xs line-through">{shopifyCost}</span>
      </div>
      <h3 className="text-[var(--text-primary)] font-semibold mb-2 text-sm">
        {agent}
      </h3>
      <p className="text-[var(--text-secondary)] text-xs mb-3 leading-relaxed flex-grow">
        {description}
      </p>
      <div className="border-t border-[var(--border)] pt-3 mt-auto">
        <p className="text-xs text-[var(--text-secondary)]">
          <span className="text-red-400 font-medium">Replaces:</span>{" "}
          {replaces}
        </p>
      </div>
    </div>
  );
}
