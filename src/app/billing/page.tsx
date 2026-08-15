'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Crown,
  Sparkles,
  CreditCard,
  CheckCircle2,
  Calendar,
  AlertTriangle,
  Download,
  ShieldCheck,
  RefreshCw,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { MOCK_PLANS } from '@/lib/mockData';

export default function BillingPage() {
  const { user, setUserTier } = useAuth();
  const [showCancelModal, setShowCancelModal] = useState(false);

  const currentPlan =
    MOCK_PLANS.find((p) => p.tier === user?.tier) || MOCK_PLANS[0];

  const handleCancelSubscription = () => {
    setUserTier('FREE');
    setShowCancelModal(false);
  };

  return (
    <div className="w-full max-w-5xl mx-auto p-4 lg:p-8 space-y-8 pb-16">
      {/* Header */}
      <div className="border-b border-zinc-800 pb-4">
        <h1 className="text-2xl sm:text-3xl font-black text-white">Minha Assinatura & Faturamento</h1>
        <p className="text-xs sm:text-sm text-zinc-400">
          Gerencie seus planos ativos, histórico de pagamentos e faturas do Mercado Pago.
        </p>
      </div>

      {/* Current Plan Card */}
      <div className="p-6 sm:p-8 rounded-3xl glass-panel relative overflow-hidden border border-zinc-700/80 shadow-2xl">
        {/* Background Accent Glow */}
        <div className={`absolute -right-20 -top-20 w-64 h-64 rounded-full filter blur-3xl opacity-20 pointer-events-none ${
          user?.tier === 'VIP' ? 'bg-amber-500' : user?.tier === 'PREMIUM' ? 'bg-red-600' : 'bg-zinc-600'
        }`} />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                Status da Assinatura:
              </span>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-extrabold flex items-center gap-1 ${
                user?.tier === 'VIP'
                  ? 'bg-amber-500 text-black'
                  : user?.tier === 'PREMIUM'
                  ? 'bg-red-600 text-white'
                  : 'bg-zinc-800 text-zinc-400'
              }`}>
                {user?.tier === 'VIP' ? (
                  <>
                    <Crown className="w-3.5 h-3.5 fill-black" />
                    <span>ATIVO (VIP MASTER)</span>
                  </>
                ) : user?.tier === 'PREMIUM' ? (
                  <>
                    <Sparkles className="w-3.5 h-3.5 fill-white" />
                    <span>ATIVO (PREMIUM)</span>
                  </>
                ) : (
                  <span>GRATUITO</span>
                )}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-white">{currentPlan.name}</h2>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-lg">{currentPlan.description}</p>

            <div className="flex items-center gap-4 text-xs text-zinc-400 pt-2">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                <span>Próxima renovação: <strong>15 de Setembro de 2026</strong></span>
              </span>
              <span>•</span>
              <span>Valor: <strong>R$ {currentPlan.price.toFixed(2)}/mês</strong></span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row md:flex-col gap-2 w-full md:w-auto">
            <Link
              href="/plans"
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-extrabold text-xs text-center shadow-lg shadow-amber-500/20 transition-all"
            >
              Fazer Upgrade de Plano
            </Link>

            {user?.tier !== 'FREE' && (
              <button
                onClick={() => setShowCancelModal(true)}
                className="px-6 py-2.5 rounded-2xl bg-zinc-800/80 hover:bg-red-500/10 hover:text-red-400 text-zinc-400 font-semibold text-xs border border-zinc-700 transition-colors"
              >
                Cancelar Assinatura
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Payment History Table */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-blue-400" />
          <span>Histórico de Faturas & Pagamentos (Mercado Pago)</span>
        </h3>

        <div className="overflow-x-auto rounded-2xl border border-zinc-800 bg-zinc-900/40">
          <table className="w-full text-left text-xs text-zinc-300">
            <thead className="bg-zinc-900 text-zinc-400 uppercase font-semibold text-[10px] border-b border-zinc-800">
              <tr>
                <th className="p-4">Data</th>
                <th className="p-4">Descrição</th>
                <th className="p-4">Método</th>
                <th className="p-4">Valor</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Comprovante</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              <tr>
                <td className="p-4 font-mono">15/08/2026</td>
                <td className="p-4 font-semibold text-white">Assinatura CineFlow VIP Master</td>
                <td className="p-4">PIX Instantâneo</td>
                <td className="p-4 font-bold text-white">R$ 59,90</td>
                <td className="p-4">
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-bold text-[10px]">
                    APROVADO
                  </span>
                </td>
                <td className="p-4 text-right">
                  <button className="text-blue-400 hover:text-blue-300 flex items-center gap-1 ml-auto font-semibold">
                    <Download className="w-3.5 h-3.5" /> PDF
                  </button>
                </td>
              </tr>
              <tr>
                <td className="p-4 font-mono">15/07/2026</td>
                <td className="p-4 font-semibold text-white">Assinatura CineFlow Premium</td>
                <td className="p-4">Cartão Mastercard **** 4892</td>
                <td className="p-4 font-bold text-white">R$ 29,90</td>
                <td className="p-4">
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-bold text-[10px]">
                    APROVADO
                  </span>
                </td>
                <td className="p-4 text-right">
                  <button className="text-blue-400 hover:text-blue-300 flex items-center gap-1 ml-auto font-semibold">
                    <Download className="w-3.5 h-3.5" /> PDF
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Cancel Confirmation Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
          <div className="w-full max-w-md p-6 sm:p-8 rounded-3xl glass-modal border border-zinc-700 text-center space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-red-600/20 text-red-500 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-7 h-7" />
            </div>

            <h3 className="text-xl font-bold text-white">Tem certeza que deseja cancelar?</h3>
            <p className="text-xs text-zinc-400">
              Você perderá o acesso imediato aos vídeos 4K exclusivos, estreias e ensaios VIP.
            </p>

            <div className="space-y-2 pt-2">
              <button
                onClick={handleCancelSubscription}
                className="w-full py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-lg transition-colors"
              >
                Confirmar Cancelamento
              </button>
              <button
                onClick={() => setShowCancelModal(false)}
                className="w-full py-2.5 text-xs text-zinc-400 hover:text-zinc-200"
              >
                Manter Minha Assinatura
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
