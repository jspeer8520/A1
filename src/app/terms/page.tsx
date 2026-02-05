"use client";

import { useState } from "react";
import PipelineLayout from "@/components/PipelineLayout";

export default function TermsPage() {
  const [agreed, setAgreed] = useState(false);

  function handleAgree() {
    setAgreed(true);
    localStorage.setItem("agreedTerms", "true");
  }

  return (
    <PipelineLayout
      nextHref="/operators"
      nextLabel="Accept & Continue"
      onNext={handleAgree}
      disableNext={!agreed}
    >
      <h2 className="text-xl font-bold text-[var(--accent)] mb-2">
        Step 1: Terms & Conditions
      </h2>
      <p className="text-[var(--text-secondary)] text-sm mb-8">
        Review and accept the OPTIK platform terms before proceeding to the
        Operators Agreement.
      </p>

      <div className="space-y-6 text-sm leading-relaxed text-[var(--text-secondary)]">
        <div>
          <h3 className="text-[var(--text-primary)] font-semibold mb-2">
            1. Platform Overview
          </h3>
          <p>
            OPTIK is a decentralized e-commerce ecosystem that provides
            merchants with a cryptographically verified, on-chain store
            identity. By onboarding, you gain access to the OPTIK merchant
            network, multi-chain commerce capabilities, and AI-agent-managed
            infrastructure.
          </p>
        </div>

        <div>
          <h3 className="text-[var(--text-primary)] font-semibold mb-2">
            2a. Where the Fee Comes From
          </h3>
          <p className="mb-3">
            The protocol fee is deducted from your <strong>store's total gross revenue</strong> — meaning 
            <strong> all income from customer transactions</strong> processed through the OPTIK Revenue Router, 
            regardless of payment method (credit card, crypto, bank transfer, etc.).
          </p>
          <div className="bg-[var(--bg-page)] border border-[var(--border)] rounded-lg p-4">
            <div className="space-y-4 text-sm">
              <div>
                <div className="font-semibold text-[var(--text-primary)] mb-2">Example (Tier 2 - 5% fee):</div>
                <div className="space-y-2 text-[var(--text-secondary)]">
                  <div>📊 Customer pays: <span className="text-[var(--text-primary)] font-semibold">$100</span></div>
                  <div>💰 OPTIK fee (5%): <span className="text-red-400 font-semibold">-$5</span></div>
                  <div>✅ You receive: <span className="text-green-400 font-semibold">$95</span></div>
                </div>
              </div>
              
              <hr className="border-[var(--border)]" />

              <div>
                <div className="font-semibold text-[var(--text-primary)] mb-2">💰 OPTIK vs Shopify — Full Cost Breakdown:</div>
                <div className="space-y-3 text-sm">

                  {/* Scenario 1: Small store */}
                  <div className="border border-[var(--border)] rounded p-3 bg-[var(--bg-page)]">
                    <div className="font-semibold text-[var(--text-primary)] mb-2">Scenario 1: Startup Store — $3,000/month revenue (~60 orders)</div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="bg-red-950 bg-opacity-20 border border-red-700 rounded p-3">
                        <div className="font-semibold text-red-400 mb-2">Shopify Basic ($39/mo)</div>
                        <div className="space-y-1 text-[var(--text-secondary)]">
                          <div>Monthly subscription: -$39.00</div>
                          <div>Processing (2.9% + 30¢ x 60): -$105.00</div>
                          <div>Third-party gateway fee (2%): -$60.00</div>
                          <div>Essential apps (reviews, email, SEO): ~-$49.00</div>
                          <div className="text-red-400 font-semibold pt-2">Total fees: -$253.00 (8.4%)</div>
                          <div className="text-red-400 font-semibold">You keep: $2,747</div>
                        </div>
                      </div>
                      <div className="bg-green-950 bg-opacity-20 border border-green-700 rounded p-3">
                        <div className="font-semibold text-green-400 mb-2">OPTIK Tier 1 (3%)</div>
                        <div className="space-y-1 text-[var(--text-secondary)]">
                          <div>No monthly subscription: $0</div>
                          <div>No per-transaction fixed fee: $0</div>
                          <div>No third-party gateway fee: $0</div>
                          <div>Single flat fee (3%): -$90.00</div>
                          <div className="text-green-400 font-semibold pt-2">Total fees: -$90.00 (3.0%)</div>
                          <div className="text-green-400 font-semibold">You keep: $2,910</div>
                        </div>
                      </div>
                    </div>
                    <div className="text-center mt-2 text-green-400 font-semibold">You save $163/month with OPTIK — 64% less in fees</div>
                  </div>

                  {/* Scenario 2: Growing store */}
                  <div className="border border-[var(--border)] rounded p-3 bg-[var(--bg-page)]">
                    <div className="font-semibold text-[var(--text-primary)] mb-2">Scenario 2: Growing Store — $10,000/month revenue (~200 orders)</div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="bg-red-950 bg-opacity-20 border border-red-700 rounded p-3">
                        <div className="font-semibold text-red-400 mb-2">Shopify ($105/mo)</div>
                        <div className="space-y-1 text-[var(--text-secondary)]">
                          <div>Monthly subscription: -$105.00</div>
                          <div>Processing (2.7% + 30¢ x 200): -$330.00</div>
                          <div>Third-party gateway fee (1%): -$100.00</div>
                          <div>Apps (reviews, email, upsell, analytics): ~-$120.00</div>
                          <div className="text-red-400 font-semibold pt-2">Total fees: -$655.00 (6.6%)</div>
                          <div className="text-red-400 font-semibold">You keep: $9,345</div>
                        </div>
                      </div>
                      <div className="bg-green-950 bg-opacity-20 border border-green-700 rounded p-3">
                        <div className="font-semibold text-green-400 mb-2">OPTIK Tier 2 (5%)</div>
                        <div className="space-y-1 text-[var(--text-secondary)]">
                          <div>No monthly subscription: $0</div>
                          <div>No per-transaction fixed fee: $0</div>
                          <div>No third-party gateway fee: $0</div>
                          <div>OPTIK AI included (analytics, insights): $0</div>
                          <div>Single flat fee (5%): -$500.00</div>
                          <div className="text-green-400 font-semibold pt-2">Total fees: -$500.00 (5.0%)</div>
                          <div className="text-green-400 font-semibold">You keep: $9,500</div>
                        </div>
                      </div>
                    </div>
                    <div className="text-center mt-2 text-green-400 font-semibold">You save $155/month with OPTIK — 24% less in fees + OPTIK AI included free</div>
                  </div>

                  {/* Scenario 3: Established store */}
                  <div className="border border-[var(--border)] rounded p-3 bg-[var(--bg-page)]">
                    <div className="font-semibold text-[var(--text-primary)] mb-2">Scenario 3: Established Store — $50,000/month revenue (~500 orders)</div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="bg-red-950 bg-opacity-20 border border-red-700 rounded p-3">
                        <div className="font-semibold text-red-400 mb-2">Shopify Advanced ($399/mo)</div>
                        <div className="space-y-1 text-[var(--text-secondary)]">
                          <div>Monthly subscription: -$399.00</div>
                          <div>Processing (2.5% + 30¢ x 500): -$1,400.00</div>
                          <div>Third-party gateway fee (0.5%): -$250.00</div>
                          <div>Premium apps & integrations: ~-$250.00</div>
                          <div>Shopify Plus pressure at this scale: inevitable</div>
                          <div className="text-red-400 font-semibold pt-2">Total fees: -$2,299.00 (4.6%)</div>
                          <div className="text-red-400 font-semibold">You keep: $47,701</div>
                        </div>
                      </div>
                      <div className="bg-green-950 bg-opacity-20 border border-green-700 rounded p-3">
                        <div className="font-semibold text-green-400 mb-2">OPTIK Tier 1 (3%)</div>
                        <div className="space-y-1 text-[var(--text-secondary)]">
                          <div>No monthly subscription: $0</div>
                          <div>No per-transaction fixed fee: $0</div>
                          <div>No third-party gateway fee: $0</div>
                          <div>No app marketplace costs: $0</div>
                          <div>Single flat fee (3%): -$1,500.00</div>
                          <div className="text-green-400 font-semibold pt-2">Total fees: -$1,500.00 (3.0%)</div>
                          <div className="text-green-400 font-semibold">You keep: $48,500</div>
                        </div>
                      </div>
                    </div>
                    <div className="text-center mt-2 text-green-400 font-semibold">You save $799/month with OPTIK — $9,588/year back in your pocket</div>
                  </div>

                  {/* Annual summary */}
                  <div className="border border-[var(--accent)] rounded p-4 bg-[var(--bg-page)]">
                    <div className="font-semibold text-[var(--accent)] mb-2">Why OPTIK wins at every scale:</div>
                    <div className="text-sm text-[var(--text-secondary)] space-y-2">
                      <div>✓ <strong>No monthly subscription</strong> — Shopify charges $39-$2,300/month before you sell anything</div>
                      <div>✓ <strong>No per-transaction fixed fee</strong> — Shopify's 30¢/order costs $150/month at 500 orders</div>
                      <div>✓ <strong>No third-party gateway fees</strong> — Shopify charges 0.5-2% extra if you don't use Shopify Payments</div>
                      <div>✓ <strong>No paid apps</strong> — Shopify merchants spend $50-300+/month on essential apps that OPTIK includes</div>
                      <div>✓ <strong>Instant settlement</strong> — Your revenue in &lt;2 seconds, not held for 14+ days</div>
                      <div>✓ <strong>You own your store</strong> — Soulbound NFT means no deplatforming risk, ever</div>
                    </div>
                  </div>

                  {/* OPTIK AI replaces Shopify apps */}
                  <div className="border border-[var(--border)] rounded p-4 bg-[var(--bg-page)]">
                    <div className="font-semibold text-[var(--text-primary)] mb-3">How OPTIK AI Replaces Paid Shopify Apps:</div>
                    <div className="text-xs text-[var(--text-secondary)] mb-3">
                      The average Shopify merchant pays $120-300/month in third-party app subscriptions.
                      OPTIK builds these capabilities directly into the platform as autonomous OPTIK AI,
                      included free with your subscription tier.
                    </div>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-start gap-3 border-b border-[var(--border)] pb-3">
                        <span className="text-[var(--accent)] font-mono text-xs shrink-0 mt-0.5">TIER 1+</span>
                        <div>
                          <div className="text-[var(--text-primary)] font-medium">Customer Intelligence AI</div>
                          <div className="text-xs text-[var(--text-secondary)]">
                            Replaces: <span className="text-red-400 line-through">Judge.me, Loox, Yotpo, Stamped.io ($15-50/mo)</span>
                          </div>
                          <div className="text-xs text-[var(--text-secondary)] mt-1">
                            Autonomous customer behavior analysis, sentiment tracking, and feedback collection — no manual review app setup.
                          </div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 border-b border-[var(--border)] pb-3">
                        <span className="text-[var(--accent)] font-mono text-xs shrink-0 mt-0.5">TIER 2+</span>
                        <div>
                          <div className="text-[var(--text-primary)] font-medium">Engineering & Enhancement AI</div>
                          <div className="text-xs text-[var(--text-secondary)]">
                            Replaces: <span className="text-red-400 line-through">Lucky Orange, Lifetimely, Triple Whale ($15-50/mo)</span>
                          </div>
                          <div className="text-xs text-[var(--text-secondary)] mt-1">
                            Advanced store analytics, conversion optimization, and AI-powered performance recommendations.
                          </div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 border-b border-[var(--border)] pb-3">
                        <span className="text-[var(--accent)] font-mono text-xs shrink-0 mt-0.5">TIER 3+</span>
                        <div>
                          <div className="text-[var(--text-primary)] font-medium">Marketing & Growth AI</div>
                          <div className="text-xs text-[var(--text-secondary)]">
                            Replaces: <span className="text-red-400 line-through">Klaviyo, Omnisend, Privy, SMSBump ($20-100/mo)</span>
                          </div>
                          <div className="text-xs text-[var(--text-secondary)] mt-1">
                            AI-driven viral marketing, automated campaign strategies, and growth optimization — replaces your entire email/SMS stack.
                          </div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 border-b border-[var(--border)] pb-3">
                        <span className="text-[var(--accent)] font-mono text-xs shrink-0 mt-0.5">TIER 4+</span>
                        <div>
                          <div className="text-[var(--text-primary)] font-medium">Compliance & Audit AI</div>
                          <div className="text-xs text-[var(--text-secondary)]">
                            Replaces: <span className="text-red-400 line-through">Consentmo, TrustedSite, Enzuzo ($10-30/mo)</span>
                          </div>
                          <div className="text-xs text-[var(--text-secondary)] mt-1">
                            Automated regulatory compliance, audit trails, and governance — built into the protocol, not bolted on.
                          </div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 border-b border-[var(--border)] pb-3">
                        <span className="text-[var(--accent)] font-mono text-xs shrink-0 mt-0.5">TIER 5+                         
                        </span>
                        <div>
                          <div className="text-[var(--text-primary)] font-medium">Commerce Operations AI</div>
                          <div className="text-xs text-[var(--text-secondary)]">
                            Replaces: <span className="text-red-400 line-through">Bold Upsell, ReConvert, Vitals, PageFly ($15-50/mo)</span>
                          </div>
                          <div className="text-xs text-[var(--text-secondary)] mt-1">
                            Full commerce lifecycle management, upsell/cross-sell intelligence, and operational automation.
                          </div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="text-[var(--accent)] font-mono text-xs shrink-0 mt-0.5">TIER 6+</span>
                        <div>
                          <div className="text-[var(--text-primary)] font-medium">Wallet & Payments AI</div>
                          <div className="text-xs text-[var(--text-secondary)]">
                            Replaces: <span className="text-red-400 line-through">Third-party gateways, Coinbase Commerce (0.5-2%/txn)</span>
                          </div>
                          <div className="text-xs text-[var(--text-secondary)] mt-1">
                            Native multi-chain payment processing with instant settlement — no gateway fees, no middlemen, no holds.
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[var(--accent)] text-center">
                      <div className="text-xs text-[var(--text-primary)] font-semibold">
                        Total Shopify app cost replaced: $90-330+/month
                      </div>
                      <div className="text-xs text-[var(--text-secondary)] mt-1">
                        On OPTIK, every agent is included in your tier fee — your platform fee is the only fee.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <hr className="border-[var(--border)]" />
              
              <div>
                <div className="font-semibold text-[var(--text-primary)] mb-2">Important Notes:</div>
                <ul className="space-y-2 text-[var(--text-secondary)]">
                  <li>✓ Fee applies to <strong>your store's gross revenue</strong> only</li>
                  <li>✓ Fee is deducted automatically by the Revenue Router smart contract</li>
                  <li>✓ Fee <strong>does NOT apply to</strong> the NFT itself or its backing tokens</li>
                  <li>✓ Fee funds ecosystem infrastructure, not token/NFT operations</li>
                  <li>✓ Remaining funds go directly to your wallet (97-85% depending on tier)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-[var(--text-primary)] font-semibold mb-2">
            2b. Protocol Fee Structure (Tier-Based)
          </h3>
          <p className="mb-4">
            Protocol fees are applied to all transactions processed through the OPTIK Revenue Router. 
            Fees are hardcoded into the smart contract and are immutable — they cannot be changed, 
            bypassed, or waived by any party, including OPTIK itself. The remaining revenue is routed 
            directly to your wallet.
          </p>
          <div className="bg-[var(--bg-page)] border border-[var(--border)] rounded-lg p-4 space-y-3">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="font-semibold">Tier 1 (Basic)</span>
                <span className="text-[var(--accent)] font-bold">3%</span>
              </div>
              <div className="text-xs text-[var(--text-secondary)] mb-2">Entry-level merchants, startup stores, and new businesses.</div>
              <div className="text-xs text-[var(--text-secondary)] space-y-1">
                <div>✓ Store Identity NFT</div>
                <div>✓ Basic API access</div>
                <div>✓ Community support</div>
              </div>
            </div>
            
            <hr className="border-[var(--border)]" />
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="font-semibold">Tier 2 (Professional)</span>
                <span className="text-[var(--accent)] font-bold">5%</span>
              </div>
              <div className="text-xs text-[var(--text-secondary)] mb-2">Growing merchants with established customer base and recurring revenue.</div>
              <div className="text-xs text-[var(--text-secondary)] space-y-1">
                <div>✓ Everything in Tier 1</div>
                <div>✓ Advanced analytics</div>
                <div>✓ Priority email support</div>
                <div>✓ Custom branding</div>
              </div>
            </div>
            
            <hr className="border-[var(--border)]" />
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="font-semibold">Tier 3 (Enterprise)</span>
                <span className="text-[var(--accent)] font-bold">7%</span>
              </div>
              <div className="text-xs text-[var(--text-secondary)] mb-2">Mid-sized businesses with significant revenue and operational complexity.</div>
              <div className="text-xs text-[var(--text-secondary)] space-y-1">
                <div>✓ Everything in Tier 2</div>
                <div>✓ Multi-store management</div>
                <div>✓ Advanced fraud detection</div>
                <div>✓ Dedicated Slack channel</div>
              </div>
            </div>
            
            <hr className="border-[var(--border)]" />
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="font-semibold">Tier 4 (Premium)</span>
                <span className="text-[var(--accent)] font-bold">9%</span>
              </div>
              <div className="text-xs text-[var(--text-secondary)] mb-2">Large-scale merchants requiring advanced features and priority support.</div>
              <div className="text-xs text-[var(--text-secondary)] space-y-1">
                <div>✓ Everything in Tier 3</div>
                <div>✓ White-label solutions</div>
                <div>✓ Custom integrations</div>
                <div>✓ 24/7 phone support</div>
                <div>✓ Monthly strategy calls</div>
              </div>
            </div>
            
            <hr className="border-[var(--border)]" />
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="font-semibold">Tier 5 (Elite)</span>
                <span className="text-[var(--accent)] font-bold">11%</span>
              </div>
              <div className="text-xs text-[var(--text-secondary)] mb-2">Top-tier merchants with complex integrations and dedicated account management.</div>
              <div className="text-xs text-[var(--text-secondary)] space-y-1">
                <div>✓ Everything in Tier 4</div>
                <div>✓ Compliance & audit features</div>
                <div>✓ Custom verification rules</div>
                <div>✓ Dedicated account manager</div>
                <div>✓ Priority development queue</div>
              </div>
            </div>
            
            <hr className="border-[var(--border)]" />
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="font-semibold">Tier 6 (Institutional)</span>
                <span className="text-[var(--accent)] font-bold">15%</span>
              </div>
              <div className="text-xs text-[var(--text-secondary)] mb-2">Institutional partners, enterprise networks, and white-label implementations.</div>
              <div className="text-xs text-[var(--text-secondary)] space-y-1">
                <div>✓ Everything in Tier 5</div>
                <div>✓ Multi-network deployment</div>
                <div>✓ Custom SLA agreements</div>
                <div>✓ Executive access</div>
                <div>✓ Institutional partnerships program</div>
                <div>✓ Revenue share opportunities</div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-[var(--text-primary)] font-semibold mb-2">
            3. Store Identity NFT
          </h3>
          <p>
            Upon successful onboarding, a soulbound (non-transferable) NFT
            will be minted to your wallet, backed by OPTIK tokens that you
            stake during the onboarding process. This NFT is your immutable
            merchant credential within the ecosystem. It cannot be sold,
            transferred, or duplicated. One NFT is issued per merchant.
            Revocation may occur only in cases of verified compliance
            violations.
          </p>
        </div>

        <div>
          <h3 className="text-[var(--text-primary)] font-semibold mb-2">
            4. NFT Backing & Protocol Fee
          </h3>
          <p>
            Merchants are required to back their Store Identity NFT with
            OPTIK tokens at the time of onboarding. There is no flat upfront
            fee. Instead, the protocol charges an immutable tiered fee (3-15%) 
            on gross income based on your subscription tier, automatically routed 
            through the Revenue Router smart contract. This fee funds ecosystem 
            operations, infrastructure, and continuous verification services.
          </p>
        </div>

        <div>
          <h3 className="text-[var(--text-primary)] font-semibold mb-2">
            5. Verification Requirements
          </h3>
          <p>
            All merchants must pass identity verification (KYC), business
            verification (KYB), and sanctions screening (OFAC). Verification
            is handled by autonomous OPTIK AI using Persona and Onfido APIs.
            Results are cryptographically proven and recorded on-chain.
          </p>
        </div>

        <div>
          <h3 className="text-[var(--text-primary)] font-semibold mb-2">
            6. Data & Privacy
          </h3>
          <p>
            Your store profile metadata is stored on IPFS and linked on-chain.
            Sensitive verification data is processed by third-party providers
            under their respective privacy policies. OPTIK does not store
            private keys, passwords, or raw identity documents.
          </p>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-[var(--border)]">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="mt-1 w-4 h-4 accent-[var(--accent)]"
          />
          <span className="text-sm text-[var(--text-primary)]">
            I have read and agree to the OPTIK Terms & Conditions, including the
            immutable tiered protocol fee (3-15% based on tier) on gross income and 
            the requirement to back my Store Identity NFT with OPTIK tokens.
          </span>
        </label>
      </div>
    </PipelineLayout>
  );
}
