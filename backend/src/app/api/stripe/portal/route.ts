import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { db } from '@/lib/db';

export async function POST(req: NextRequest) {
  try {
    const { businessId } = await req.json();

    if (!businessId) {
      return NextResponse.json({ error: 'Missing businessId' }, { status: 400 });
    }

    // Find the Stripe customer ID for this business
    const businesses = await db.query(`SELECT stripe_customer_id FROM businesses WHERE id = '${db.escape(businessId)}'`);
    
    if (!businesses || businesses.length === 0 || !businesses[0].stripe_customer_id) {
      return NextResponse.json({ error: 'Business or Stripe customer not found' }, { status: 404 });
    }

    const stripeCustomerId = businesses[0].stripe_customer_id;

    const session = await stripe.billingPortal.sessions.create({
      customer: stripeCustomerId,
      return_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/settings`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error: any) {
    console.error('Error creating portal session:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
