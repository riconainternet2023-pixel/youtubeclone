'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Play,
  Crown,
  Sparkles,
  Flame,
  Plus,
  Compass,
  Layers,
  ChevronRight,
  Tv,
  Film,
  TrendingUp,
} from 'lucide-react';
import {
  MOCK_VIDEOS,
  MOCK_SHORTS,
  MOCK_CHANNELS,
  MOCK_GALLERIES,
} from '@/lib/mockData';
import { VideoCard } from '@/components/cards/VideoCard';
import { ShortCard } from '@/components/cards/ShortCard';
import { ChannelCard } from '@/components/cards/ChannelCard';
import { GalleryCard } from '@/components/cards/GalleryCard';
import { useAuth } from '@/context/AuthContext';
import { usePaywall } from '@/context/PaywallContext';

export default function HomePage() {
  const router = useRouter();
  const { user, isVIP } = useAuth();
  const { openPaywall } = usePaywall();

  const heroVideo = MOCK_VIDEOS[0]; // Aetheria 4K
  const trendingVideos = MOCK_VIDEOS.slice(0, 4);
  const vipVideos = MOCK_VIDEOS.filter((v) => v.accessLevel === 'VIP');
  const premiumVideos = MOCK_VIDEOS.filter((v) => v.accessLevel === 'PREMIUM');
  const publicVideos = MOCK_VIDEOS.filter((v) => v.accessLevel === 'PUBLIC');

  const handleHeroPlay = () => {
    if (!isVIP) {
      openPaywall({
        requiredTier: 'VIP',
        title: heroVideo.title,
        thumbnailUrl: heroVideo.thumbnailUrl,
        itemType: 'video',
      });
    } else {
      router.push(`/watch/${heroVideo.slug}`);
    }
  };

  return (
    <div className="w-full flex flex-col space-y-10 pb-16">
      {/* 1. HERO SHOWCASE BANNER */}
      <section className="relative w-full min-h-[480px] lg:min-h-[560px] flex items-end p-6 lg:p-12 overflow-hidden bg-black">
        {/* Background Image / Video Backdrop with Blur Mask */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroVideo.thumbnailUrl}
            alt=""
            className="w-full h-full object-cover object-center scale-105 filter brightness-75"
          />
          {/* Gradient Vignette Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070709] via-[#070709]/40 to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-3xl space-y-4">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-amber-500/20 to-amber-500/10 border border-amber-500/40 text-amber-400 text-xs font-extrabold tracking-wider shadow-lg">
            <Crown className="w-3.5 h-3.5 fill-amber-400" />
            <span>LANÇAMENTO EXCLUSIVO VIP MASTER</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight drop-shadow-2xl">
            {heroVideo.title}
          </h1>

          <p className="text-xs sm:text-sm lg:text-base text-zinc-300 line-clamp-3 max-w-2xl leading-relaxed drop-shadow">
            {heroVideo.description}
          </p>

          {/* Metadata Pill */}
          <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-300 pt-1">
            <span className="px-2 py-0.5 rounded bg-amber-500 text-black font-extrabold">4K ULTRA HD</span>
            <span className="px-2 py-0.5 rounded bg-zinc-800/80 text-zinc-300 font-semibold">2h 00m</span>
            <span>•</span>
            <span>{heroVideo.channel.name}</span>
            <span>•</span>
            <span className="text-emerald-400 font-bold">99% de aprovação</span>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-3">
            <button
              onClick={handleHeroPlay}
              className="px-6 sm:px-8 py-3.5 rounded-2xl bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white font-black text-sm flex items-center gap-2.5 shadow-xl shadow-red-600/30 hover:scale-105 transition-all"
            >
              <Play className="w-5 h-5 fill-white" />
              <span>Começar Agora</span>
            </button>

            {!isVIP && (
              <Link
                href="/plans"
                className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-extrabold text-sm flex items-center gap-2 shadow-xl shadow-amber-500/20 hover:scale-105 transition-all"
              >
                <Crown className="w-4 h-4 fill-black" />
                <span>Assinar VIP Master</span>
              </Link>
            )}

            <Link
              href={`/channel/${heroVideo.channel.slug}`}
              className="px-4 py-3.5 rounded-2xl bg-zinc-900/80 hover:bg-zinc-800 text-zinc-200 border border-zinc-700/80 font-semibold text-xs transition-colors"
            >
              Sobre a Produção
            </Link>
          </div>
        </div>
      </section>

      {/* 2. SECTION: EM ALTA (TRENDING) */}
      <section className="px-4 lg:px-8 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-orange-500/20 text-orange-500 flex items-center justify-center">
              <Flame className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-white">Em Alta Agora</h2>
              <p className="text-xs text-zinc-400">Os vídeos mais assistidos nas últimas 24 horas</p>
            </div>
          </div>

          <Link
            href="/search?sort=views"
            className="text-xs font-semibold text-zinc-400 hover:text-red-500 flex items-center gap-1 transition-colors"
          >
            <span>Ver todos</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {trendingVideos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </section>

      {/* 3. SECTION: SHORTS & BASTIDORES */}
      <section className="px-4 lg:px-8 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-red-600/20 text-red-500 flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-white">Shorts & Bastidores</h2>
              <p className="text-xs text-zinc-400">Vídeos curtos, prévias e bastidores dinâmicos</p>
            </div>
          </div>

          <Link
            href="/shorts"
            className="text-xs font-semibold text-zinc-400 hover:text-red-500 flex items-center gap-1 transition-colors"
          >
            <span>Abrir feed completo</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-4 custom-scrollbar">
          {MOCK_SHORTS.map((short) => (
            <ShortCard key={short.id} short={short} />
          ))}
        </div>
      </section>

      {/* 4. SECTION: CONTEÚDO VIP EXCLUSIVO */}
      <section className="px-4 lg:px-8 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <Crown className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                <span>Catálogo VIP Master 4K</span>
                <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-amber-500 text-black">
                  EXCLUSIVO
                </span>
              </h2>
              <p className="text-xs text-zinc-400">Acesso antecipado e masterização 4K Dolby Vision</p>
            </div>
          </div>

          <Link
            href="/plans"
            className="text-xs font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1 transition-colors"
          >
            <span>Benefícios VIP</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {vipVideos.concat(vipVideos).slice(0, 3).map((video, idx) => (
            <VideoCard key={`${video.id}-${idx}`} video={video} />
          ))}
        </div>
      </section>

      {/* 5. SECTION: GALERIAS DE FOTOS VIP */}
      <section className="px-4 lg:px-8 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-white">Ensaios Fotográficos & Galerias 4K</h2>
              <p className="text-xs text-zinc-400">Sessões fotográficas em altíssima resolução</p>
            </div>
          </div>

          <Link
            href="/galleries"
            className="text-xs font-semibold text-zinc-400 hover:text-purple-400 flex items-center gap-1 transition-colors"
          >
            <span>Ver todas as galerias</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {MOCK_GALLERIES.map((gal) => (
            <GalleryCard key={gal.id} gallery={gal} />
          ))}
        </div>
      </section>

      {/* 6. SECTION: CANAIS OFICIAIS */}
      <section className="px-4 lg:px-8 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center">
              <Compass className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-white">Canais Oficiais Verificados</h2>
              <p className="text-xs text-zinc-400">Canais oficiais de produções originais e estúdios</p>
            </div>
          </div>

          <Link
            href="/channels"
            className="text-xs font-semibold text-zinc-400 hover:text-blue-400 flex items-center gap-1 transition-colors"
          >
            <span>Explorar canais</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {MOCK_CHANNELS.map((channel) => (
            <ChannelCard key={channel.id} channel={channel} />
          ))}
        </div>
      </section>

      {/* 7. SECTION: SÉRIES & PRODUÇÕES PREMIUM */}
      <section className="px-4 lg:px-8 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-red-600/20 text-red-500 flex items-center justify-center">
              <Tv className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-white">Produções Originais & Séries</h2>
              <p className="text-xs text-zinc-400">Séries completas e longas-metragens</p>
            </div>
          </div>

          <Link
            href="/search?category=series"
            className="text-xs font-semibold text-zinc-400 hover:text-red-500 flex items-center gap-1 transition-colors"
          >
            <span>Ver catálogo</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {premiumVideos.concat(publicVideos).slice(0, 4).map((video, idx) => (
            <VideoCard key={`prem-${video.id}-${idx}`} video={video} />
          ))}
        </div>
      </section>
    </div>
  );
}
