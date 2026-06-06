import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { generateBusinessQRCode } from '@/lib/qrCode';

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  // In Next.js 15+, params might be a Promise
  const resolvedParams = await params;
  const businessId = resolvedParams.id;

  try {
    const businesses = db.query(`SELECT id FROM businesses WHERE id = '${db.escape(businessId)}'`);
    if (!businesses || businesses.length === 0) {
      return NextResponse.json({ error: 'Business not found' }, { status: 404 });
    }

    const qrCode = await generateBusinessQRCode(businessId);
    return NextResponse.json({ qrCode });
  } catch (error: any) {
    console.error('Error fetching QR code:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
