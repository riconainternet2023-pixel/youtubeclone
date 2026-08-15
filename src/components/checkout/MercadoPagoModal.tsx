'use client';

import React, { useState } from 'react';
import {
  X,
  QrCode,
  CreditCard,
  Barcode,
  CheckCircle2,
  Copy,
  Check,
  ShieldCheck,
  Crown,
  Sparkles,
  ArrowRight,
  Loader2,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { PlanItem } from '@/lib/mockData';
import { useAuth } from '@/context/AuthContext';

interface MercadoPagoModalProps {
  plan: PlanItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export function MercadoPagoModal({ plan, isOpen, onClose }: MercadoPagoModalProps) {
  const { user, setUserTier } = useAuth();

  const [paymentMethod, setPaymentMethod] = useState<'PIX' | 'CARD' | 'BOLETO'>('PIX');
  const [copiedPix, setCopiedPix] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Card form state
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardCpf, setCardCpf] = useState('');
  const [installments, setInstallments] = useState('1');

  if (!isOpen || !plan) return null;

  const mockPixCode = `00020101021226840014br.gov.bcb.pix2562pix.mercadopago.com/qr/v2/${plan.id}-${Date.now()}5204000053039865405${plan.price.toFixed(2)}5802BR5916CineFlow Streaming6009Sao Paulo62070503***630489A1`;

  const handleCopyPix = () => {
    navigator.clipboard.writeText(mockPixCode);
    setCopiedPix(true);
    setTimeout(() => setCopiedPix(false), 3000);
  };

  const handleCompletePayment = (autoConfirm = false) => {
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);

      // Trigger Celebration Confetti
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#f59e0b', '#e50914', '#ffffff', '#10b981'],
      });

      // Update auth context tier
      setUserTier(plan.tier);
    }, autoConfirm ? 1200 : 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200 overflow-y-auto">
      <div className="relative w-full max-w-2xl my-8 overflow-hidden rounded-3xl glass-modal border border-zinc-700/80 shadow-2xl">
        {/* Header */}
        <div className="p-6 sm:p-8 border-b border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-blue-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <CreditCard className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <span>Mercado Pago Checkout</span>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  OFICIAL
                </span>
              </h3>
              <p className="text-xs text-zinc-400">Pagamento criptografado de ponta a ponta</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-zinc-800 text-zinc-400 hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8">
          {isSuccess ? (
            /* SUCCESS STATE */
            <div className="text-center py-8 space-y-4">
              <div className="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-500 text-emerald-400 flex items-center justify-center mx-auto shadow-2xl shadow-emerald-500/30 animate-bounce">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-black text-white">Assinatura Ativada com Sucesso!</h3>
              <p className="text-sm text-zinc-300 max-w-md mx-auto">
                Parabéns! Seu plano <strong className="text-amber-400">{plan.name}</strong> foi liberado instantaneamente.
                Você agora tem acesso irrestrito a todos os conteúdos em 4K.
              </p>

              <div className="pt-4">
                <button
                  onClick={onClose}
                  className="px-8 py-3 rounded-2xl bg-gradient-to-r from-red-600 to-red-500 text-white font-bold text-sm shadow-xl shadow-red-600/30 hover:scale-105 transition-all"
                >
                  Começar a Assistir Agora
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Plan Summary Card */}
              <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800 flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500/20 to-zinc-800 border border-amber-500/30 flex items-center justify-center">
                    {plan.tier === 'VIP' ? (
                      <Crown className="w-5 h-5 text-amber-400" />
                    ) : (
                      <Sparkles className="w-5 h-5 text-red-400" />
                    )}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{plan.name}</h4>
                    <p className="text-xs text-zinc-400">{plan.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-black text-white">R$ {plan.price.toFixed(2)}</div>
                  <div className="text-[10px] text-zinc-500">Cobrança mensal</div>
                </div>
              </div>

              {/* Payment Methods Tabs */}
              <div className="grid grid-cols-3 gap-2 mb-6">
                <button
                  onClick={() => setPaymentMethod('PIX')}
                  className={`py-3 px-3 rounded-2xl text-xs font-bold flex flex-col sm:flex-row items-center justify-center gap-2 border transition-all ${
                    paymentMethod === 'PIX'
                      ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-400 shadow-lg shadow-emerald-500/10'
                      : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  <QrCode className="w-4 h-4" />
                  <span>PIX Instantâneo</span>
                </button>

                <button
                  onClick={() => setPaymentMethod('CARD')}
                  className={`py-3 px-3 rounded-2xl text-xs font-bold flex flex-col sm:flex-row items-center justify-center gap-2 border transition-all ${
                    paymentMethod === 'CARD'
                      ? 'bg-blue-500/15 border-blue-500/50 text-blue-400 shadow-lg shadow-blue-500/10'
                      : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Cartão de Crédito</span>
                </button>

                <button
                  onClick={() => setPaymentMethod('BOLETO')}
                  className={`py-3 px-3 rounded-2xl text-xs font-bold flex flex-col sm:flex-row items-center justify-center gap-2 border transition-all ${
                    paymentMethod === 'BOLETO'
                      ? 'bg-amber-500/15 border-amber-500/50 text-amber-400 shadow-lg shadow-amber-500/10'
                      : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  <Barcode className="w-4 h-4" />
                  <span>Boleto Bancário</span>
                </button>
              </div>

              {/* TAB 1: PIX */}
              {paymentMethod === 'PIX' && (
                <div className="space-y-4 text-center">
                  <div className="p-5 bg-white rounded-2xl inline-block shadow-2xl mx-auto">
                    {/* Visual QR Code Representation */}
                    <div className="w-44 h-44 bg-zinc-900 rounded-lg p-2 flex flex-col items-center justify-center gap-2">
                      <QrCode className="w-28 h-28 text-white" />
                      <span className="text-[10px] text-zinc-400 font-mono">PIX MERCADO PAGO</span>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-zinc-300 mb-2">
                      Abra o aplicativo do seu banco e escaneie o código acima ou copie a chave EMV:
                    </p>

                    <div className="flex items-center gap-2 max-w-md mx-auto">
                      <input
                        type="text"
                        readOnly
                        value={mockPixCode}
                        className="flex-1 bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2 text-xs text-zinc-400 font-mono select-all focus:outline-none"
                      />
                      <button
                        onClick={handleCopyPix}
                        className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
                      >
                        {copiedPix ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedPix ? 'Copiado!' : 'Copiar'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Instant Demo Confirmation button */}
                  <div className="pt-3">
                    <button
                      onClick={() => handleCompletePayment(true)}
                      disabled={isProcessing}
                      className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-bold text-xs sm:text-sm shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-2 transition-all"
                    >
                      {isProcessing ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Confirmando PIX no Mercado Pago...</span>
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Confirmar Pagamento PIX (Ativação Instantânea)</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* TAB 2: CREDIT CARD */}
              {paymentMethod === 'CARD' && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleCompletePayment();
                  }}
                  className="space-y-3 text-left text-xs"
                >
                  <div>
                    <label className="block text-zinc-400 mb-1 font-medium">Número do Cartão</label>
                    <input
                      type="text"
                      placeholder="0000 0000 0000 0000"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      required
                      className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-zinc-400 mb-1 font-medium">Nome Impresso no Cartão</label>
                    <input
                      type="text"
                      placeholder="NOME COMPLETO"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      required
                      className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-zinc-400 mb-1 font-medium">Validade (MM/AA)</label>
                      <input
                        type="text"
                        placeholder="12/29"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        required
                        className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-zinc-400 mb-1 font-medium">CVV</label>
                      <input
                        type="text"
                        placeholder="123"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        required
                        className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-zinc-400 mb-1 font-medium">CPF do Titular</label>
                      <input
                        type="text"
                        placeholder="000.000.000-00"
                        value={cardCpf}
                        onChange={(e) => setCardCpf(e.target.value)}
                        required
                        className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-zinc-400 mb-1 font-medium">Parcelamento</label>
                      <select
                        value={installments}
                        onChange={(e) => setInstallments(e.target.value)}
                        className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-white focus:outline-none focus:border-blue-500"
                      >
                        <option value="1">1x de R$ {plan.price.toFixed(2)} (Sem juros)</option>
                        <option value="3">3x de R$ {(plan.price / 3).toFixed(2)} (Sem juros)</option>
                        <option value="12">12x de R$ {(plan.price * 1.1 / 12).toFixed(2)}</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="w-full mt-4 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-bold text-sm shadow-xl shadow-blue-500/20 flex items-center justify-center gap-2 transition-all"
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Processando no Mercado Pago...</span>
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="w-4 h-4" />
                        <span>Pagar R$ {plan.price.toFixed(2)} com Cartão</span>
                      </>
                    )}
                  </button>
                </form>
              )}

              {/* TAB 3: BOLETO */}
              {paymentMethod === 'BOLETO' && (
                <div className="space-y-4 text-center py-4">
                  <Barcode className="w-16 h-16 text-amber-400 mx-auto" />
                  <div>
                    <h5 className="text-sm font-bold text-white mb-1">Boleto Bancário Mercado Pago</h5>
                    <p className="text-xs text-zinc-400 max-w-sm mx-auto">
                      O boleto tem compensação em até 1 dia útil após o pagamento em qualquer banco ou lotérica.
                    </p>
                  </div>

                  <button
                    onClick={() => handleCompletePayment()}
                    disabled={isProcessing}
                    className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 text-black font-bold text-sm shadow-xl shadow-amber-500/20 flex items-center justify-center gap-2 transition-all"
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Gerando Boleto...</span>
                      </>
                    ) : (
                      <>
                        <Barcode className="w-4 h-4" />
                        <span>Gerar Boleto & Visualizar PDF</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 sm:px-8 py-3.5 bg-zinc-950/80 border-t border-zinc-800 flex items-center justify-between text-[11px] text-zinc-500">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Ambiente 100% Protegido</span>
          </div>
          <span>Mercado Pago API v2</span>
        </div>
      </div>
    </div>
  );
}
