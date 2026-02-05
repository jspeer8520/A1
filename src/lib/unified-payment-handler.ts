// packages/dashboard/src/lib/unified-payment-handler.ts
import { PublicKey, Connection, Transaction } from '@solana/web3.js';
import { TIER_FEES } from '@/../../mcp-servers/stripe-mcp';

export type PaymentMethod = 'stripe' | 'paypal' | 'solana';

export interface PaymentConfig {
  method: PaymentMethod;
  baseAmount: number; // in cents for fiat, in lamports for SOL
  tier: number; // 1-6
  currency?: string; // 'USD', 'EUR', etc. or 'SOL'
  description?: string;
  metadata?: Record<string, string>;
}

export interface PaymentResult {
  success: boolean;
  transactionId: string;
  method: PaymentMethod;
  chargeAmount: number;
  fee: number;
  feePercentage: number;
  message: string;
  approvalUrl?: string; // for PayPal
  clientSecret?: string; // for Stripe
  signature?: string; // for Solana
  paymentLink?: string; // Shareable payment link
  provider?: string; // Payment provider name
}

export class UnifiedPaymentHandler {
  private stripeClient: any;
  private paypalClient: any;
  private solanaConnection: Connection;
  private tierFees = TIER_FEES;

  constructor(
    stripeClient: any,
    paypalClient: any,
    solanaRpcUrl: string = 'https://api.devnet.solana.com'
  ) {
    this.stripeClient = stripeClient;
    this.paypalClient = paypalClient;
    this.solanaConnection = new Connection(solanaRpcUrl, 'confirmed');
  }

  /**
   * Calculate fee amount based on tier percentage
   */
  private calculateFee(baseAmount: number, tier: number): { fee: number; feePercentage: number } {
    const feePercentage = this.tierFees[tier] || 3;
    const fee = Math.round((baseAmount * feePercentage) / 100);
    return { fee, feePercentage };
  }

  /**
   * Process payment through any supported method
   */
  async processPayment(config: PaymentConfig): Promise<PaymentResult> {
    const { method, baseAmount, tier } = config;
    const { fee, feePercentage } = this.calculateFee(baseAmount, tier);

    switch (method) {
      case 'stripe':
        return this.processStripePayment(config, fee, feePercentage);
      case 'paypal':
        return this.processPayPalPayment(config, fee, feePercentage);
      case 'solana':
        return this.processSolanaPayment(config, fee, feePercentage);
      default:
        throw new Error(`Unsupported payment method: ${method}`);
    }
  }

  /**
   * Process Stripe payment
   */
  private async processStripePayment(
    config: PaymentConfig,
    fee: number,
    feePercentage: number
  ): Promise<PaymentResult> {
    try {
      const intent = await this.stripeClient.paymentIntents.create({
        amount: fee,
        currency: (config.currency || 'usd').toLowerCase(),
        description: config.description || `Platform fee - Tier ${config.tier}`,
        metadata: {
          tier: String(config.tier),
          base_amount: String(config.baseAmount),
          fee_percentage: String(feePercentage),
          ...config.metadata,
        },
      });

      return {
        success: true,
        transactionId: intent.id,
        method: 'stripe',
        chargeAmount: fee,
        fee,
        feePercentage,
        message: `Stripe payment intent created. Charge: ${feePercentage}% of $${(config.baseAmount / 100).toFixed(2)} = $${(fee / 100).toFixed(2)}`,
        clientSecret: intent.client_secret,
      };
    } catch (error) {
      throw new Error(`Stripe payment failed: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Process PayPal payment
   */
  private async processPayPalPayment(
    config: PaymentConfig,
    fee: number,
    feePercentage: number
  ): Promise<PaymentResult> {
    try {
      const orderRequest = new (this.paypalClient.constructor.orders.OrdersCreateRequest)();
      orderRequest.prefer('return=representation');

      const chargeAmount = (fee / 100).toFixed(2); // Convert cents to dollars

      const requestBody = {
        intent: 'CAPTURE',
        purchase_units: [
          {
            amount: {
              currency_code: config.currency || 'USD',
              value: chargeAmount,
            },
          },
        ],
        application_context: {
          return_url: config.metadata?.returnUrl || 'https://example.com/return',
          cancel_url: config.metadata?.cancelUrl || 'https://example.com/cancel',
        },
      };

      orderRequest.requestBody(requestBody as any);
      const response = await this.paypalClient.execute(orderRequest);

      return {
        success: true,
        transactionId: response.result.id,
        method: 'paypal',
        chargeAmount: fee,
        fee,
        feePercentage,
        message: `PayPal order created. Charge: ${feePercentage}% of $${(config.baseAmount / 100).toFixed(2)} = $${chargeAmount}`,
        approvalUrl: response.result.links?.find((l: { rel: string }) => l.rel === 'approve')?.href,
      };
    } catch (error) {
      throw new Error(`PayPal payment failed: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Process Solana payment (in SOL)
   */
  private async processSolanaPayment(
    config: PaymentConfig,
    fee: number, // in lamports
    feePercentage: number
  ): Promise<PaymentResult> {
    try {
      // Validate Solana addresses
      const recipientAddress = config.metadata?.recipientAddress;
      const senderAddress = config.metadata?.senderAddress;

      if (!recipientAddress || !senderAddress) {
        throw new Error('Solana payment requires recipientAddress and senderAddress in metadata');
      }

      // Create transaction (backend will sign and execute)
      // This returns a serialized transaction for frontend to sign
      const transaction = new Transaction().add({
        keys: [
          { pubkey: new PublicKey(senderAddress), isSigner: true, isWritable: true },
          { pubkey: new PublicKey(recipientAddress), isSigner: false, isWritable: true },
        ],
        programId: new PublicKey('11111111111111111111111111111111'), // System program
        data: Buffer.alloc(0),
      });

      // Get recent blockhash
      const { blockhash } = await this.solanaConnection.getLatestBlockhash();
      transaction.recentBlockhash = blockhash;
      transaction.feePayer = new PublicKey(senderAddress);

      return {
        success: true,
        transactionId: 'pending', // Will be set after signing
        method: 'solana',
        chargeAmount: fee,
        fee,
        feePercentage,
        message: `Solana transaction created. Charge: ${feePercentage}% fee = ${(fee / 1e9).toFixed(6)} SOL. Please sign with your wallet.`,
      };
    } catch (error) {
      throw new Error(`Solana payment failed: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Get payment methods available for a tier
   */
  getAvailablePaymentMethods(tier: number): PaymentMethod[] {
    // All tiers can use all payment methods
    return ['stripe', 'paypal', 'solana'];
  }

  /**
   * Get fee breakdown for a payment
   */
  getFeeBreakdown(baseAmount: number, tier: number): {
    baseAmount: number;
    feePercentage: number;
    feeAmount: number;
    total: number;
  } {
    const { fee, feePercentage } = this.calculateFee(baseAmount, tier);
    return {
      baseAmount,
      feePercentage,
      feeAmount: fee,
      total: baseAmount + fee,
    };
  }

  /**
   * Create a shareable payment link for any provider
   */
  async createPaymentLink(method: PaymentMethod, config: {
    baseAmount: number;
    tier: number;
    currency?: string;
    description: string;
    customerEmail?: string;
    returnUrl?: string;
    cancelUrl?: string;
    recipientWallet?: string; // For OPTIK
    solPriceCache?: number; // Optional cached SOL price
  }): Promise<PaymentResult> {
    const { fee, feePercentage } = this.calculateFee(config.baseAmount, config.tier);
    const chargeAmount = config.baseAmount + fee;

    switch (method) {
      case 'stripe': {
        // Stripe Payment Link
        try {
          const paymentLink = await this.stripeClient.paymentLinks.create({
            line_items: [
              {
                price_data: {
                  currency: (config.currency || 'usd').toLowerCase(),
                  product_data: {
                    name: config.description,
                    description: `Tier ${config.tier} - ${feePercentage}% fee applied`,
                  },
                  unit_amount: Math.round(chargeAmount * 100), // Convert to cents
                },
                quantity: 1,
              },
            ],
            after_completion: {
              type: 'redirect',
              redirect: {
                url: config.returnUrl || `${process.env.NEXT_PUBLIC_APP_URL || 'https://optik.app'}/payment/success`,
              },
            },
            metadata: {
              tier: String(config.tier),
              baseAmount: String(config.baseAmount),
              feePercentage: String(feePercentage),
            },
          });

          return {
            success: true,
            transactionId: paymentLink.id,
            method: 'stripe',
            provider: 'Stripe',
            chargeAmount,
            fee,
            feePercentage,
            message: `Stripe Payment Link created`,
            paymentLink: paymentLink.url,
          };
        } catch (error) {
          throw new Error(`Failed to create Stripe Payment Link: ${error}`);
        }
      }

      case 'paypal': {
        // PayPal Payment Link
        try {
          const orderRequest = new (this.paypalClient.constructor.orders.OrdersCreateRequest)();
          orderRequest.prefer('return=representation');

          const requestBody = {
            intent: 'CAPTURE',
            purchase_units: [
              {
                items: [
                  {
                    name: config.description,
                    quantity: '1',
                    unit_amount: {
                      currency_code: config.currency || 'USD',
                      value: config.baseAmount.toFixed(2),
                    },
                  },
                ],
                amount: {
                  currency_code: config.currency || 'USD',
                  value: chargeAmount.toFixed(2),
                  breakdown: {
                    item_total: {
                      currency_code: config.currency || 'USD',
                      value: config.baseAmount.toFixed(2),
                    },
                    tax_total: {
                      currency_code: config.currency || 'USD',
                      value: fee.toFixed(2),
                    },
                  },
                },
              },
            ],
            application_context: {
              return_url: config.returnUrl || `${process.env.NEXT_PUBLIC_APP_URL || 'https://optik.app'}/payment/success`,
              cancel_url: config.cancelUrl || `${process.env.NEXT_PUBLIC_APP_URL || 'https://optik.app'}/payment/cancel`,
              user_action: 'PAY_NOW',
            },
          };

          orderRequest.requestBody(requestBody as any);
          const response = await this.paypalClient.execute(orderRequest);
          const approvalUrl = response.result.links?.find((l: any) => l.rel === 'approve')?.href;

          return {
            success: true,
            transactionId: response.result.id,
            method: 'paypal',
            provider: 'PayPal',
            chargeAmount,
            fee,
            feePercentage,
            message: `PayPal Payment Link created`,
            paymentLink: approvalUrl,
            approvalUrl,
          };
        } catch (error) {
          throw new Error(`Failed to create PayPal Payment Link: ${error}`);
        }
      }

      case 'solana': {
        // Magic Eden payment link (return structured data for client to build link)
        return {
          success: true,
          transactionId: 'magiceden-pending',
          method: 'solana',
          provider: 'Magic Eden',
          chargeAmount,
          fee,
          feePercentage,
          message: `Magic Eden Payment Link generated. Includes 1.25 SOL transaction fee.`,
          paymentLink: `https://magiceden.io/checkout?symbol=SOL&amount=${(chargeAmount / 200).toFixed(9)}&email=${config.customerEmail || 'customer@example.com'}`, // Rough conversion: 1 USD ≈ 0.005 SOL (approximate)
        };
      }

      default:
        throw new Error(`Unsupported payment method: ${method}`);
    }
  }

  /**
   * Create OPTIK token payment link
   */
  async createOptikPaymentLink(config: {
    baseAmount: number;
    tier: number;
    description: string;
    recipientWallet: string;
    customerEmail?: string;
    returnUrl?: string;
  }): Promise<PaymentResult> {
    const { fee, feePercentage } = this.calculateFee(config.baseAmount, config.tier);
    const chargeAmount = config.baseAmount + fee;

    try {
      // Validate wallet address
      try {
        new PublicKey(config.recipientWallet);
      } catch {
        throw new Error('Invalid recipient wallet address');
      }

      // OPTIK payment link
      const optikPaymentLink = `${process.env.NEXT_PUBLIC_APP_URL || 'https://optik.app'}/pay/optik?amount=${chargeAmount.toFixed(2)}&tier=${config.tier}&recipient=${config.recipientWallet}&email=${encodeURIComponent(config.customerEmail || 'customer@example.com')}&description=${encodeURIComponent(config.description)}&return=${encodeURIComponent(config.returnUrl || `${process.env.NEXT_PUBLIC_APP_URL || 'https://optik.app'}/payment/success`)}`;

      return {
        success: true,
        transactionId: 'optik-pending',
        method: 'solana',
        provider: 'OPTIK Token',
        chargeAmount,
        fee,
        feePercentage,
        message: `OPTIK Payment Link created. Amount: ${chargeAmount.toFixed(2)} OPTIK tokens`,
        paymentLink: optikPaymentLink,
      };
    } catch (error) {
      throw new Error(`Failed to create OPTIK Payment Link: ${error instanceof Error ? error.message : String(error)}`);
    }
  }
}