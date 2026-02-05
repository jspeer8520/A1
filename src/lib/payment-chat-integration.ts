import { PaymentMCPManager } from "@/../../mcp-servers/payment-mcp-manager";
import { UnifiedPaymentHandler, PaymentMethod } from "./unified-payment-handler";

/**
 * Integration of MCP payment servers into the chat API
 * Provides payment processing capabilities within Claude conversations
 */

export interface PaymentRequest {
  type: PaymentMethod;
  action: string;
  data: Record<string, unknown>;
}

export class PaymentChatIntegration {
  private mcpManager: PaymentMCPManager;
  private unifiedHandler: UnifiedPaymentHandler;

  constructor(apiKey?: string, stripeClient?: any, paypalClient?: any) {
    this.mcpManager = new PaymentMCPManager(apiKey);
    this.unifiedHandler = new UnifiedPaymentHandler(stripeClient, paypalClient);
  }

  /**
   * Process a payment request from chat
   * Supports: Stripe, PayPal, and Solana
   */
  async handlePaymentRequest(
    userMessage: string,
    paymentContext?: {
      userId?: string;
      storeId?: string;
      selectedProvider?: PaymentMethod;
      tier?: number;
    }
  ): Promise<{
    response: string;
    paymentProcessed: boolean;
    method?: PaymentMethod;
    transactionId?: string;
    availableMethods?: PaymentMethod[];
  }> {
    try {
      const isPaymentRequest =
        userMessage.toLowerCase().includes("payment") ||
        userMessage.toLowerCase().includes("charge") ||
        userMessage.toLowerCase().includes("refund") ||
        userMessage.toLowerCase().includes("order") ||
        userMessage.toLowerCase().includes("stripe") ||
        userMessage.toLowerCase().includes("paypal") ||
        userMessage.toLowerCase().includes("sol") ||
        userMessage.toLowerCase().includes("solana");

      if (!isPaymentRequest) {
        return {
          response: "Not a payment request",
          paymentProcessed: false,
          availableMethods: this.unifiedHandler.getAvailablePaymentMethods(paymentContext?.tier || 1),
        };
      }

      // Determine payment provider
      let provider: PaymentMethod = paymentContext?.selectedProvider || 'stripe';

      if (userMessage.toLowerCase().includes("paypal")) {
        provider = "paypal";
      } else if (userMessage.toLowerCase().includes("sol") || userMessage.toLowerCase().includes("solana")) {
        provider = "solana";
      } else if (userMessage.toLowerCase().includes("stripe")) {
        provider = "stripe";
      }

      // Get system prompt for provider
      const systemPrompt = this.getSystemPrompt(provider);

      // Process with MCP manager
      const response = await this.mcpManager.processMessage(userMessage);

      return {
        response,
        paymentProcessed: true,
        method: provider,
        availableMethods: this.unifiedHandler.getAvailablePaymentMethods(paymentContext?.tier || 1),
      };
    } catch (error) {
      console.error("Payment request error:", error);
      return {
        response: `Error processing payment request: ${error instanceof Error ? error.message : "Unknown error"}`,
        paymentProcessed: false,
        availableMethods: ['stripe', 'paypal', 'solana'],
      };
    }
  }

  /**
   * Get system prompt based on payment method
   */
  private getSystemPrompt(method: PaymentMethod): string {
    const prompts: Record<PaymentMethod, string> = {
      stripe: `You are a Stripe payment assistant. Help with payment intents, payment links, customer management, refunds, and balance checks. Always confirm amounts before processing. Payment links are shareable URLs that customers can use to pay.`,
      paypal: `You are a PayPal payment assistant. Help with order creation, payment links, capturing payments, refunds, and account info. Guide users through approval flows. Payment links are shareable URLs customers can use.`,
      solana: `You are a Solana payment assistant. Help with native SOL transfers, Magic Eden payment links, OPTIK token payments, transaction verification, and wallet management. Explain blockchain fees and confirmation times. Note: Magic Eden has a 1.25 SOL transaction fee.`,
    };
    return prompts[method];
  }

  /**
   * Get all available payment methods for user
   */
  getAvailablePaymentMethods(tier?: number): PaymentMethod[] {
    // All users can use all payment methods regardless of tier
    return ['stripe', 'paypal', 'solana'];
  }

  /**
   * Get fee breakdown for comparison
   */
  getFeeBreakdown(baseAmount: number, tier: number): Record<PaymentMethod, number> {
    return {
      stripe: this.unifiedHandler.getFeeBreakdown(baseAmount, tier).feeAmount,
      paypal: this.unifiedHandler.getFeeBreakdown(baseAmount, tier).feeAmount,
      solana: this.unifiedHandler.getFeeBreakdown(baseAmount, tier).feeAmount,
    };
  }

  /**
   * Create a shareable payment link
   */
  async createPaymentLink(
    method: PaymentMethod,
    config: {
      baseAmount: number;
      tier: number;
      currency?: string;
      description: string;
      customerEmail?: string;
      returnUrl?: string;
      cancelUrl?: string;
      recipientWallet?: string; // For OPTIK
    }
  ) {
    try {
      if (method === 'solana' && config.recipientWallet) {
        // OPTIK payment link
        return await this.unifiedHandler.createOptikPaymentLink({
          baseAmount: config.baseAmount,
          tier: config.tier,
          description: config.description,
          recipientWallet: config.recipientWallet,
          customerEmail: config.customerEmail,
          returnUrl: config.returnUrl,
        });
      } else {
        // Stripe, PayPal, or Magic Eden payment link
        return await this.unifiedHandler.createPaymentLink(method, config);
      }
    } catch (error) {
      return {
        success: false,
        transactionId: 'error',
        method,
        chargeAmount: 0,
        fee: 0,
        feePercentage: 0,
        message: `Failed to create ${method} payment link: ${error instanceof Error ? error.message : String(error)}`,
      };
    }
  }
}

/**
 * Parse payment intent from user message
 * Helps identify structured payment requests
 */
export function parsePaymentIntent(message: string): PaymentRequest | null {
  const lowerMessage = message.toLowerCase();

  // Stripe patterns
  if (lowerMessage.includes("stripe")) {
    if (lowerMessage.includes("link") || lowerMessage.includes("shareable")) {
      return {
        type: "stripe",
        action: "create_payment_link",
        data: {},
      };
    } else if (lowerMessage.includes("payment") || lowerMessage.includes("charge")) {
      return {
        type: "stripe",
        action: "create_payment_intent",
        data: {},
      };
    } else if (lowerMessage.includes("refund")) {
      return {
        type: "stripe",
        action: "refund_payment",
        data: {},
      };
    } else if (lowerMessage.includes("customer")) {
      return {
        type: "stripe",
        action: "create_customer",
        data: {},
      };
    }
  }

  // PayPal patterns
  if (lowerMessage.includes("paypal")) {
    if (lowerMessage.includes("link") || lowerMessage.includes("shareable")) {
      return {
        type: "paypal",
        action: "create_payment_link",
        data: {},
      };
    } else if (lowerMessage.includes("order") || lowerMessage.includes("payment")) {
      return {
        type: "paypal",
        action: "create_order",
        data: {},
      };
    } else if (lowerMessage.includes("refund")) {
      return {
        type: "paypal",
        action: "refund_capture",
        data: {},
      };
    }
  }

  // Solana / OPTIK patterns
  if (lowerMessage.includes("optik")) {
    if (lowerMessage.includes("link") || lowerMessage.includes("payment")) {
      return {
        type: "solana",
        action: "create_optik_payment_link",
        data: {},
      };
    }
  }

  return null;
}

/**
 * Generate payment success message with transaction details
 */
export function generatePaymentSuccessMessage(
  provider: "stripe" | "paypal" | "magic_eden" | "optik",
  transactionData: Record<string, unknown>
): string {
  if (provider === "stripe") {
    if (transactionData.payment_link_url) {
      return `✅ **Stripe Payment Link Created**

**Payment Link ID:** ${transactionData.payment_link_id || "N/A"}
**Shareable URL:** [${transactionData.payment_link_url}](${transactionData.payment_link_url})
**Amount:** $${(Number(transactionData.charge_amount) / 100).toFixed(2)} ${transactionData.currency || "USD"}
**Fee:** ${transactionData.fee_percentage}%
**Status:** ${transactionData.status || "active"}

**How to use:**
1. Share the payment link with customers
2. Customers can pay directly without leaving your site
3. No checkout session needed

**Benefits:**
- Shareable via email, SMS, social media
- Mobile-friendly
- Customers complete payment without form fields`;
    } else {
      return `✅ **Stripe Payment Successful**

**Payment Intent ID:** ${transactionData.payment_intent_id || "N/A"}
**Amount:** $${(Number(transactionData.amount) / 100).toFixed(2)} ${transactionData.currency || "USD"}
**Status:** ${transactionData.status || "completed"}

**Next Steps:**
1. Confirm payment on the frontend
2. Check dashboard for transaction details
3. Customer receives confirmation email

**Need to refund?** Just ask me to process a refund with the charge ID.`;
    }
  } else if (provider === "paypal") {
    if (transactionData.payment_link) {
      return `✅ **PayPal Payment Link Created**

**Order ID:** ${transactionData.order_id || "N/A"}
**Approval Link:** [${transactionData.payment_link}](${transactionData.payment_link})
**Amount:** $${Number(transactionData.charge_amount).toFixed(2)} ${transactionData.currency || "USD"}
**Fee:** ${transactionData.fee_percentage}%
**Status:** ${transactionData.status || "pending"}

**How to use:**
1. Share the approval link with customers
2. Customer clicks to approve payment in PayPal
3. Return to complete payment capture
4. Funds settle to merchant account

**Benefits:**
- Customers use their PayPal account
- Secure and familiar payment method
- Easy to share and resend`;
    } else {
      return `✅ **PayPal Order Created**

**Order ID:** ${transactionData.order_id || "N/A"}
**Status:** ${transactionData.status || "pending"}
**Approval Link:** [Click to approve payment](${transactionData.approval_url || "#"})

**Next Steps:**
1. Share approval link with customer
2. Customer approves payment in PayPal
3. Return to capture the payment
4. Funds settle to merchant account

**Questions?** I can help track order status or process refunds.`;
    }
  } else if (provider === "magic_eden") {
    return `✅ **Magic Eden Payment Link Created**

**Payment Link:** [${transactionData.payment_link}](${transactionData.payment_link})
**Amount:** ${transactionData.total_with_magic_eden_fee_sol} SOL (includes 1.25 SOL fee)
**Base Amount:** ${transactionData.base_amount} USD ≈ ${transactionData.total_sol} SOL
**Fee:** ${transactionData.tier_fee_percentage}% + 1.25 SOL Magic Eden transaction fee
**Status:** Ready to share

**How to use:**
1. Share the Magic Eden link with customers
2. Customers connect their Solana wallet
3. Payment processed on Solana blockchain
4. Funds received in platform wallet

**Note:** Magic Eden charges 1.25 SOL for each transaction`;
  } else if (provider === "optik") {
    return `✅ **OPTIK Payment Link Created**

**Payment Link:** [Open OPTIK Payment](${transactionData.payment_link})
**Amount:** ${transactionData.optik_amount_formatted}
**Equivalent Value:** ${transactionData.sol_equivalent_formatted}
**Fee:** ${transactionData.fee_percentage}%
**Recipient:** \`${String(transactionData.recipient_wallet).substring(0, 8)}...\`

**How to use:**
1. Share the OPTIK payment link with customers
2. Customers connect their Solana wallet
3. Direct token transfer on Solana blockchain
4. No intermediaries, instant settlement

**Benefits:**
- Native Solana token transfer
- Low transaction fees
- Direct to recipient wallet
- Instant confirmation`;
  }

  return "Payment processed successfully!";
}

// Integration example
const handler = new PaymentChatIntegration(
  process.env.ANTHROPIC_API_KEY
);

const userMessage = ""; // Define your user message here
const userTier = 1; // Define user tier (1-3 or your tier system)

const result = await handler.handlePaymentRequest(userMessage, {
   tier: userTier,
   selectedProvider: 'solana' // or 'stripe' or 'paypal'
 });
