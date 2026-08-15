'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  UploadCloud,
  Film,
  Compass,
  Users,
  CreditCard,
  Megaphone,
  Settings,
  Shield,
  Layers,
  ArrowLeft,
  Crown,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user } = useAuth();

  const navItems = [
    { label: 'Visão Geral & Métricas', href: '/admin', icon: LayoutDashboard },
    { label: 'Upload Wasabi S3', href: '/admin/upload', icon: UploadCloud, highlight: true },
    { label: 'Biblioteca de Mídia', href: '/admin/media', icon: Film },
    { label: 'Gestão de Canais', href: '/admin/channels', icon: Compass },
    { label: 'Gestão de Usuários', href: '/admin/users', icon: Users },
    { label: 'Financeiro Mercado Pago', href: '/admin/finance', icon: CreditCard },
    { label: 'Rede de Anúncios', href: '/admin/ads', icon: Megaphone },
    { label: 'Configurações No-Code', href: '/admin/settings', icon: Settings },
  ];

  return (
    <div className="w-full flex-1 flex flex-col min-h-screen bg-[#060608]">
      {/* Admin Top Status Bar */}
      <div className="w-full bg-zinc-950 border-b border-zinc-800/80 px-4 lg:px-8 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Voltar ao Streaming</span>
          </Link>

          <div className="h-4 w-[1px] bg-zinc-800" />

          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span className="text-xs font-bold text-white">Painel Administrativo Supremo</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded bg-red-600/20 text-red-400 border border-red-500/30 font-bold">
              ROOT ADMIN
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <div className="hidden sm:flex items-center gap-2 text-zinc-400">
            <span>Wasabi:</span>
            <span className="text-emerald-400 font-bold">1.84 TB Utilizados</span>
          </div>

          <Link
            href="/admin/upload"
            className="px-3.5 py-1.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-lg shadow-red-600/20 flex items-center gap-1.5 transition-all"
          >
            <UploadCloud className="w-3.5 h-3.5" />
            <span>Novo Upload</span>
          </Link>
        </div>
      </div>

      {/* Admin Workspace */}
      <div className="flex-1 flex">
        {/* Admin Sidebar Navigation */}
        <aside className="w-64 flex-shrink-0 bg-zinc-950/70 border-r border-zinc-800/80 p-3 space-y-1 hidden md:block">
          <div className="px-3 py-2 text-[10px] font-extrabold uppercase tracking-wider text-zinc-500">
            Controle & Gestão
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-red-600 text-white shadow-lg shadow-red-600/25'
                    : item.highlight
                    ? 'text-amber-400 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30'
                    : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span>{item.label}</span>
                </div>
                {item.highlight && !isActive && (
                  <span className="text-[9px] px-1.5 py-0.2 rounded bg-amber-500 text-black font-extrabold">
                    S3
                  </span>
                )}
              </Link>
            );
          })}
        </aside>

        {/* Main Admin Page Content */}
        <div className="flex-1 min-w-0 p-4 lg:p-8 overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
}
