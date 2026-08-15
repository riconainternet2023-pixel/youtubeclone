import { NextResponse } from 'next/server';
import { getPresignedPartUrl } from '@/lib/wasabi';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { key, uploadId, partNumber } = body;

    const partUrl = await getPresignedPartUrl(key, uploadId, parseInt(partNumber, 10));

    return NextResponse.json({
      success: true,
      partUrl,
      partNumber,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
