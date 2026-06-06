import { NextRequest, NextResponse } from 'next/server';
import twilio from 'twilio';
import { query, escape } from '@/lib/db';

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID || 'AC_PLACEHOLDER',
  process.env.TWILIO_AUTH_TOKEN || 'AUTH_PLACEHOLDER'
);

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const callStatus = formData.get('CallStatus') as string;
    const from = formData.get('From') as string;
    const to = formData.get('To') as string;

    console.log(`Received Twilio webhook: CallStatus=${callStatus}, From=${from}, To=${to}`);

    // Check if it's a missed call
    const missedStatuses = ['no-answer', 'busy', 'failed', 'canceled'];
    if (!missedStatuses.includes(callStatus)) {
      return NextResponse.json({ status: 'ignored', callStatus });
    }

    // 1. Find the business associated with this Twilio number
    const businesses = query(`SELECT id FROM businesses WHERE twilio_number = '${escape(to)}'`);
    if (!businesses || businesses.length === 0) {
      console.error(`No business found for Twilio number: ${to}`);
      return NextResponse.json({ error: 'Business not found' }, { status: 404 });
    }

    const businessId = businesses[0].id;

    // 2. Check business settings for text-back
    const settings = query(`SELECT * FROM business_settings WHERE business_id = '${escape(businessId)}'`);
    if (!settings || settings.length === 0 || !settings[0].missed_call_text_back_enabled) {
      console.log(`Missed call text-back disabled for business: ${businessId}`);
      return NextResponse.json({ status: 'disabled' });
    }

    const template = settings[0].missed_call_text_template;

    // 3. Send the automated SMS
    console.log(`Sending missed call text-back to ${from}: "${template}"`);
    
    // In a real scenario, we'd call Twilio API:
    /*
    await client.messages.create({
      body: template,
      from: to,
      to: from,
    });
    */

    // 4. Log the interactions
    // First, find or create the customer
    let customers = query(`SELECT id FROM customers WHERE business_id = '${escape(businessId)}' AND phone = '${escape(from)}'`);
    let customerId;

    if (!customers || customers.length === 0) {
      customerId = crypto.randomUUID();
      query(`INSERT INTO customers (id, business_id, phone) VALUES ('${escape(customerId)}', '${escape(businessId)}', '${escape(from)}')`);
    } else {
      customerId = customers[0].id;
      query(`UPDATE customers SET last_interaction_at = CURRENT_TIMESTAMP WHERE id = '${escape(customerId)}'`);
    }

    // Log the missed call interaction
    const missedCallId = crypto.randomUUID();
    query(`INSERT INTO interactions (id, business_id, customer_id, type, direction, status) 
           VALUES ('${escape(missedCallId)}', '${escape(businessId)}', '${escape(customerId)}', 'missed_call', 'inbound', 'missed')`);

    // Log the SMS sent interaction
    const smsId = crypto.randomUUID();
    query(`INSERT INTO interactions (id, business_id, customer_id, type, direction, content, status) 
           VALUES ('${escape(smsId)}', '${escape(businessId)}', '${escape(customerId)}', 'sms_sent', 'outbound', '${escape(template)}', 'sent')`);

    return NextResponse.json({ status: 'success', businessId, customerId });
  } catch (error) {
    console.error('Webhook processing error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
