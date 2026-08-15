import { NextResponse } from 'next/server';
import { createPresignedUploadUrl } from '@/lib/wasabi';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { filename, contentType, folder = 'videos' } = body;

    if (!filename) {
      return NextResponse.json({ error: 'Filename is required' }, { status: 400 });
    }

    const cleanName = filename.replace(/[^a-zA-Z0-9.-]/g, '_');
    const key = `${folder}/${Date.now()}_${cleanName}`;

    const presignedData = await createPresignedUploadUrl(
      key,
      contentType || 'application/octet-stream'
    );

    return NextResponse.json({
      success: true,
      ...presignedData,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
