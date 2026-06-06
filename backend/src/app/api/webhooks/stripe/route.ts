import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { db } from '@/lib/db';

// This is necessary for Stripe to verify the webhook signature
export const config = {
  api: {
    bodyParser: false,
  },
};

export async function POST(req: NextRequest) {
  const body = await req.text();
  const sig = req.headers.get('stripe-signature');

  let event;

  try {
    if (!sig || !process.env.STRIPE_WEBHOOK_SECRET) {
        throw new Error('Missing stripe-signature or webhook secret');
    }
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err: any) {
    console.error(`Webhook Error: ${err.message}`);
    return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 });
  }

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as any;
        const businessId = session.metadata.businessId;
        const stripeCustomerId = session.customer;
        const stripeSubscriptionId = session.subscription;

        // Update business with stripe info and active status
        await db.query(`
          UPDATE businesses 
          SET stripe_customer_id = '${db.escape(stripeCustomerId)}',
              stripe_subscription_id = '${db.escape(stripeSubscriptionId)}',
              subscription_status = 'active'
          WHERE id = '${db.escape(businessId)}'
        `);
        console.log(`Updated business ${businessId} to active subscription`);
        break;
      }
      case 'invoice.paid': {
        const invoice = event.data.object as any;
        const stripeSubscriptionId = invoice.subscription;
        
        await db.query(`
          UPDATE businesses 
          SET subscription_status = 'active'
          WHERE stripe_subscription_id = '${db.escape(stripeSubscriptionId)}'
        `);
        break;
      }
      case 'customer.subscription.deleted':
      case 'customer.subscription.updated': {
        const subscription = event.data.object as any;
        const status = subscription.status === 'active' ? 'active' : 'canceled';
        const stripeSubscriptionId = subscription.id;

        await db.query(`
          UPDATE businesses 
          SET subscription_status = '${db.escape(status)}'
          WHERE stripe_subscription_id = '${db.escape(stripeSubscriptionId)}'
        `);
        break;
      }
      default:
        console.log(`Unhandled event type ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error: any) {
    console.error('Error processing webhook event:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
