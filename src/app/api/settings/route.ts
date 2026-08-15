import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    site_name: 'CineFlow',
    site_tagline: 'Streaming de Alta Performance & Conteúdo VIP',
    primary_color: '#e50914',
    gold_color: '#f59e0b',
    wasabi_bucket: 'cineflow-media',
    wasabi_region: 'us-east-1',
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    return NextResponse.json({
      success: true,
      message: 'Configurações salvas com sucesso',
      settings: body,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
