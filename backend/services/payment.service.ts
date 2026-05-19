import Stripe from 'stripe';
import { env } from '../config/env';
import { CreateCheckoutDto } from '../entities/dto';
import { logError } from '../entities/errors';
import { PaymentWebhookResult } from '../entities/types';
import { paymentModel } from '../models/payment.model';

function getStripeClient() {
  if (!env.stripeSecretKey) throw new Error('STRIPE_SECRET_KEY is missing');
  return new Stripe(env.stripeSecretKey);
}

export const paymentService = {
  async createStripeCheckoutSession(userId: string, dto: CreateCheckoutDto) {
    const business = await paymentModel.findBusinessById(dto.businessId);
    if (!business) throw new Error('Business not found');
    if (business.userId !== userId) throw new Error('You do not own this business');

    const stripe = getStripeClient();
    const payment = await paymentModel.createPayment(userId, dto.businessId, dto.amount);

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      success_url: env.stripeSuccessUrl,
      cancel_url: env.stripeCancelUrl,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: 'usd',
            unit_amount: dto.amount,
            product_data: { name: `Subscription for business ${business.name}` },
          },
        },
      ],
      metadata: { paymentId: payment.id, businessId: dto.businessId, userId },
    });

    await paymentModel.updateStripeId(payment.id, session.id);
    return { checkoutUrl: session.url, sessionId: session.id, paymentId: payment.id };
  },

  async handleWebhook(rawBody: Buffer, signature?: string): Promise<PaymentWebhookResult> {
    let event: Stripe.Event;

    if (env.stripeWebhookSecret && signature) {
      try {
        const stripe = getStripeClient();
        event = stripe.webhooks.constructEvent(rawBody, signature, env.stripeWebhookSecret);
      } catch (error: unknown) {
        logError('payment.webhook.construct_event_failed', error);
        throw error;
      }
    } else {
      event = JSON.parse(rawBody.toString()) as Stripe.Event;
    }

    if (event.type !== 'checkout.session.completed') return { received: true };

    const session = event.data.object as Stripe.Checkout.Session;
    const paymentId = session.metadata?.paymentId;
    if (!paymentId) return { received: true };

    const payment = await paymentModel.findPaymentById(paymentId);
    if (!payment) return { received: true };

    await paymentModel.activateSubscription(payment.id, payment.businessId);
    return { received: true, paymentStatus: 'SUCCESS' };
  },
};
