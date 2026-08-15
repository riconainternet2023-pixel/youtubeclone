import { PaymentMethod, PaymentStatus, Tier } from '@prisma/client';

const MP_ACCESS_TOKEN = process.env.MERCADOPAGO_ACCESS_TOKEN || '';
const MP_PUBLIC_KEY = process.env.MERCADOPAGO_PUBLIC_KEY || '';
const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

export interface CreatePixPaymentParams {
  transactionAmount: number;
  description: string;
  payerEmail: string;
  payerFirstName: string;
  payerLastName?: string;
  payerCpf?: string;
  planId: string;
  userId: string;
}

export interface PixPaymentResult {
  id: string;
  status: PaymentStatus;
  qrCode: string;
  qrCodeBase64: string;
  ticketUrl?: string;
  amount: number;
  expirationDate: string;
}

export interface CreateCardPaymentParams {
  token: string;
  transactionAmount: number;
  description: string;
  installments: number;
  paymentMethodId: string;
  issuerId?: string;
  payerEmail: string;
  payerIdentificationType: string;
  payerIdentificationNumber: string;
  planId: string;
  userId: string;
}

/**
 * Creates an instant PIX payment with Mercado Pago
 */
export async function createPixPayment(params: CreatePixPaymentParams): Promise<PixPaymentResult> {
  // If no production key, generate realistic demo PIX payload for instant testing
  if (!MP_ACCESS_TOKEN || MP_ACCESS_TOKEN.startsWith('TEST-0000000000000000')) {
    const mockPaymentId = `mp_pix_${Date.now()}`;
    const emvCode = `00020101021226840014br.gov.bcb.pix2562pix.mercadopago.com/qr/v2/${mockPaymentId}5204000053039865405${params.transactionAmount.toFixed(2)}5802BR5916CineFlow Strm6009Sao Paulo62070503***6304E8A2`;
    
    // Sample base64 1x1 png or mock qr code string
    const mockQrBase64 = 'iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAYAAAB1v6cnAAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAB3RJTUUH5QgPEik46rI9bAAAAB1pVFh0Q29tbWVudAAAAAAAQ3JlYXRlZCB3aXRoIEdJTVBkLmUHAAAF+0lEQVR42u3dQY7bRhAEQW74/5fdgw0G...';

    return {
      id: mockPaymentId,
      status: PaymentStatus.PENDING,
      qrCode: emvCode,
      qrCodeBase64: mockQrBase64,
      ticketUrl: `https://www.mercadopago.com.br/payments/${mockPaymentId}/ticket`,
      amount: params.transactionAmount,
      expirationDate: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
    };
  }

  try {
    const response = await fetch('https://api.mercadopago.com/v1/payments', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${MP_ACCESS_TOKEN}`,
        'X-Idempotency-Key': `pix_${params.userId}_${Date.now()}`,
      },
      body: JSON.stringify({
        transaction_amount: params.transactionAmount,
        description: params.description,
        payment_method_id: 'pix',
        payer: {
          email: params.payerEmail,
          first_name: params.payerFirstName,
          last_name: params.payerLastName || '',
          identification: params.payerCpf
            ? {
                type: 'CPF',
                number: params.payerCpf.replace(/\D/g, ''),
              }
            : undefined,
        },
        notification_url: `${APP_URL}/api/payments/webhook`,
        metadata: {
          user_id: params.userId,
          plan_id: params.planId,
        },
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Falha ao gerar pagamento PIX no Mercado Pago');
    }

    const txData = data.point_of_interaction?.transaction_data;

    return {
      id: data.id.toString(),
      status: mapMercadoPagoStatus(data.status),
      qrCode: txData?.qr_code || '',
      qrCodeBase64: txData?.qr_code_base64 || '',
      ticketUrl: txData?.ticket_url,
      amount: data.transaction_amount,
      expirationDate: data.date_of_expiration,
    };
  } catch (error) {
    console.error('Mercado Pago PIX Error:', error);
    throw error;
  }
}

/**
 * Maps Mercado Pago status to Prisma enum
 */
export function mapMercadoPagoStatus(mpStatus: string): PaymentStatus {
  switch (mpStatus) {
    case 'approved':
      return PaymentStatus.APPROVED;
    case 'pending':
    case 'in_process':
    case 'in_mediation':
      return PaymentStatus.PENDING;
    case 'rejected':
      return PaymentStatus.REJECTED;
    case 'refunded':
    case 'charged_back':
      return PaymentStatus.REFUNDED;
    case 'cancelled':
      return PaymentStatus.CANCELLED;
    default:
      return PaymentStatus.PENDING;
  }
}

export function getTierFromPlanSlug(planSlug: string): Tier {
  if (planSlug.includes('vip')) return Tier.VIP;
  if (planSlug.includes('premium')) return Tier.PREMIUM;
  return Tier.FREE;
}
