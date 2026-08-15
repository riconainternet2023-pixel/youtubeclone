import { NextResponse } from 'next/server';
import { finishMultipartUpload } from '@/lib/wasabi';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { key, uploadId, parts } = body;

    const result = await finishMultipartUpload(key, uploadId, parts);

    return NextResponse.json({
      success: true,
      location: result.location,
      key: result.key,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
