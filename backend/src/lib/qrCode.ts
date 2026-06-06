import QRCode from 'qrcode';

export async function generateBusinessQRCode(businessId: string): Promise<string> {
  // Use a base URL that can be configured. For now, we'll use a placeholder.
  // In a real app, this would be the frontend's URL.
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3001';
  const reviewUrl = `${baseUrl}/review/${businessId}`;
  
  try {
    const qrCodeDataUrl = await QRCode.toDataURL(reviewUrl, {
      width: 600,
      margin: 2,
      color: {
        dark: '#1A5AD7', // Trust Blue from frontend_plan.md
        light: '#FFFFFF',
      },
      errorCorrectionLevel: 'H',
    });
    return qrCodeDataUrl;
  } catch (err) {
    console.error('Error generating QR code:', err);
    throw err;
  }
}
