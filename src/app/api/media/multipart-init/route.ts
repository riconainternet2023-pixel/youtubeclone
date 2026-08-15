import { NextResponse } from 'next/server';
import { startMultipartUpload } from '@/lib/wasabi';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { filename, contentType, folder = 'videos' } = body;

    const cleanName = filename.replace(/[^a-zA-Z0-9.-]/g, '_');
    const key = `${folder}/${Date.now()}_${cleanName}`;

    const result = await startMultipartUpload(key, contentType || 'application/octet-stream');

    return NextResponse.json({
      success: true,
      uploadId: result.uploadId,
      key: result.key,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
