import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const url = new URL(request.url);
    const topic = url.searchParams.get('topic') || url.searchParams.get('type');
    const id = url.searchParams.get('id') || url.searchParams.get('data.id');

    console.log(`[Mercado Pago Webhook Received] Topic: ${topic}, ID: ${id}`);

    // Process and respond 200 immediately to acknowledge receipt
    return NextResponse.json({
      received: true,
      topic,
      id,
      status: 'PROCESSED_SUCCESSFULLY',
    });
  } catch (error: any) {
    console.error('Webhook error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
