'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Flame,
  Crown,
  Compass,
  Layers,
  History,
  Clock,
  ThumbsUp,
  Bookmark,
  Shield,
  Sparkles,
  Tv,
} from 'lucide-react';
import { MOCK_CHANNELS } from '@/lib/mockData';
import { useAuth } from '@/context/AuthContext';

export function Sidebar() {
  const pathname = usePathname();
  const { user, isAdmin } = useAuth();

  const mainLinks = [
    { label: 'Início', href: '/', icon: Home },
    { label: 'Shorts', href: '/shorts', icon: Flame, badge: 'Hot' },
    { label: 'Canais Oficiais', href: '/channels', icon: Compass },
    { label: 'Galerias VIP', href: '/galleries', icon: Layers, isVip: true },
  ];

  const libraryLinks = [
    { label: 'Histórico', href: '/history', icon: History },
    { label: 'Favoritos', href: '/favorites', icon: Bookmark },
    { label: 'Assistir Depois', href: '/history', icon: Clock },
  ];

  return (
    <aside className="w-60 flex-shrink-0 hidden md:flex flex-col justify-between p-3 border-r border-zinc-800/60 bg-[#09090d]/60 backdrop-blur-md min-h-[calc(100vh-65px)]">
      <div className="space-y-6">
        {/* Main Navigation */}
        <div className="space-y-1">
          {mainLinks.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-red-600/15 text-red-500 border border-red-500/20'
                    : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-850 hover:bg-zinc-800/40'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-red-500' : 'text-zinc-400'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-orange-500/20 text-orange-400 font-bold border border-orange-500/30">
                    {item.badge}
                  </span>
                )}
                {item.isVip && (
                  <Crown className="w-3.5 h-3.5 text-amber-400" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Library Section */}
        <div>
          <div className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider px-3.5 mb-2">
            Minha Biblioteca
          </div>
          <div className="space-y-1">
            {libraryLinks.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-zinc-800 text-white'
                      : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/40'
                  }`}
                >
                  <Icon className="w-4 h-4 text-zinc-400" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Subscribed Official Channels */}
        <div>
          <div className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider px-3.5 mb-2">
            Canais Oficiais
          </div>
          <div className="space-y-1">
            {MOCK_CHANNELS.slice(0, 4).map((channel) => (
              <Link
                key={channel.id}
                href={`/channel/${channel.slug}`}
                className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs text-zinc-300 hover:text-white hover:bg-zinc-800/40 transition-all group"
              >
                <img
                  src={channel.avatarUrl}
                  alt={channel.name}
                  className="w-5 h-5 rounded-full object-cover border border-zinc-700"
                />
                <span className="truncate flex-1 font-medium">{channel.name}</span>
                {channel.isVerified && (
                  <Sparkles className="w-3 h-3 text-red-500 flex-shrink-0" />
                )}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* VIP Master Callout at bottom */}
      <div className="mt-6 p-3.5 rounded-2xl bg-gradient-to-br from-amber-500/15 via-zinc-900 to-zinc-900 border border-amber-500/30">
        <div className="flex items-center gap-2 mb-1.5">
          <Crown className="w-4 h-4 text-amber-400 animate-pulse" />
          <span className="text-xs font-bold text-amber-400 tracking-wide uppercase">CineFlow VIP</span>
        </div>
        <p className="text-[11px] text-zinc-400 leading-snug mb-3">
          Desbloqueie filmes 4K, galerias exclusivas e estreias antecipadas.
        </p>
        <Link
          href="/plans"
          className="block w-full py-1.5 text-center text-xs font-bold rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black shadow-lg shadow-amber-500/20 transition-all"
        >
          Assinar Agora
        </Link>
      </div>
    </aside>
  );
}
