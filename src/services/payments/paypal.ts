import { PaymentRequest, PaymentResponse, MerchantAccount } from './types';
import { FeeCalculator } from './fee-calculator';

export class PayPalPaymentProcessor {
  private clientId: string;
  private clientSecret: string;
  private baseUrl: string;
  private webhookId?: string;

  constructor(clientId: string, clientSecret: string, sandbox: boolean = true) {
    this.clientId = clientId;
    this.clientSecret = clientSecret;
    this.baseUrl = sandbox ? 'https://api-m.sandbox.paypal.com' : 'https://api-m.paypal.com';
  }

  private async getAccessToken(): Promise<string> {
    const auth = Buffer.from(`${this.clientId}:${this.clientSecret}`).toString('base64');
    
    const response = await fetch(`${this.baseUrl}/v1/oauth2/token`, {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${auth}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: 'grant_type=client_credentials',
    });

    const data = await response.json();
    return data.access_token;
  }

  async createOrder(request: PaymentRequest, merchantAccount: MerchantAccount): Promise<PaymentResponse> {
    try {
      const accessToken = await this.getAccessToken();
      const feeCalculation = FeeCalculator.calculate(request.amount, request.merchantTier);

      const orderPayload = {
        intent: 'CAPTURE',
        purchase_units: [
          {
            reference_id: request.orderId,
            description: `Order ${request.orderId}`,
            amount: {
              currency_code: 'USD',
              value: request.amount.toFixed(2),
            },
            custom_id: JSON.stringify({
              merchantId: request.merchantId,
              merchantTier: request.merchantTier,
              platformFee: feeCalculation.platformFee,
            }),
            payee: merchantAccount.paypalMerchantId ? {
              email_address: merchantAccount.paypalMerchantId,
            } : undefined,
          },
        ],
        application_context: {
          brand_name: 'Optik Platform',
          landing_page: 'BILLING',
          user_action: 'PAY_NOW',
          return_url: request.returnUrl || `${process.env.NEXT_PUBLIC_BASE_URL}/paypal/success`,
          cancel_url: request.cancelUrl || `${process.env.NEXT_PUBLIC_BASE_URL}/paypal/cancel`,
        },
      };

      const response = await fetch(`${this.baseUrl}/v2/checkout/orders`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
          'Prefer': 'return=representation',
        },
        body: JSON.stringify(orderPayload),
      });

      const order = await response.json();

      if (!response.ok) {
        throw new Error(order.message || 'Failed to create PayPal order');
      }

      const approvalUrl = order.links?.find((link: any) => link.rel === 'approve')?.href;

      return {
        success: true,
        transactionId: order.id,
        paymentUrl: approvalUrl,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  async capturePayment(orderId: string, request: PaymentRequest): Promise<PaymentResponse> {
    try {
      const accessToken = await this.getAccessToken();
      const feeCalculation = FeeCalculator.calculate(request.amount, request.merchantTier);

      const response = await fetch(`${this.baseUrl}/v2/checkout/orders/${orderId}/capture`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          payment_instruction: {
            platform_fees: [
              {
                amount: {
                  currency_code: 'USD',
                  value: feeCalculation.platformFee.toFixed(2),
                },
                payee: {
                  email_address: process.env.PAYPAL_PLATFORM_EMAIL,
                },
              },
            ],
          },
        }),
      });

      const capture = await response.json();

      if (!response.ok) {
        throw new Error(capture.message || 'Failed to capture PayPal payment');
      }

      return {
        success: true,
        transactionId: capture.id,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  async createMerchantAccount(email: string): Promise<{ merchantId: string; onboardingUrl: string }> {
    try {
      const accessToken = await this.getAccessToken();

      const response = await fetch(`${this.baseUrl}/v1/customer/partners`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          preferred_language_code: 'en-US',
          return_url: `${process.env.NEXT_PUBLIC_BASE_URL}/paypal/connected`,
          operation_type: 'API_INTEGRATION',
          products: ['EXPRESS_CHECKOUT'],
        }),
      });

      const partner = await response.json();

      if (!response.ok) {
        throw new Error(partner.message || 'Failed to create PayPal partner account');
      }

      return {
        merchantId: partner.merchant_id,
        onboardingUrl: partner.action_url || partner.links?.find((link: any) => link.rel === 'action_url')?.href,
      };
    } catch (error) {
      throw new Error(`Failed to create PayPal account: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async verifyWebhookSignature(headers: Record<string, string>, body: string): Promise<boolean> {
    try {
      const accessToken = await this.getAccessToken();
      
      const response = await fetch(`${this.baseUrl}/v1/notifications/verify-webhook-signature`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          auth_algo: headers['paypal-auth-algo'],
          cert_id: headers['paypal-cert-id'],
          transmission_id: headers['paypal-transmission-id'],
          transmission_sig: headers['paypal-transmission-sig'],
          transmission_time: headers['paypal-transmission-time'],
          webhook_id: this.webhookId,
          webhook_event: JSON.parse(body),
        }),
      });

      const result = await response.json();
      return result.verification_status === 'SUCCESS';
    } catch (error) {
      console.error('PayPal webhook verification failed:', error);
      return false;
    }
  }

  async getOrderDetails(orderId: string): Promise<any> {
    const accessToken = await this.getAccessToken();
    
    const response = await fetch(`${this.baseUrl}/v2/checkout/orders/${orderId}`, {
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
    });

    return response.json();
  }

  setWebhookId(webhookId: string): void {
    this.webhookId = webhookId;
  }
}
