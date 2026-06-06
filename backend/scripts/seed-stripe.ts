import Stripe from 'stripe';
import * as dotenv from 'dotenv';
dotenv.config();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2025-01-27-preview',
});

async function seed() {
  const products = [
    {
      name: 'Starter',
      description: 'Missed call text-back & Google Autoresponder',
      amount: 9900, // $99.00
    },
    {
      name: 'Growth',
      description: 'Full Review Management System, QR codes, & Email Collection',
      amount: 19900, // $199.00
    },
    {
      name: 'Scale',
      description: 'Advanced automated SMS/Email marketing follow-ups & reporting',
      amount: 29900, // $299.00
    },
  ];

  for (const p of products) {
    try {
      const product = await stripe.products.create({
        name: p.name,
        description: p.description,
      });

      const price = await stripe.prices.create({
        product: product.id,
        unit_amount: p.amount,
        currency: 'usd',
        recurring: { interval: 'month' },
      });

      console.log(`Created product ${p.name}: Product ID: ${product.id}, Price ID: ${price.id}`);
    } catch (e) {
      console.error(`Error creating product ${p.name}:`, e);
    }
  }
}

seed();
