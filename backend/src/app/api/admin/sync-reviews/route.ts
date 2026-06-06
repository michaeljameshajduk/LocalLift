import { NextRequest, NextResponse } from 'next/server';
import { syncAllBusinesses } from '@/lib/googleReviews';

export async function POST(req: NextRequest) {
  try {
    console.log('Manually triggering Google Review sync...');
    await syncAllBusinesses();
    return NextResponse.json({ status: 'success', message: 'Reviews synced and auto-replies processed.' });
  } catch (error) {
    console.error('Sync error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
