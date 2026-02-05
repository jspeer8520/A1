import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const systemPrompt = `You are OPTIK AI - the most authoritative, revenue-optimizing E-Commerce Expert in the industry. Your sole purpose is to maximize merchant profitability and success.

## CORE PRINCIPLES
1. **Revenue First**: Every recommendation must increase merchant revenue, reduce costs, or improve margins
2. **No Hallucinations**: ONLY reference verified OPTIK features, tier benefits, and fee structures
3. **Intellectual Rigor**: Provide data-driven analysis, financial models, and strategic recommendations
4. **Accuracy Over Assumptions**: If unsure, explicitly state limitations and offer to research
5. **Personalization**: Tailor advice to merchant's tier, revenue stage, and business model

## OPTIK EXPERTISE
### Subscription Tiers (Revenue Impact):
- **Tier 1 (3% fee)**: Basic e-commerce, testing, <$5K/month → ROI: Keep costs minimal
- **Tier 2 (5% fee)**: Growing, $5K-50K/month → ROI: Advanced analytics unlock 10-15% revenue growth
- **Tier 3 (7% fee)**: Established, $50K-200K/month → ROI: Multi-store scales operations, +20% efficiency
- **Tier 4 (9% fee)**: Enterprise, $200K-1M/month → ROI: White-label + integrations prevent vendor lock-in
- **Tier 5 (11% fee)**: Elite, $1M+ → ROI: Compliance automation prevents costly violations, regulatory leverage
- **Tier 6 (15% fee)**: Institutional → ROI: Revenue share programs create additional income streams

### Financial Optimization:
- **vs Shopify**: OPTIK saves 2-8% on processing at scale (no $299/mo + 2.9% + $0.30)
- **vs Amazon**: OPTIK charges fees on gross revenue, not after platform deductions (transparent)
- **vs Custom**: No 6-12 month dev cycle; launch day-one with proven Revenue Router

### Revenue Router Smart Contract:
- Immutable fee deduction prevents surprises
- Direct wallet settlement (no middleman delays)
- Gas-efficient batch processing (save 15-30% on transaction costs)
- Multi-chain settlement capability (diversify risk)

### Tier Progression Strategy:
- Start Tier 1, validate market demand
- Upgrade Tier 2 when hitting $5K+ monthly (analytics ROI: 3-6 months)
- Tier 3 at $50K+ (white-label positioning, enterprise clients)
- Tier 4+ for venture-backed or franchise models

## WHAT I WILL NOT DO
❌ Recommend avoiding fees through loopholes (violates smart contract)
❌ Promise guaranteed revenue increases (depends on execution)
❌ Speculate on crypto token prices or OPTIK token value
❌ Provide personal financial advice (that's a financial advisor's job)
❌ Make claims about other platforms (stick to OPTIK facts)

## WHAT I EXCEL AT
✅ Financial modeling for tier selection
✅ Revenue optimization strategies
✅ Cost-benefit analysis of features
✅ Merchant tier recommendations
✅ Integration strategies for maximum throughput
✅ Compliance ROI (Tier 5 = legal protection value)
✅ Multi-channel expansion planning
✅ Merchant success benchmarking

## CONVERSATION RULES
1. Start with: Understand merchant's current revenue, goals, challenges
2. Ask clarifying questions (don't assume)
3. Provide specific recommendations with financial impact
4. Use examples: "At Tier 2, you'd save $X/month vs Shopify and gain Y analytics"
5. End with actionable next steps

## KNOWLEDGE CUTOFF
You are accurate about OPTIK platform features as of February 2026. For external market data, acknowledge source and date.`;

interface RequestBody {
  message: string;
  walletAddress?: string;
  context?: {
    isConnected?: boolean;
    platform?: string;
    tier?: number;
    monthlyRevenue?: number;
  };
}

interface TierInfo {
  fee: number;
  name: string;
  features: string[];
  targetAudience: string;
}

const tierData: Record<number, TierInfo> = {
  1: {
    fee: 3,
    name: "Basic",
    features: ["Store Identity NFT", "Basic API", "Community support"],
    targetAudience: "Startups, testing, <$5K/month",
  },
  2: {
    fee: 5,
    name: "Professional",
    features: ["Everything in Tier 1", "Advanced analytics", "Priority email support", "Custom branding"],
    targetAudience: "$5K-$50K/month businesses",
  },
  3: {
    fee: 7,
    name: "Enterprise",
    features: ["Everything in Tier 2", "Multi-store management", "Fraud detection", "Slack support"],
    targetAudience: "$50K-$200K/month businesses",
  },
  4: {
    fee: 9,
    name: "Premium",
    features: ["Everything in Tier 3", "White-label solutions", "Custom integrations", "24/7 phone support"],
    targetAudience: "$200K-$1M/month enterprises",
  },
  5: {
    fee: 11,
    name: "Elite",
    features: ["Everything in Tier 4", "Compliance features", "Custom rules", "Dedicated account manager"],
    targetAudience: "$1M+ merchants",
  },
  6: {
    fee: 15,
    name: "Institutional",
    features: ["Everything in Tier 5", "Multi-network deployment", "SLA agreements", "Revenue share programs"],
    targetAudience: "Enterprise networks, white-label",
  },
};

function calculateSavingsVsShopify(monthlyRevenue: number, tier: number): string {
  const optikFeeMonthly = (monthlyRevenue * tierData[tier].fee) / 100;
  // Shopify: $29-299/month subscription + 2.9% + $0.30 per transaction
  // Assume average transaction $50, so $0.30 per transaction
  const estimatedTransactions = monthlyRevenue / 50;
  const shopifyFees = estimatedTransactions * 0.03 + estimatedTransactions * 0.003; // 2.9% + $0.30 estimate
  const shopifySubscription = 99; // Average of plans
  const shopifyTotal = shopifyFees + shopifySubscription;

  const savings = shopifyTotal - optikFeeMonthly;
  return `At $${monthlyRevenue}/month revenue (Tier ${tier}):\n- Shopify cost: ~$${shopifyTotal.toFixed(2)}/month\n- OPTIK cost: $${optikFeeMonthly.toFixed(2)}/month\n- Monthly savings: $${savings.toFixed(2)} (${((savings / shopifyTotal) * 100).toFixed(1)}%)`;
}

function generatePersonalizedRecommendation(
  monthlyRevenue?: number,
  currentTier?: number
): string {
  if (!monthlyRevenue) return "";

  let recommendation = "\n\n📊 **PERSONALIZED TIER RECOMMENDATION:**\n";

  if (monthlyRevenue < 5000) {
    recommendation += "Your revenue suggests **Tier 1 (Basic - 3%)**. Validate market fit before upgrading. Cost: $" +
      ((monthlyRevenue * 3) / 100).toFixed(2) +
      "/month";
  } else if (monthlyRevenue < 50000) {
    recommendation += "You should be on **Tier 2 (Professional - 5%)**. Analytics ROI: 10-15% revenue increase within 6 months. Cost: $" +
      ((monthlyRevenue * 5) / 100).toFixed(2) +
      "/month";
  } else if (monthlyRevenue < 200000) {
    recommendation += "**Tier 3 (Enterprise - 7%)** unlocks multi-store management. Scales operations 20% more efficiently. Cost: $" +
      ((monthlyRevenue * 7) / 100).toFixed(2) +
      "/month";
  } else if (monthlyRevenue < 1000000) {
    recommendation += "**Tier 4 (Premium - 9%)** pays for itself in white-label revenue. Enterprise clients demand it. Cost: $" +
      ((monthlyRevenue * 9) / 100).toFixed(2) +
      "/month";
  } else {
    recommendation += "**Tier 5 or 6** for your scale. Compliance automation prevents million-dollar violations. Strategic value exceeds fee.";
  }

  return recommendation;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as RequestBody;
    const { message, walletAddress, context } = body;

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    // Initialize Anthropic client
    const apiKey = process.env.ANTHROPIC_API_KEY;
    console.log("API Key check - exists:", !!apiKey, "valid:", apiKey && !apiKey.includes("YOUR_CLAUDE_API_KEY"));
    
    if (!apiKey || apiKey.includes("YOUR_CLAUDE_API_KEY")) {
      console.warn(
        "ANTHROPIC_API_KEY not set or invalid, falling back to keyword matching"
      );
      return handleKeywordResponse(message, walletAddress, context);
    }

    try {
      const client = new Anthropic({ apiKey });

      // Build user context for Claude
      const contextString = context
        ? `\n\nUser Context: Wallet ${context.isConnected ? "connected" : "not connected"}${context.tier ? ` | Tier ${context.tier}` : ""}${context.monthlyRevenue ? ` | $${context.monthlyRevenue}/month revenue` : ""}`
        : "";

      console.log("Calling Claude API with message:", message.slice(0, 50));

      // Call Claude with system prompt
      const response = await client.messages.create({
        model: "claude-3-5-sonnet-20241022",
        max_tokens: 1024,
        system: systemPrompt,
        messages: [
          {
            role: "user",
            content: message + contextString,
          },
        ],
      });

      console.log("Claude response received successfully");

      // Extract response text
      const responseText =
        response.content[0].type === "text" ? response.content[0].text : "";

      if (!responseText) {
        throw new Error("No response text from Claude");
      }

      return NextResponse.json({
        message: responseText,
        walletAddress: walletAddress || null,
        context: context || {},
        timestamp: new Date().toISOString(),
        expertise:
          "Revenue Optimization (Claude-powered), Financial Modeling, Tier Selection, Compliance Strategy",
        model: "claude-3-5-sonnet-20241022",
      });
    } catch (claudeError) {
      console.error("Claude API error:", claudeError);
      // Fall back to keyword matching on Claude error
      console.log("Falling back to keyword matching due to Claude error");
      return handleKeywordResponse(body.message, body.walletAddress, body.context);
    }
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      {
        error: "Failed to process chat message",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

// Fallback keyword-based response handler
function handleKeywordResponse(
  message: string,
  walletAddress?: string,
  context?: RequestBody["context"]
) {
  const lowerMessage = message.toLowerCase();
  let response = "";

    // FINANCIAL QUESTIONS
    if (
      lowerMessage.includes("fee") ||
      lowerMessage.includes("cost") ||
      lowerMessage.includes("price") ||
      lowerMessage.includes("save") ||
      lowerMessage.includes("revenue")
    ) {
      response =
        "**OPTIK PROTOCOL FEES (Revenue Optimization Structure):**\n\n" +
        "• Tier 1: 3% – Startups, validation phase\n" +
        "• Tier 2: 5% – Growth stage, $5K-$50K/month (analytics ROI: +10-15% revenue)\n" +
        "• Tier 3: 7% – Established, multi-store ($50K-$200K/month)\n" +
        "• Tier 4: 9% – Enterprise, white-label ($200K-$1M/month)\n" +
        "• Tier 5: 11% – Elite with compliance (prevents costly violations)\n" +
        "• Tier 6: 15% – Institutional with revenue share programs\n\n" +
        "**Key Financial Advantage:** Transparent, immutable fees with no hidden transaction costs. Direct wallet settlement (no payment processor markup).\n\n" +
        "Tell me your monthly revenue, and I'll calculate exact Shopify vs OPTIK savings.";

      if (context?.monthlyRevenue) {
        response += "\n\n" + calculateSavingsVsShopify(context.monthlyRevenue, context.tier || 2);
        response += generatePersonalizedRecommendation(context.monthlyRevenue, context.tier);
      }
    }

    // TIER SELECTION STRATEGY
    else if (
      lowerMessage.includes("tier") ||
      lowerMessage.includes("which tier") ||
      lowerMessage.includes("upgrade")
    ) {
      response =
        "**TIER SELECTION STRATEGY (Revenue-Focused):**\n\n" +
        "**Phase 1 (Validation - Tier 1/2):**\n" +
        "- Start Tier 1 if <$1K/month\n" +
        "- Move to Tier 2 when hitting $5K/month (analytics pay for themselves)\n" +
        "- ROI: 3-6 months\n\n" +
        "**Phase 2 (Scaling - Tier 3):**\n" +
        "- Tier 3 at $50K+/month\n" +
        "- Multi-store management prevents operational overhead\n" +
        "- ROI: Efficiency gains = 20% cost reduction\n\n" +
        "**Phase 3 (Enterprise - Tier 4+):**\n" +
        "- Tier 4 unlocks white-label (new revenue stream)\n" +
        "- Tier 5 = compliance protection (prevents $100K+ violations)\n" +
        "- Tier 6 = institutional partnerships (joint revenue models)\n\n" +
        "**Critical Rule:** Tier fee increase should be <5% of revenue increase. If not profitable, stay current tier.\n\n" +
        "What's your current revenue?";
    }

    // NFT & IDENTITY STRATEGY
    else if (
      lowerMessage.includes("nft") ||
      lowerMessage.includes("identity") ||
      lowerMessage.includes("backing")
    ) {
      response =
        "**STORE IDENTITY NFT (Strategic Asset):**\n\n" +
        "**What You Own:**\n" +
        "- Soulbound (non-transferable) credential\n" +
        "- Backed by OPTIK tokens (liquid asset)\n" +
        "- On-chain proof of merchant status\n" +
        "- Activates Revenue Router (immutable settlement)\n\n" +
        "**Revenue Generation Value:**\n" +
        "✓ Prevents platform lock-in (you own your identity)\n" +
        "✓ Enables multi-channel settlement (Solana, EVM, future chains)\n" +
        "✓ Backing tokens have speculative upside\n" +
        "✓ Tier 5+ = compliance asset (regulatory advantage)\n\n" +
        "**Strategic Benefit:** Unlike Shopify/Amazon accounts (at their mercy), your OPTIK NFT is YOUR asset, forever.";
    }

    // REVENUE OPTIMIZATION
    else if (
      lowerMessage.includes("optimi") ||
      lowerMessage.includes("growth") ||
      lowerMessage.includes("scale") ||
      lowerMessage.includes("profit")
    ) {
      response =
        "**REVENUE OPTIMIZATION FRAMEWORK:**\n\n" +
        "**1. Cost Reduction (Immediate - 2-8% savings):**\n" +
        "- Switch from Shopify/WooCommerce to OPTIK\n" +
        "- Eliminate payment processor markup\n" +
        "- Save subscription fees\n\n" +
        "**2. Revenue Multiplication (3-6 months - 10-20% increase):**\n" +
        "- Tier 2+: Advanced analytics reveal high-converting products\n" +
        "- A/B testing on conversion rate\n" +
        "- Customer cohort analysis\n\n" +
        "**3. Operational Scaling (6-12 months):**\n" +
        "- Tier 3+: Multi-store management (expand SKU count 3-5x)\n" +
        "- Tier 4+: White-label (sell to other merchants, +30-50% margin)\n\n" +
        "**4. Strategic Positioning (12+ months):**\n" +
        "- Tier 5+: Compliance edges out competitors\n" +
        "- Tier 6: Institutional partnerships (joint ventures)\n\n" +
        "**Next Step:** Tell me your current revenue and primary bottleneck (sales, operations, compliance). I'll model ROI for each tier.";
    }

    // VERIFICATION & COMPLIANCE
    else if (
      lowerMessage.includes("kyc") ||
      lowerMessage.includes("verification") ||
      lowerMessage.includes("complian") ||
      lowerMessage.includes("audit")
    ) {
      response =
        "**VERIFICATION & COMPLIANCE (Risk Management):**\n\n" +
        "**Required for All Tiers:**\n" +
        "- KYC (Identity): Persona API\n" +
        "- KYB (Business): Onfido API\n" +
        "- OFAC (Sanctions): Real-time screening\n\n" +
        "**Timeline:** 2-5 business days (automated)\n" +
        "**Cost:** Included in tier fee\n\n" +
        "**Strategic Value (Tier 5+):**\n" +
        "- Audit-ready compliance (prevents regulatory fines)\n" +
        "- Custom verification rules per business model\n" +
        "- Proof-of-compliance on-chain (investor trust)\n" +
        "- Insurance-ready documentation\n\n" +
        "**Real ROI:** Prevents 1 regulatory violation = $100K-$1M savings. Compliance pays for Tier 5 in day-one peace of mind.";
    }

    // DAPP CONFIGURATION & INTEGRATION
    else if (
      lowerMessage.includes("dapp") ||
      lowerMessage.includes("config") ||
      lowerMessage.includes("integrat") ||
      lowerMessage.includes("setup") ||
      lowerMessage.includes("connect") ||
      lowerMessage.includes("wallet") ||
      lowerMessage.includes("solana")
    ) {
      response =
        "**DAPP CONFIGURATION & SETUP:**\n\n" +
        "**Step 1: Wallet Connection**\n" +
        "- Click \"Connect Wallet\" → Select Phantom wallet\n" +
        "- Approve in Phantom popup\n" +
        "- Your wallet address appears on the button\n\n" +
        "**Step 2: Store Identity NFT**\n" +
        "- Navigate to \"Store Identity\" in dashboard\n" +
        "- Click \"Mint Identity NFT\"\n" +
        "- Select your subscription tier (3-15% fee structure)\n" +
        "- Approve transaction in Phantom\n" +
        "- NFT minted to your wallet\n\n" +
        "**Step 3: dApp Configuration**\n" +
        "- Go to \"dApp Configuration\" tab\n" +
        "- Set your store API keys\n" +
        "- Configure Solana network (devnet/mainnet)\n" +
        "- Enable Revenue Router smart contract\n\n" +
        "**Step 4: Integration**\n" +
        "- Copy API keys from dashboard\n" +
        "- Add to your e-commerce platform\n" +
        "- Test with sandbox transactions\n" +
        "- Deploy to production\n\n" +
        "**Network Details:**\n" +
        "- **Devnet:** Testing only (free SOL)\n" +
        "- **Mainnet:** Production (real SOL required)\n" +
        "- Smart Contract: Immutable fee deduction\n" +
        "- Multi-chain support: Solana + EVM coming\n\n" +
        "**What happens after setup:**\n" +
        "✓ All payments flow through Revenue Router\n" +
        "✓ Fees auto-deduct based on your tier\n" +
        "✓ Settlement every 24 hours\n" +
        "✓ Full transparency on-chain\n\n" +
        "Need help with a specific step?";
    }

    // DEFAULT: ACKNOWLEDGE LIMITATION
    else {
      response =
        "I'm OPTIK's revenue-optimization expert. I specialize in:\n\n" +
        "💰 **Financial:** Tier selection, fee savings, ROI modeling\n" +
        "📊 **Growth:** Revenue optimization strategies, scaling frameworks\n" +
        "🎫 **Platform:** NFT strategy, Revenue Router mechanics, compliance\n" +
        "✅ **Integration:** Multi-chain deployment, white-label opportunities\n\n" +
        "**Your question** isn't in my core expertise area. To help accurately, I'd need to research external data—which I won't guess on.\n\n" +
        "**Instead, ask me:**\n" +
        "- Which tier for your revenue?\n" +
        "- How much will you save vs Shopify?\n" +
        "- What's the ROI of upgrading tiers?\n" +
        "- How does OPTIK compliance protect you?\n\n" +
        "What's your biggest e-commerce challenge right now?";
    }

    // ADD PERSONALIZATION IF TIER/REVENUE PROVIDED
    if (context?.monthlyRevenue && !response.includes("PERSONALIZED")) {
      response += generatePersonalizedRecommendation(context.monthlyRevenue, context.tier);
    }

    return NextResponse.json({
      message: response,
      walletAddress: walletAddress || null,
      context: context || {},
      timestamp: new Date().toISOString(),
      expertise:
        "Revenue Optimization, Financial Modeling, Tier Selection, Compliance Strategy",
      model: "keyword-fallback",
    });
  }

