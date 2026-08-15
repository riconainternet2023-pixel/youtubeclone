import { NextResponse } from 'next/server';
import { createPixPayment } from '@/lib/mercadopago';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { amount, description, payerEmail, payerFirstName, payerCpf, planId, userId } = body;

    const result = await createPixPayment({
      transactionAmount: parseFloat(amount) || 59.90,
      description: description || 'Assinatura CineFlow VIP Master',
      payerEmail: payerEmail || 'usuario@cineflow.com',
      payerFirstName: payerFirstName || 'Cliente',
      payerCpf,
      planId: planId || 'vip-master',
      userId: userId || 'usr_default',
    });

    return NextResponse.json({
      success: true,
      payment: result,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
