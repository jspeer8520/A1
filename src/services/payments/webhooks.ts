import { NextRequest, NextResponse } from 'next/server';
import { StripePaymentProcessor } from './stripe';
import { PayPalPaymentProcessor } from './paypal';
import { SolanaPaymentProcessor } from './solana';
import { AccountingLedger } from './ledger';
import { PaymentMethod, TransactionStatus, WebhookEvent } from './types';
import { MongoClient } from 'mongodb';

export class WebhookHandler {
  private stripeProcessor: StripePaymentProcessor;
  private paypalProcessor: PayPalPaymentProcessor;
  private solanaProcessor: SolanaPaymentProcessor;
  private ledger: AccountingLedger;
  private webhookEventsCollection: any;

  constructor(
    stripeProcessor: StripePaymentProcessor,
    paypalProcessor: PayPalPaymentProcessor,
    solanaProcessor: SolanaPaymentProcessor,
    ledger: AccountingLedger,
    mongoClient: MongoClient
  ) {
    this.stripeProcessor = stripeProcessor;
    this.paypalProcessor = paypalProcessor;
    this.solanaProcessor = solanaProcessor;
    this.ledger = ledger;
    this.webhookEventsCollection = mongoClient.db().collection('webhook_events');
  }

  async handleStripeWebhook(request: NextRequest): Promise<NextResponse> {
    try {
      const body = await request.text();
      const signature = request.headers.get('stripe-signature');

      if (!signature) {
        return NextResponse.json({ error: 'Missing Stripe signature' }, { status: 400 });
      }

      // Verify webhook signature
      const event = await this.stripeProcessor.verifyWebhookSignature(body, signature);
      
      // Check for duplicate webhook
      const isDuplicate = await this.isDuplicateWebhook(event.id, PaymentMethod.STRIPE);
      if (isDuplicate) {
        return NextResponse.json({ received: true });
      }

      // Store webhook event
      await this.storeWebhookEvent({
        webhookId: event.id,
        processor: PaymentMethod.STRIPE,
        eventType: event.type,
        rawPayload: event,
        signature,
        receivedAt: new Date()
      });

      // Process the event
      await this.processStripeEvent(event);

      return NextResponse.json({ received: true });
    } catch (error) {
      console.error('Stripe webhook error:', error);
      return NextResponse.json(
        { error: 'Webhook processing failed' },
        { status: 500 }
      );
    }
  }

  async handlePayPalWebhook(request: NextRequest): Promise<NextResponse> {
    try {
      const body = await request.text();
      const headers = Object.fromEntries(request.headers.entries());
      
      // Get PayPal webhook ID from environment
      const webhookId = process.env.PAYPAL_WEBHOOK_ID;
      if (!webhookId) {
        return NextResponse.json({ error: 'PayPal webhook ID not configured' }, { status: 500 });
      }

      this.paypalProcessor.setWebhookId(webhookId);

      // Verify webhook signature
      const isValid = await this.paypalProcessor.verifyWebhookSignature(headers, body);
      if (!isValid) {
        return NextResponse.json({ error: 'Invalid PayPal signature' }, { status: 400 });
      }

      const event = JSON.parse(body);
      
      // Check for duplicate webhook
      const isDuplicate = await this.isDuplicateWebhook(event.id, PaymentMethod.PAYPAL);
      if (isDuplicate) {
        return NextResponse.json({ received: true });
      }

      // Store webhook event
      await this.storeWebhookEvent({
        webhookId: event.id,
        processor: PaymentMethod.PAYPAL,
        eventType: event.event_type,
        rawPayload: event,
        signature: headers['paypal-transmission-sig'],
        receivedAt: new Date()
      });

      // Process the event
      await this.processPayPalEvent(event);

      return NextResponse.json({ received: true });
    } catch (error) {
      console.error('PayPal webhook error:', error);
      return NextResponse.json(
        { error: 'Webhook processing failed' },
        { status: 500 }
      );
    }
  }

  async handleSolanaWebhook(request: NextRequest): Promise<NextResponse> {
    try {
      const body = await request.text();
      const event = JSON.parse(body);

      // Check for duplicate webhook
      const isDuplicate = await this.isDuplicateWebhook(event.signature, PaymentMethod.SOLANA);
      if (isDuplicate) {
        return NextResponse.json({ received: true });
      }

      // Store webhook event
      await this.storeWebhookEvent({
        webhookId: event.signature,
        processor: PaymentMethod.SOLANA,
        eventType: event.type,
        rawPayload: event,
        receivedAt: new Date()
      });

      // Process the event
      await this.processSolanaEvent(event);

      return NextResponse.json({ received: true });
    } catch (error) {
      console.error('Solana webhook error:', error);
      return NextResponse.json(
        { error: 'Webhook processing failed' },
        { status: 500 }
      );
    }
  }

  private async processStripeEvent(event: any): Promise<void> {
    switch (event.type) {
      case 'payment_intent.succeeded':
        await this.handleStripePaymentSuccess(event.data.object);
        break;
      case 'payment_intent.payment_failed':
        await this.handleStripePaymentFailure(event.data.object);
        break;
      case 'charge.succeeded':
        await this.handleStripeChargeSuccess(event.data.object);
        break;
      case 'account.updated':
        await this.handleStripeAccountUpdate(event.data.object);
        break;
      default:
        console.log(`Unhandled Stripe event type: ${event.type}`);
    }
  }

  private async processPayPalEvent(event: any): Promise<void> {
    switch (event.event_type) {
      case 'PAYMENT.CAPTURE.COMPLETED':
        await this.handlePayPalPaymentCapture(event.resource);
        break;
      case 'PAYMENT.CAPTURE.DENIED':
        await this.handlePayPalPaymentFailure(event.resource);
        break;
      case 'CHECKOUT.ORDER.APPROVED':
        await this.handlePayPalOrderApproved(event.resource);
        break;
      default:
        console.log(`Unhandled PayPal event type: ${event.event_type}`);
    }
  }

  private async processSolanaEvent(event: any): Promise<void> {
    switch (event.type) {
      case 'transfer.completed':
        await this.handleSolanaTransferCompleted(event);
        break;
      case 'transfer.failed':
        await this.handleSolanaTransferFailed(event);
        break;
      default:
        console.log(`Unhandled Solana event type: ${event.type}`);
    }
  }

  private async handleStripePaymentSuccess(paymentIntent: any): Promise<void> {
    const orderId = paymentIntent.metadata?.orderId;
    if (!orderId) return;

    const transaction = await this.ledger.getTransactionByOrderId(orderId);
    if (!transaction) return;

    // Update transaction status
    await this.ledger.updateTransactionStatus(transaction.id, TransactionStatus.COMPLETED);
    await this.ledger.markWebhookProcessed(transaction.id);
    await this.ledger.updateReconciliationStatus(transaction.id, 'matched' as any);
  }

  private async handleStripePaymentFailure(paymentIntent: any): Promise<void> {
    const orderId = paymentIntent.metadata?.orderId;
    if (!orderId) return;

    const transaction = await this.ledger.getTransactionByOrderId(orderId);
    if (!transaction) return;

    await this.ledger.updateTransactionStatus(transaction.id, TransactionStatus.FAILED);
    await this.ledger.markWebhookProcessed(transaction.id);
  }

  private async handleStripeChargeSuccess(charge: any): Promise<void> {
    // Update processor transaction ID
    if (charge.payment_intent) {
      const transaction = await this.ledger.getTransactionByProcessorId(
        charge.payment_intent,
        PaymentMethod.STRIPE
      );
      if (transaction) {
        // Update with charge ID for reconciliation
        await this.webhookEventsCollection.updateOne(
          { transactionId: transaction.id },
          { 
            $set: { 
              processorTransactionId: charge.id,
              updatedAt: new Date()
            }
          }
        );
      }
    }
  }

  private async handleStripeAccountUpdate(account: any): Promise<void> {
    // Update merchant account status
    // This would update the merchant_accounts table
    console.log(`Stripe account updated: ${account.id}`);
  }

  private async handlePayPalPaymentCapture(capture: any): Promise<void> {
    const orderId = capture.supplementary_data?.related_ids?.order_id;
    if (!orderId) return;

    const transaction = await this.ledger.getTransactionByOrderId(orderId);
    if (!transaction) return;

    await this.ledger.updateTransactionStatus(transaction.id, TransactionStatus.COMPLETED);
    await this.ledger.markWebhookProcessed(transaction.id);
    await this.ledger.updateReconciliationStatus(transaction.id, 'matched' as any);
  }

  private async handlePayPalPaymentFailure(capture: any): Promise<void> {
    const orderId = capture.supplementary_data?.related_ids?.order_id;
    if (!orderId) return;

    const transaction = await this.ledger.getTransactionByOrderId(orderId);
    if (!transaction) return;

    await this.ledger.updateTransactionStatus(transaction.id, TransactionStatus.FAILED);
    await this.ledger.markWebhookProcessed(transaction.id);
  }

  private async handlePayPalOrderApproved(order: any): Promise<void> {
    // Order approved but not yet captured
    console.log(`PayPal order approved: ${order.id}`);
  }

  private async handleSolanaTransferCompleted(event: any): Promise<void> {
    const { signature, merchantId, amount } = event;
    
    // Verify the transaction on-chain
    const isValid = await this.solanaProcessor.verifyTransaction(signature, amount, merchantId);
    if (!isValid) return;

    // Find and update the transaction
    const transaction = await this.ledger.getTransactionByProcessorId(signature, PaymentMethod.SOLANA);
    if (!transaction) return;

    await this.ledger.updateTransactionStatus(transaction.id, TransactionStatus.COMPLETED);
    await this.ledger.markWebhookProcessed(transaction.id);
    await this.ledger.updateReconciliationStatus(transaction.id, 'matched' as any);
  }

  private async handleSolanaTransferFailed(event: any): Promise<void> {
    const { signature } = event;
    
    const transaction = await this.ledger.getTransactionByProcessorId(signature, PaymentMethod.SOLANA);
    if (!transaction) return;

    await this.ledger.updateTransactionStatus(transaction.id, TransactionStatus.FAILED);
    await this.ledger.markWebhookProcessed(transaction.id);
  }

  private async isDuplicateWebhook(webhookId: string, processor: PaymentMethod): Promise<boolean> {
    const existing = await this.webhookEventsCollection.findOne({
      webhook_id: webhookId,
      processor
    });
    return existing !== null;
  }

  private async storeWebhookEvent(eventData: {
    webhookId: string;
    processor: PaymentMethod;
    eventType: string;
    rawPayload: any;
    signature?: string;
    receivedAt: Date;
  }): Promise<void> {
    await this.webhookEventsCollection.insertOne({
      webhook_id: eventData.webhookId,
      processor: eventData.processor,
      event_type: eventData.eventType,
      processed: false,
      raw_payload: eventData.rawPayload,
      signature: eventData.signature,
      received_at: eventData.receivedAt,
      created_at: new Date()
    });
  }

  async retryFailedWebhooks(): Promise<void> {
    const failedWebhooks = await this.webhookEventsCollection.find({
      processed: false,
      received_at: { 
        $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) // Last 24 hours
      }
    }).toArray();

    for (const webhook of failedWebhooks) {
      try {
        if (webhook.processor === PaymentMethod.STRIPE) {
          await this.processStripeEvent(webhook.raw_payload);
        } else if (webhook.processor === PaymentMethod.PAYPAL) {
          await this.processPayPalEvent(webhook.raw_payload);
        } else if (webhook.processor === PaymentMethod.SOLANA) {
          await this.processSolanaEvent(webhook.raw_payload);
        }

        // Mark as processed
        await this.webhookEventsCollection.updateOne(
          { _id: webhook._id },
          { 
            $set: { 
              processed: true,
              processed_at: new Date()
            }
          }
        );
      } catch (error) {
        console.error(`Failed to retry webhook ${webhook.webhook_id}:`, error);
      }
    }
  }
}
