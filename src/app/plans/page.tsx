'use client';

import React, { useState } from 'react';
import {
  Crown,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Zap,
  ArrowRight,
  HelpCircle,
} from 'lucide-react';
import { MOCK_PLANS, PlanItem } from '@/lib/mockData';
import { MercadoPagoModal } from '@/components/checkout/MercadoPagoModal';
import { useAuth } from '@/context/AuthContext';

export default function PlansPage() {
  const { user } = useAuth();
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');
  const [selectedPlanForCheckout, setSelectedPlanForCheckout] = useState<PlanItem | null>(null);

  const handleSelectPlan = (plan: PlanItem) => {
    if (plan.price === 0) return;
    setSelectedPlanForCheckout(plan);
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-4 lg:p-8 space-y-12 pb-16">
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4 pt-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
          <Crown className="w-3.5 h-3.5" />
          <span>Assinaturas & Passe VIP</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight">
          Desbloqueie o Máximo do Streaming em <span className="text-red-500">4K HDR</span>
        </h1>

        <p className="text-xs sm:text-sm text-zinc-400 max-w-xl mx-auto">
          Escolha o plano ideal e tenha acesso imediato a lançamentos antecipados, produções originais e ensaios exclusivos sem anúncios.
        </p>

        {/* Billing Cycle Toggle */}
        <div className="inline-flex items-center p-1 rounded-2xl bg-zinc-900 border border-zinc-800 text-xs font-bold">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`px-5 py-2 rounded-xl transition-all ${
              billingCycle === 'monthly'
                ? 'bg-zinc-800 text-white shadow-md'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Mensal
          </button>
          <button
            onClick={() => setBillingCycle('annual')}
            className={`px-5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              billingCycle === 'annual'
                ? 'bg-amber-500 text-black shadow-md shadow-amber-500/20'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <span>Anual</span>
            <span className="text-[9px] px-1.5 py-0.2 rounded bg-red-600 text-white font-extrabold">
              -30% OFF
            </span>
          </button>
        </div>
      </div>

      {/* Plans Pricing Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {MOCK_PLANS.map((plan) => {
          const isVip = plan.tier === 'VIP';
          const isPopular = plan.isPopular;
          const displayPrice =
            billingCycle === 'annual' && plan.price > 0
              ? (plan.price * 0.7).toFixed(2)
              : plan.price.toFixed(2);

          const isCurrentPlan = user?.tier === plan.tier;

          return (
            <div
              key={plan.id}
              className={`relative flex flex-col justify-between p-6 sm:p-8 rounded-3xl transition-all duration-300 ${
                isVip
                  ? 'bg-gradient-to-b from-amber-500/10 via-zinc-900 to-zinc-900 border-2 border-amber-500/60 shadow-2xl shadow-amber-500/10 hover:border-amber-400'
                  : isPopular
                  ? 'bg-gradient-to-b from-red-600/10 via-zinc-900 to-zinc-900 border-2 border-red-500/50 shadow-2xl shadow-red-600/10 hover:border-red-400'
                  : 'bg-zinc-900/60 border border-zinc-800 hover:border-zinc-700'
              }`}
            >
              {/* Popular / VIP Tag Badge */}
              {isVip && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-black text-[10px] font-black uppercase tracking-wider shadow-lg flex items-center gap-1">
                  <Crown className="w-3 h-3 fill-black" />
                  <span>MAIS COMPLETO (VIP)</span>
                </div>
              )}
              {isPopular && !isVip && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-red-600 text-white text-[10px] font-black uppercase tracking-wider shadow-lg">
                  MAIS POPULAR
                </div>
              )}

              {/* Top Details */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                  {isVip ? (
                    <Crown className="w-6 h-6 text-amber-400" />
                  ) : (
                    <Sparkles className="w-6 h-6 text-red-500" />
                  )}
                </div>

                <p className="text-xs text-zinc-400 min-h-[36px]">{plan.description}</p>

                {/* Price Display */}
                <div className="pt-2">
                  <div className="flex items-baseline gap-1">
                    <span className="text-xs text-zinc-400">R$</span>
                    <span className="text-3xl sm:text-4xl font-black text-white">{displayPrice}</span>
                    <span className="text-xs text-zinc-400">{plan.period}</span>
                  </div>
                  {billingCycle === 'annual' && plan.price > 0 && (
                    <span className="text-[10px] text-emerald-400 font-semibold">
                      Economize R$ {((plan.price - parseFloat(displayPrice)) * 12).toFixed(2)} por ano
                    </span>
                  )}
                </div>

                {/* Features List */}
                <div className="pt-4 border-t border-zinc-800 space-y-2.5">
                  <div className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">
                    Incluso no Plano:
                  </div>
                  {plan.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2.5 text-xs text-zinc-300">
                      <CheckCircle2 className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                        isVip ? 'text-amber-400' : 'text-red-500'
                      }`} />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Button */}
              <div className="pt-8">
                {plan.price === 0 ? (
                  <button
                    disabled
                    className="w-full py-3.5 rounded-2xl bg-zinc-800 text-zinc-400 font-bold text-xs cursor-default"
                  >
                    Plano Ativo Gratuito
                  </button>
                ) : (
                  <button
                    onClick={() => handleSelectPlan(plan)}
                    className={`w-full py-3.5 rounded-2xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-xl ${
                      isVip
                        ? 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black shadow-amber-500/25 hover:scale-[1.02]'
                        : 'bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white shadow-red-600/25 hover:scale-[1.02]'
                    }`}
                  >
                    <span>{isCurrentPlan ? 'Gerenciar Assinatura' : 'Assinar via Mercado Pago'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Trust & Guarantee Box */}
      <div className="p-6 rounded-3xl bg-zinc-900/40 border border-zinc-800 flex flex-col sm:flex-row items-center justify-around gap-4 text-center sm:text-left">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-8 h-8 text-emerald-400 flex-shrink-0" />
          <div>
            <div className="text-xs font-bold text-white">Garantia e Cancelamento Fácil</div>
            <p className="text-[11px] text-zinc-400">Cancele quando quiser com 1 clique no painel</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Zap className="w-8 h-8 text-amber-400 flex-shrink-0" />
          <div>
            <div className="text-xs font-bold text-white">Ativação em Milissegundos</div>
            <p className="text-[11px] text-zinc-400">PIX ou Cartão liberam o acesso na hora</p>
          </div>
        </div>
      </div>

      {/* Mercado Pago Checkout Modal Trigger */}
      <MercadoPagoModal
        plan={selectedPlanForCheckout}
        isOpen={!!selectedPlanForCheckout}
        onClose={() => setSelectedPlanForCheckout(null)}
      />
    </div>
  );
}
