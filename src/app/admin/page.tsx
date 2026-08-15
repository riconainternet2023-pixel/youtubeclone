'use client';

import React from 'react';
import Link from 'next/link';
import {
  DollarSign,
  Users,
  Eye,
  HardDrive,
  TrendingUp,
  UploadCloud,
  Crown,
  Sparkles,
  Film,
  ArrowUpRight,
} from 'lucide-react';
import { MOCK_ADMIN_METRICS, MOCK_VIDEOS } from '@/lib/mockData';

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">Dashboard Geral</h1>
          <p className="text-xs text-zinc-400">
            Acompanhamento em tempo real de receita, assinantes VIP, streaming e armazenamento Wasabi.
          </p>
        </div>

        <Link
          href="/admin/upload"
          className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white font-bold text-xs shadow-xl shadow-red-600/30 flex items-center gap-2 self-start sm:self-auto transition-all"
        >
          <UploadCloud className="w-4 h-4" />
          <span>Fazer Upload em Massa</span>
        </Link>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Revenue */}
        <div className="p-5 rounded-3xl glass-panel relative overflow-hidden border border-zinc-800">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-zinc-400">Receita Total (Mês)</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl sm:text-3xl font-black text-white">
              R$ {MOCK_ADMIN_METRICS.totalRevenue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </div>
            <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-semibold mt-1">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+{MOCK_ADMIN_METRICS.monthlyRevenueGrowth}% vs mês anterior</span>
            </div>
          </div>
        </div>

        {/* VIP & Premium Subscribers */}
        <div className="p-5 rounded-3xl glass-panel relative overflow-hidden border border-zinc-800">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-zinc-400">Assinantes Ativos</span>
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <Crown className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl sm:text-3xl font-black text-white">
              {MOCK_ADMIN_METRICS.totalSubscribers.toLocaleString()}
            </div>
            <div className="text-[11px] text-zinc-400 mt-1">
              <strong className="text-amber-400">{MOCK_ADMIN_METRICS.vipSubscribers} VIP</strong> • {MOCK_ADMIN_METRICS.premiumSubscribers} Premium
            </div>
          </div>
        </div>

        {/* Total Views */}
        <div className="p-5 rounded-3xl glass-panel relative overflow-hidden border border-zinc-800">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-zinc-400">Visualizações de Vídeo</span>
            <div className="w-9 h-9 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center">
              <Eye className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl sm:text-3xl font-black text-white">
              {(MOCK_ADMIN_METRICS.totalViews / 1000000).toFixed(2)}M
            </div>
            <div className="text-[11px] text-zinc-400 mt-1">
              Retenção média: <strong className="text-zinc-200">82%</strong>
            </div>
          </div>
        </div>

        {/* Wasabi S3 Storage */}
        <div className="p-5 rounded-3xl glass-panel relative overflow-hidden border border-zinc-800">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-zinc-400">Armazenamento Wasabi</span>
            <div className="w-9 h-9 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center">
              <HardDrive className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl sm:text-3xl font-black text-white">
              {MOCK_ADMIN_METRICS.storageUsedTb} TB
            </div>
            <div className="text-[11px] text-zinc-400 mt-1">
              Vídeos: {MOCK_ADMIN_METRICS.videoStorageTb} TB • Fotos: {MOCK_ADMIN_METRICS.photoStorageGb} GB
            </div>
          </div>
        </div>
      </div>

      {/* Analytics Chart & Storage Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue & Growth Evolution */}
        <div className="lg:col-span-2 p-6 rounded-3xl glass-panel border border-zinc-800 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-white">Evolução Mensal de Receita (R$)</h3>
              <p className="text-xs text-zinc-400">Assinaturas PIX e Cartão Mercado Pago</p>
            </div>
            <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-xl border border-emerald-500/20">
              Crescimento Contínuo
            </span>
          </div>

          {/* Bar / Chart Representation */}
          <div className="h-56 flex items-end justify-between gap-3 pt-6 pb-2 px-2">
            {MOCK_ADMIN_METRICS.chartData.map((item) => {
              const maxVal = 200000;
              const heightPercent = (item.receita / maxVal) * 100;
              return (
                <div key={item.month} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                  <div className="text-[10px] font-mono text-zinc-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    {(item.receita / 1000).toFixed(0)}k
                  </div>
                  <div
                    className="w-full bg-gradient-to-t from-red-600 to-amber-500 rounded-xl group-hover:brightness-125 transition-all shadow-lg"
                    style={{ height: `${heightPercent}%` }}
                  />
                  <span className="text-xs font-bold text-zinc-400 group-hover:text-white">
                    {item.month}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Storage Health & Breakdown */}
        <div className="p-6 rounded-3xl glass-panel border border-zinc-800 space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-white">Wasabi S3 Storage</h3>
            <p className="text-xs text-zinc-400">Distribuição do espaço em disco</p>

            <div className="mt-6 space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-zinc-300 font-semibold">Vídeos 4K & HLS (.m3u8)</span>
                  <span className="font-bold text-white">1.52 TB (82%)</span>
                </div>
                <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-red-500 h-full rounded-full" style={{ width: '82%' }} />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-zinc-300 font-semibold">Fotos & Galerias WebP</span>
                  <span className="font-bold text-white">320 GB (17%)</span>
                </div>
                <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-purple-500 h-full rounded-full" style={{ width: '17%' }} />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-zinc-300 font-semibold">Thumbnails & Metadados</span>
                  <span className="font-bold text-white">12 GB (1%)</span>
                </div>
                <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full rounded-full" style={{ width: '1%' }} />
                </div>
              </div>
            </div>
          </div>

          <Link
            href="/admin/upload"
            className="w-full py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-bold text-center block transition-colors border border-zinc-700"
          >
            Gerenciar Armazenamento
          </Link>
        </div>
      </div>

      {/* Recent Videos & Content Quick Management */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Film className="w-5 h-5 text-red-500" />
            <span>Últimos Vídeos Publicados</span>
          </h3>
          <Link
            href="/admin/media"
            className="text-xs font-semibold text-red-400 hover:text-red-300 flex items-center gap-1"
          >
            <span>Ver todos</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-zinc-800 bg-zinc-900/40">
          <table className="w-full text-left text-xs text-zinc-300">
            <thead className="bg-zinc-900 text-zinc-400 uppercase font-semibold text-[10px] border-b border-zinc-800">
              <tr>
                <th className="p-4">Vídeo</th>
                <th className="p-4">Canal</th>
                <th className="p-4">Nível</th>
                <th className="p-4">Duração</th>
                <th className="p-4">Visualizações</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {MOCK_VIDEOS.slice(0, 4).map((v) => (
                <tr key={v.id} className="hover:bg-zinc-850/50">
                  <td className="p-4 flex items-center gap-3">
                    <img src={v.thumbnailUrl} alt="" className="w-12 h-7 object-cover rounded-lg" />
                    <span className="font-bold text-white truncate max-w-xs">{v.title}</span>
                  </td>
                  <td className="p-4">{v.channel.name}</td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                      v.accessLevel === 'VIP'
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                        : v.accessLevel === 'PREMIUM'
                        ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                        : 'bg-zinc-800 text-zinc-400'
                    }`}>
                      {v.accessLevel}
                    </span>
                  </td>
                  <td className="p-4">{v.durationFormatted}</td>
                  <td className="p-4 font-mono">{v.viewsCount.toLocaleString()}</td>
                  <td className="p-4">
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-bold text-[10px]">
                      PUBLICADO
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
