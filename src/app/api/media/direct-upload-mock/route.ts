import { NextResponse } from 'next/server';

export async function PUT(request: Request) {
  // Simulates successful direct S3 storage upload
  return new NextResponse(null, {
    status: 200,
    headers: {
      ETag: `"mock_etag_${Date.now()}"`,
      'Access-Control-Allow-Origin': '*',
    },
  });
}

export async function POST(request: Request) {
  return NextResponse.json({ success: true, message: 'Direct upload received' });
}
