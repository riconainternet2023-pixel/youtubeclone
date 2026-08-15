'use client';

import React from 'react';
import {
  CreditCard,
  DollarSign,
  TrendingUp,
  ArrowUpRight,
  Download,
  ShieldCheck,
  QrCode,
} from 'lucide-react';
import { MOCK_ADMIN_METRICS } from '@/lib/mockData';

export default function AdminFinancePage() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-16">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <span>Gestão Financeira & Mercado Pago</span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/30">
              GATEWAY ATIVO
            </span>
          </h1>
          <p className="text-xs text-zinc-400">
            Relatório de faturamento, transações PIX e cartões, conciliação e webhooks em tempo real.
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-3xl glass-panel border border-zinc-800">
          <span className="text-xs font-bold text-zinc-400">Faturamento Líquido (Mês)</span>
          <div className="text-2xl sm:text-3xl font-black text-white mt-2">
            R$ {MOCK_ADMIN_METRICS.totalRevenue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </div>
          <p className="text-[11px] text-emerald-400 font-semibold mt-1">
            Taxa média de aprovação: 98.4%
          </p>
        </div>

        <div className="p-5 rounded-3xl glass-panel border border-zinc-800">
          <span className="text-xs font-bold text-zinc-400">Transações PIX Aprovadas</span>
          <div className="text-2xl sm:text-3xl font-black text-emerald-400 mt-2">
            3.140 PIX
          </div>
          <p className="text-[11px] text-zinc-400 mt-1">
            64.2% da receita total
          </p>
        </div>

        <div className="p-5 rounded-3xl glass-panel border border-zinc-800">
          <span className="text-xs font-bold text-zinc-400">Cartões de Crédito / Recorrência</span>
          <div className="text-2xl sm:text-3xl font-black text-blue-400 mt-2">
            1.752 Assinaturas
          </div>
          <p className="text-[11px] text-zinc-400 mt-1">
            35.8% da receita total
          </p>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-white">Transações Recentes Mercado Pago</h3>
        <div className="overflow-x-auto rounded-3xl border border-zinc-800 bg-zinc-950">
          <table className="w-full text-left text-xs text-zinc-300">
            <thead className="bg-zinc-900 text-zinc-400 uppercase font-semibold text-[10px] border-b border-zinc-800">
              <tr>
                <th className="p-4">ID Mercado Pago</th>
                <th className="p-4">Usuário</th>
                <th className="p-4">Plano</th>
                <th className="p-4">Método</th>
                <th className="p-4">Valor</th>
                <th className="p-4">Data</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60 font-mono">
              <tr className="hover:bg-zinc-900/50">
                <td className="p-4 text-zinc-400">MP-984210982</td>
                <td className="p-4 font-sans font-bold text-white">Lucas Brandão</td>
                <td className="p-4 font-sans text-amber-400 font-bold">VIP Master</td>
                <td className="p-4 font-sans">PIX Instantâneo</td>
                <td className="p-4 text-white font-bold">R$ 59,90</td>
                <td className="p-4">15/08/2026 14:32</td>
                <td className="p-4 font-sans">
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
                    APROVADO
                  </span>
                </td>
              </tr>
              <tr className="hover:bg-zinc-900/50">
                <td className="p-4 text-zinc-400">MP-984210981</td>
                <td className="p-4 font-sans font-bold text-white">Mariana Duarte</td>
                <td className="p-4 font-sans text-red-400 font-bold">Premium</td>
                <td className="p-4 font-sans">Cartão Mastercard</td>
                <td className="p-4 text-white font-bold">R$ 29,90</td>
                <td className="p-4">15/08/2026 12:10</td>
                <td className="p-4 font-sans">
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
                    APROVADO
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
