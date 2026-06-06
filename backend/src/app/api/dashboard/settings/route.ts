import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const businessId = searchParams.get('businessId');

  if (!businessId) {
    return NextResponse.json({ error: 'Missing businessId' }, { status: 400 });
  }

  try {
    const business = await db.query(`SELECT name FROM businesses WHERE id = '${db.escape(businessId)}'`);
    const settings = await db.query(`SELECT * FROM business_settings WHERE business_id = '${db.escape(businessId)}'`);

    if (!business || business.length === 0) {
      return NextResponse.json({ error: 'Business not found' }, { status: 404 });
    }

    return NextResponse.json({
      businessName: business[0].name,
      textBackEnabled: settings[0]?.missed_call_text_back_enabled === 1 || settings[0]?.missed_call_text_back_enabled === true,
      textTemplate: settings[0]?.missed_call_text_template || 'Hi! We missed your call. How can we help?',
      reviewReplyEnabled: settings[0]?.auto_review_reply_enabled === 1 || settings[0]?.auto_review_reply_enabled === true,
    });
  } catch (error: any) {
    console.error('Dashboard settings get error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { businessId, businessName, textBackEnabled, textTemplate, reviewReplyEnabled } = await req.json();

    if (!businessId) {
      return NextResponse.json({ error: 'Missing businessId' }, { status: 400 });
    }

    // Update business name
    if (businessName) {
      await db.query(`UPDATE businesses SET name = '${db.escape(businessName)}' WHERE id = '${db.escape(businessId)}'`);
    }

    // Update settings (Upsert)
    const existing = await db.query(`SELECT business_id FROM business_settings WHERE business_id = '${db.escape(businessId)}'`);
    
    if (existing && existing.length > 0) {
      await db.query(`
        UPDATE business_settings SET
          missed_call_text_back_enabled = ${textBackEnabled ? 1 : 0},
          missed_call_text_template = '${db.escape(textTemplate)}',
          auto_review_reply_enabled = ${reviewReplyEnabled ? 1 : 0}
        WHERE business_id = '${db.escape(businessId)}'
      `);
    } else {
      await db.query(`
        INSERT INTO business_settings (business_id, missed_call_text_back_enabled, missed_call_text_template, auto_review_reply_enabled)
        VALUES ('${db.escape(businessId)}', ${textBackEnabled ? 1 : 0}, '${db.escape(textTemplate)}', ${reviewReplyEnabled ? 1 : 0})
      `);
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Dashboard settings post error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
