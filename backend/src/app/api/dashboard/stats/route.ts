import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const businessId = searchParams.get('businessId');

  if (!businessId) {
    return NextResponse.json({ error: 'Missing businessId' }, { status: 400 });
  }

  try {
    // Missed calls (interactions type 'missed_call')
    const missedCalls = await db.query(`
      SELECT COUNT(*) as count 
      FROM interactions 
      WHERE business_id = '${db.escape(businessId)}' 
      AND type = 'missed_call'
    `);

    // Google Reviews count
    const reviewCount = await db.query(`
      SELECT COUNT(*) as count 
      FROM reviews 
      WHERE business_id = '${db.escape(businessId)}'
    `);

    // Private feedback count
    const feedbackCount = await db.query(`
      SELECT COUNT(*) as count 
      FROM feedback_submissions 
      WHERE business_id = '${db.escape(businessId)}'
    `);

    // Avg Rating
    const avgRating = await db.query(`
      SELECT AVG(rating) as avg 
      FROM reviews 
      WHERE business_id = '${db.escape(businessId)}'
    `);

    return NextResponse.json({
      missedCalls: missedCalls[0]?.count || 0,
      googleReviews: reviewCount[0]?.count || 0,
      privateFeedback: feedbackCount[0]?.count || 0,
      averageRating: avgRating[0]?.avg ? parseFloat(avgRating[0].avg).toFixed(1) : '0.0',
    });
  } catch (error: any) {
    console.error('Dashboard stats error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
