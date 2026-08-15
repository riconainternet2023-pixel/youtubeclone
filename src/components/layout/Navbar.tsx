'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Film,
  Search,
  Flame,
  Crown,
  Sparkles,
  SlidersHorizontal,
  Bell,
  User,
  Shield,
  LogOut,
  ChevronDown,
  Compass,
  Layers,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { MOCK_VIDEOS } from '@/lib/mockData';

export function Navbar() {
  const router = useRouter();
  const { user, logout, setUserTier, setUserRole, isAdmin, isVIP, isPremium } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchSuggestions, setShowSearchSuggestions] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showTierSwitcher, setShowTierSwitcher] = useState(false);

  const filteredSuggestions = searchQuery.trim()
    ? MOCK_VIDEOS.filter((v) => v.title.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 5)
    : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setShowSearchSuggestions(false);
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full glass-navbar px-4 lg:px-8 py-3.5 flex items-center justify-between transition-all">
      {/* Brand / Logo */}
      <div className="flex items-center gap-6">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-red-600 to-red-500 flex items-center justify-center shadow-lg shadow-red-600/30 group-hover:scale-105 transition-transform">
            <Film className="w-5 h-5 text-white" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-black tracking-wider text-white">CINE<span className="text-red-500">FLOW</span></span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-red-500/20 text-red-400 font-bold border border-red-500/30">PRO</span>
            </div>
            <span className="text-[9px] uppercase tracking-widest text-zinc-400 -mt-1">Streaming & VIP</span>
          </div>
        </Link>

        {/* Primary Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2 text-sm font-medium">
          <Link
            href="/"
            className="px-3 py-1.5 rounded-lg text-zinc-300 hover:text-white hover:bg-white/5 transition-colors"
          >
            Início
          </Link>
          <Link
            href="/shorts"
            className="px-3 py-1.5 rounded-lg text-zinc-300 hover:text-white hover:bg-white/5 flex items-center gap-1.5 transition-colors"
          >
            <Flame className="w-4 h-4 text-orange-500" />
            <span>Shorts</span>
          </Link>
          <Link
            href="/channels"
            className="px-3 py-1.5 rounded-lg text-zinc-300 hover:text-white hover:bg-white/5 flex items-center gap-1.5 transition-colors"
          >
            <Compass className="w-4 h-4 text-blue-400" />
            <span>Canais</span>
          </Link>
          <Link
            href="/galleries"
            className="px-3 py-1.5 rounded-lg text-zinc-300 hover:text-white hover:bg-white/5 flex items-center gap-1.5 transition-colors"
          >
            <Layers className="w-4 h-4 text-purple-400" />
            <span>Galerias</span>
          </Link>
          <Link
            href="/plans"
            className="px-3 py-1.5 rounded-lg text-amber-400 hover:text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 flex items-center gap-1.5 transition-colors"
          >
            <Crown className="w-4 h-4 text-amber-400" />
            <span>Seja VIP</span>
          </Link>
        </nav>
      </div>

      {/* Center: Search Bar with Autocomplete */}
      <div className="relative flex-1 max-w-md mx-4 hidden sm:block">
        <form onSubmit={handleSearchSubmit} className="relative">
          <input
            type="text"
            placeholder="Buscar vídeos 4K, canais oficiais, ensaios VIP..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowSearchSuggestions(true);
            }}
            onFocus={() => setShowSearchSuggestions(true)}
            className="w-full bg-zinc-900/90 border border-zinc-700/60 rounded-full pl-11 pr-12 py-2 text-xs lg:text-sm text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-red-500/80 focus:ring-1 focus:ring-red-500/40 transition-all shadow-inner"
          />
          <Search className="w-4 h-4 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <button
            type="submit"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-full bg-zinc-800 hover:bg-red-600 text-zinc-300 hover:text-white text-xs font-semibold transition-colors"
          >
            Ir
          </button>
        </form>

        {/* Autocomplete dropdown */}
        {showSearchSuggestions && filteredSuggestions.length > 0 && (
          <div className="absolute left-0 right-0 top-full mt-2 bg-zinc-900/95 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden z-50 p-2 backdrop-blur-xl">
            <div className="text-[11px] font-semibold text-zinc-400 px-3 py-1 uppercase tracking-wider">
              Sugestões em tempo real
            </div>
            {filteredSuggestions.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setSearchQuery(item.title);
                  setShowSearchSuggestions(false);
                  router.push(`/watch/${item.slug}`);
                }}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-zinc-800/80 text-left transition-colors group"
              >
                <img
                  src={item.thumbnailUrl}
                  alt={item.title}
                  className="w-12 h-7 object-cover rounded-md flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-medium text-zinc-200 group-hover:text-white truncate">
                    {item.title}
                  </div>
                  <div className="text-[10px] text-zinc-500 flex items-center gap-2">
                    <span>{item.channel.name}</span>
                    {item.accessLevel === 'VIP' && (
                      <span className="text-amber-400 font-bold">VIP</span>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Right Side: Tier Badges, Notifications, Admin Button & Profile */}
      <div className="flex items-center gap-3">
        {/* Tier Simulator Pill (For test & preview) */}
        <div className="relative">
          <button
            onClick={() => setShowTierSwitcher(!showTierSwitcher)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-zinc-900 border border-zinc-700/70 hover:border-zinc-500 transition-all text-zinc-300"
            title="Clique para alternar o nível do usuário e testar as permissões"
          >
            {user?.tier === 'VIP' ? (
              <>
                <Crown className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-amber-400">VIP Master</span>
              </>
            ) : user?.tier === 'PREMIUM' ? (
              <>
                <Sparkles className="w-3.5 h-3.5 text-red-400" />
                <span className="text-red-400">Premium</span>
              </>
            ) : (
              <>
                <User className="w-3.5 h-3.5 text-zinc-400" />
                <span>Visitante</span>
              </>
            )}
            <SlidersHorizontal className="w-3 h-3 text-zinc-500 ml-0.5" />
          </button>

          {/* Tier Switcher Dropdown */}
          {showTierSwitcher && (
            <div className="absolute right-0 top-full mt-2 w-52 bg-zinc-900/95 border border-zinc-800 rounded-2xl shadow-2xl p-2 z-50 backdrop-blur-xl">
              <div className="text-[11px] font-bold text-zinc-400 px-3 py-1.5 uppercase tracking-wider border-b border-zinc-800">
                Simular Nível de Acesso
              </div>
              <button
                onClick={() => {
                  setUserTier('VIP');
                  setShowTierSwitcher(false);
                }}
                className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs hover:bg-amber-500/10 text-amber-400 font-semibold"
              >
                <div className="flex items-center gap-2">
                  <Crown className="w-4 h-4" />
                  <span>VIP Master</span>
                </div>
                {user?.tier === 'VIP' && <span className="text-xs">✓</span>}
              </button>
              <button
                onClick={() => {
                  setUserTier('PREMIUM');
                  setShowTierSwitcher(false);
                }}
                className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs hover:bg-red-500/10 text-red-400 font-semibold"
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  <span>Premium</span>
                </div>
                {user?.tier === 'PREMIUM' && <span className="text-xs">✓</span>}
              </button>
              <button
                onClick={() => {
                  setUserTier('FREE');
                  setShowTierSwitcher(false);
                }}
                className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs hover:bg-zinc-800 text-zinc-300 font-semibold"
              >
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <span>Gratuito / Visitante</span>
                </div>
                {user?.tier === 'FREE' && <span className="text-xs">✓</span>}
              </button>
            </div>
          )}
        </div>

        {/* Admin Shortcut Button */}
        {isAdmin && (
          <Link
            href="/admin"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold border border-zinc-700 transition-colors"
          >
            <Shield className="w-3.5 h-3.5 text-red-500" />
            <span className="hidden sm:inline">Admin Supremo</span>
          </Link>
        )}

        {/* User Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowUserDropdown(!showUserDropdown)}
            className="flex items-center gap-2 p-1 rounded-full hover:ring-2 hover:ring-zinc-700 transition-all"
          >
            <img
              src={user?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'}
              alt={user?.name || 'User'}
              className="w-8 h-8 rounded-full object-cover border border-zinc-700"
            />
            <ChevronDown className="w-3.5 h-3.5 text-zinc-400 hidden sm:block" />
          </button>

          {showUserDropdown && (
            <div className="absolute right-0 top-full mt-2 w-64 bg-zinc-900/95 border border-zinc-800 rounded-2xl shadow-2xl p-2 z-50 backdrop-blur-xl">
              <div className="px-3 py-2 border-b border-zinc-800">
                <p className="text-sm font-semibold text-white truncate">{user?.name}</p>
                <p className="text-xs text-zinc-400 truncate">{user?.email}</p>
                <div className="mt-2 flex items-center gap-1.5">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    user?.tier === 'VIP'
                      ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                      : user?.tier === 'PREMIUM'
                      ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                      : 'bg-zinc-800 text-zinc-400'
                  }`}>
                    {user?.tier === 'VIP' ? '★ VIP MASTER' : user?.tier === 'PREMIUM' ? '✦ PREMIUM' : 'GRATUITO'}
                  </span>
                  {user?.role === 'ADMIN' && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30">
                      ADMIN
                    </span>
                  )}
                </div>
              </div>

              <div className="py-1">
                <Link
                  href="/admin"
                  onClick={() => setShowUserDropdown(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-zinc-200 hover:bg-zinc-800 transition-colors"
                >
                  <Shield className="w-4 h-4 text-red-500" />
                  <span>Painel Administrativo</span>
                </Link>
                <Link
                  href="/billing"
                  onClick={() => setShowUserDropdown(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-zinc-200 hover:bg-zinc-800 transition-colors"
                >
                  <Crown className="w-4 h-4 text-amber-400" />
                  <span>Minha Assinatura & Faturas</span>
                </Link>
                <Link
                  href="/favorites"
                  onClick={() => setShowUserDropdown(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-zinc-200 hover:bg-zinc-800 transition-colors"
                >
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  <span>Meus Favoritos</span>
                </Link>
              </div>

              <div className="pt-1 border-t border-zinc-800">
                <button
                  onClick={() => {
                    logout();
                    setShowUserDropdown(false);
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-red-400 hover:bg-red-500/10 transition-colors text-left"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sair da Conta</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
