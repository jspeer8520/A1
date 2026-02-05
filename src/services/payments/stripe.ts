import Stripe from 'stripe';
import { PaymentRequest, PaymentResponse, MerchantAccount } from './types';
import { FeeCalculator } from './fee-calculator';

export class StripePaymentProcessor {
  private stripe: Stripe;
  private webhookSecret: string;

  constructor(secretKey: string, webhookSecret: string) {
    this.stripe = new Stripe(secretKey, {
      apiVersion: '2024-06-20',
    });
    this.webhookSecret = webhookSecret;
  }

  async createPaymentIntent(request: PaymentRequest, merchantAccount: MerchantAccount): Promise<PaymentResponse> {
    try {
      const feeCalculation = FeeCalculator.calculate(request.amount, request.merchantTier);

      const paymentIntent = await this.stripe.paymentIntents.create({
        amount: Math.round(request.amount * 100), // Convert to cents
        currency: 'usd',
        metadata: {
          orderId: request.orderId,
          merchantId: request.merchantId,
          merchantTier: request.merchantTier,
          platformFee: feeCalculation.platformFee.toString(),
        },
        transfer_data: merchantAccount.stripeAccountId ? {
          destination: merchantAccount.stripeAccountId,
        } : undefined,
        application_fee_amount: Math.round(feeCalculation.platformFee * 100),
        automatic_payment_methods: {
          enabled: true,
        },
      });

      return {
        success: true,
        transactionId: paymentIntent.id,
        paymentUrl: paymentIntent.client_secret || undefined,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  async createCheckoutSession(request: PaymentRequest, merchantAccount: MerchantAccount): Promise<PaymentResponse> {
    try {
      const feeCalculation = FeeCalculator.calculate(request.amount, request.merchantTier);

      const session = await this.stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: [
          {
            price_data: {
              currency: 'usd',
              product_data: {
                name: `Order ${request.orderId}`,
              },
              unit_amount: Math.round(request.amount * 100),
            },
            quantity: 1,
          },
        ],
        mode: 'payment',
        success_url: request.returnUrl || `${process.env.NEXT_PUBLIC_BASE_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: request.cancelUrl || `${process.env.NEXT_PUBLIC_BASE_URL}/cancel`,
        metadata: {
          orderId: request.orderId,
          merchantId: request.merchantId,
          merchantTier: request.merchantTier,
          platformFee: feeCalculation.platformFee.toString(),
        },
        payment_intent_data: merchantAccount.stripeAccountId ? {
          transfer_data: {
            destination: merchantAccount.stripeAccountId,
          },
          application_fee_amount: Math.round(feeCalculation.platformFee * 100),
        } : undefined,
      });

      return {
        success: true,
        transactionId: session.id,
        paymentUrl: session.url || undefined,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  async createMerchantAccount(email: string): Promise<{ accountId: string; onboardingUrl: string }> {
    try {
      const account = await this.stripe.accounts.create({
        type: 'express',
        capabilities: {
          card_payments: { requested: true },
          transfers: { requested: true },
        },
        business_type: 'individual',
        email,
      });

      const accountLink = await this.stripe.accountLinks.create({
        account: account.id,
        refresh_url: `${process.env.NEXT_PUBLIC_BASE_URL}/reauth`,
        return_url: `${process.env.NEXT_PUBLIC_BASE_URL}/stripe-connected`,
        type: 'account_onboarding',
      });

      return {
        accountId: account.id,
        onboardingUrl: accountLink.url,
      };
    } catch (error) {
      throw new Error(`Failed to create Stripe account: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async verifyWebhookSignature(payload: string, signature: string): Promise<Stripe.Event> {
    return this.stripe.webhooks.constructEvent(payload, signature, this.webhookSecret);
  }

  async retrievePaymentIntent(paymentIntentId: string): Promise<Stripe.PaymentIntent> {
    return this.stripe.paymentIntents.retrieve(paymentIntentId);
  }

  async retrieveCheckoutSession(sessionId: string): Promise<Stripe.Checkout.Session> {
    return this.stripe.checkout.sessions.retrieve(sessionId);
  }
}
