'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { X, Crown, Sparkles, CheckCircle2, Shield, ArrowRight } from 'lucide-react';
import { usePaywall } from '@/context/PaywallContext';

export function PaywallModal() {
  const { isOpen, data, closePaywall } = usePaywall();
  const router = useRouter();

  if (!isOpen || !data) return null;

  const isVipRequired = data.requiredTier === 'VIP';

  const handleSubscribeClick = () => {
    closePaywall();
    router.push('/plans');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg overflow-hidden rounded-3xl glass-modal border border-zinc-700/80 shadow-2xl">
        {/* Background Preview Blur */}
        {data.thumbnailUrl && (
          <div className="absolute inset-0 z-0 opacity-20 filter blur-xl overflow-hidden scale-110 pointer-events-none">
            <img
              src={data.thumbnailUrl}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Close Button */}
        <button
          onClick={closePaywall}
          className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 hover:text-white flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Content */}
        <div className="relative z-10 p-6 sm:p-8 text-center">
          {/* Badge Icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 shadow-xl bg-gradient-to-tr from-zinc-800 to-zinc-900 border border-zinc-700">
            {isVipRequired ? (
              <Crown className="w-8 h-8 text-amber-400 animate-bounce" />
            ) : (
              <Sparkles className="w-8 h-8 text-red-500 animate-pulse" />
            )}
          </div>

          <div className="inline-block px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider mb-2 border ${
            isVipRequired
              ? 'bg-amber-500/15 text-amber-400 border-amber-500/40'
              : 'bg-red-500/15 text-red-400 border-red-500/40'
          }">
            {isVipRequired ? '★ Conteúdo Exclusivo VIP Master' : '✦ Conteúdo Premium'}
          </div>

          <h3 className="text-xl sm:text-2xl font-black text-white mb-2 leading-tight">
            {data.title}
          </h3>

          <p className="text-xs sm:text-sm text-zinc-400 max-w-md mx-auto mb-6">
            Este conteúdo requer uma assinatura ativa do plano{' '}
            <strong className={isVipRequired ? 'text-amber-400' : 'text-red-400'}>
              {isVipRequired ? 'VIP Master' : 'Premium'}
            </strong>{' '}
            para ser assistido em alta definição 4K.
          </p>

          {/* Benefits Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-left mb-6 bg-zinc-900/60 p-4 rounded-2xl border border-zinc-800">
            <div className="flex items-center gap-2 text-xs text-zinc-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>Resolução 4K Ultra HD & HDR</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-zinc-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>Zero anúncios e interrupções</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-zinc-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>Lançamentos antecipados</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-zinc-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>Galerias de fotos exclusivas</span>
            </div>
          </div>

          {/* CTAs */}
          <div className="space-y-2.5">
            <button
              onClick={handleSubscribeClick}
              className={`w-full py-3.5 px-6 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-xl ${
                isVipRequired
                  ? 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black shadow-amber-500/25'
                  : 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white shadow-red-600/25'
              }`}
            >
              <span>Desbloquear Agora via Mercado Pago</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={closePaywall}
              className="w-full py-2.5 text-xs text-zinc-400 hover:text-zinc-200 transition-colors"
            >
              Continuar Navegando
            </button>
          </div>

          {/* Trust Badge */}
          <div className="mt-4 flex items-center justify-center gap-2 text-[10px] text-zinc-500">
            <Shield className="w-3.5 h-3.5 text-emerald-400" />
            <span>Ativação instantânea via PIX ou Cartão • Cancele quando quiser</span>
          </div>
        </div>
      </div>
    </div>
  );
}
