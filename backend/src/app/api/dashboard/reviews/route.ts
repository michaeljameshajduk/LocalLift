import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const businessId = searchParams.get('businessId');
  const type = searchParams.get('type') || 'google'; // 'google' or 'private'

  if (!businessId) {
    return NextResponse.json({ error: 'Missing businessId' }, { status: 400 });
  }

  try {
    if (type === 'google') {
      const reviews = await db.query(`
        SELECT id, customer_name as name, rating, comment, reply_text, created_at as date, 
               CASE WHEN reply_text IS NOT NULL THEN 1 ELSE 0 END as replied
        FROM reviews 
        WHERE business_id = '${db.escape(businessId)}'
        ORDER BY created_at DESC
        LIMIT 50
      `);
      return NextResponse.json(reviews);
    } else {
      const feedback = await db.query(`
        SELECT f.id, c.first_name || ' ' || c.last_name as name, f.rating, f.comment, f.captured_at as date, 0 as replied
        FROM feedback_submissions f
        LEFT JOIN customers c ON f.customer_id = c.id
        WHERE f.business_id = '${db.escape(businessId)}'
        ORDER BY f.captured_at DESC
        LIMIT 50
      `);
      return NextResponse.json(feedback);
    }
  } catch (error: any) {
    console.error('Dashboard reviews error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
