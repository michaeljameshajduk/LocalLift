import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { randomUUID } from 'crypto';

export async function POST(req: NextRequest) {
  try {
    const { businessId, rating, comment, customerPhone, customerEmail, customerName } = await req.json();

    if (!businessId || !rating) {
      return NextResponse.json({ error: 'Missing businessId or rating' }, { status: 400 });
    }

    // 1. Find or Create Customer
    let customerId;
    // Try to find customer by phone or email
    let findQuery = `SELECT id FROM customers WHERE business_id = '${db.escape(businessId)}'`;
    if (customerPhone) {
      findQuery += ` AND phone = '${db.escape(customerPhone)}'`;
    } else if (customerEmail) {
      findQuery += ` AND email = '${db.escape(customerEmail)}'`;
    }

    const existingCustomer = (customerPhone || customerEmail) ? db.query(findQuery) : [];

    if (existingCustomer && existingCustomer.length > 0) {
      customerId = existingCustomer[0].id;
      // Update customer info if provided
      const firstName = customerName?.split(' ')[0] || '';
      const lastName = customerName?.split(' ').slice(1).join(' ') || '';
      
      db.query(
        `UPDATE customers SET 
          first_name = COALESCE(NULLIF('${db.escape(firstName)}', ''), first_name),
          last_name = COALESCE(NULLIF('${db.escape(lastName)}', ''), last_name),
          phone = COALESCE(NULLIF('${db.escape(customerPhone)}', ''), phone),
          email = COALESCE(NULLIF('${db.escape(customerEmail)}', ''), email),
          last_interaction_at = CURRENT_TIMESTAMP
        WHERE id = '${customerId}'`
      );
    } else {
      customerId = randomUUID();
      const firstName = customerName?.split(' ')[0] || '';
      const lastName = customerName?.split(' ').slice(1).join(' ') || '';

      db.query(
        `INSERT INTO customers (id, business_id, phone, email, first_name, last_name, last_interaction_at)
         VALUES (
           '${customerId}',
           '${db.escape(businessId)}',
           '${db.escape(customerPhone)}',
           '${db.escape(customerEmail)}',
           '${db.escape(firstName)}',
           '${db.escape(lastName)}',
           CURRENT_TIMESTAMP
         )`
      );
    }

    // 2. Handle Feedback logic
    if (rating <= 3) {
      const feedbackId = randomUUID();
      db.query(
        `INSERT INTO feedback_submissions (id, business_id, customer_id, rating, comment)
         VALUES ('${feedbackId}', '${db.escape(businessId)}', '${customerId}', ${parseInt(rating)}, '${db.escape(comment)}')`
      );

      // Log as interaction
      db.query(
        `INSERT INTO interactions (id, business_id, customer_id, type, direction, content, status)
         VALUES ('${randomUUID()}', '${db.escape(businessId)}', '${customerId}', 'feedback_received', 'inbound', '${db.escape(comment)}', 'completed')`
      );

      console.log(`[NOTIFICATION] Business ${businessId} received low rating (${rating} stars) from ${customerPhone || customerEmail || 'anonymous'}`);
    } else {
      // Log review intent (4-5 stars)
      db.query(
        `INSERT INTO interactions (id, business_id, customer_id, type, direction, content, status)
         VALUES ('${randomUUID()}', '${db.escape(businessId)}', '${customerId}', 'review_intent', 'inbound', 'User rated ${rating} stars and was prompted to review on Google', 'completed')`
      );
    }

    return NextResponse.json({ success: true, customerId });
  } catch (error: any) {
    console.error('Error submitting feedback:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
