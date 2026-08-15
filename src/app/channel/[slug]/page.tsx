'use client';

import React, { useState, use } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Play,
  Film,
  Flame,
  Layers,
  Info,
  Check,
  Crown,
  Bell,
  Share2,
} from 'lucide-react';
import { MOCK_CHANNELS, MOCK_VIDEOS, MOCK_SHORTS, MOCK_GALLERIES } from '@/lib/mockData';
import { VideoCard } from '@/components/cards/VideoCard';
import { ShortCard } from '@/components/cards/ShortCard';
import { GalleryCard } from '@/components/cards/GalleryCard';

export default function ChannelDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const [activeTab, setActiveTab] = useState<'inicio' | 'videos' | 'shorts' | 'galerias' | 'sobre'>('inicio');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const channel = MOCK_CHANNELS.find((c) => c.slug === resolvedParams.slug) || MOCK_CHANNELS[0];
  const channelVideos = MOCK_VIDEOS.filter((v) => v.channel.id === channel.id || v.channel.slug === channel.slug);
  const channelShorts = MOCK_SHORTS.filter((s) => s.channel.name.includes(channel.name.split(' ')[0]));
  const channelGalleries = MOCK_GALLERIES.filter((g) => g.channel.name.includes(channel.name.split(' ')[0]));

  const featuredVideo = channelVideos[0] || MOCK_VIDEOS[0];

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6 pb-16">
      {/* 1. CHANNEL BANNER */}
      <div className="relative h-44 sm:h-64 lg:h-72 w-full overflow-hidden bg-zinc-950">
        <img
          src={channel.bannerUrl}
          alt=""
          className="w-full h-full object-cover object-center filter brightness-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-transparent" />
      </div>

      {/* 2. CHANNEL HEADER & AVATAR */}
      <div className="px-4 lg:px-8 -mt-16 sm:-mt-20 relative z-10 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <img
            src={channel.avatarUrl}
            alt={channel.name}
            className="w-24 h-24 sm:w-32 sm:h-32 rounded-3xl object-cover border-4 border-[#070709] shadow-2xl"
          />
          <div className="space-y-1">
            <h1 className="text-xl sm:text-3xl font-black text-white flex items-center gap-2">
              <span>{channel.name}</span>
              {channel.isVerified && (
                <Sparkles className="w-5 h-5 text-red-500" />
              )}
            </h1>
            <p className="text-xs text-zinc-400">
              @{(channel.slug)} • {(channel.subscriberCount / 1000).toFixed(0)}k inscritos • {channel.videoCount} vídeos
            </p>
            <p className="text-xs text-zinc-300 max-w-xl line-clamp-1">{channel.description}</p>
          </div>
        </div>

        {/* Subscribe & Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsSubscribed(!isSubscribed)}
            className={`px-6 py-2.5 rounded-2xl text-xs font-bold transition-all shadow-xl ${
              isSubscribed
                ? 'bg-zinc-800 text-zinc-300 border border-zinc-700'
                : 'bg-red-600 hover:bg-red-500 text-white shadow-red-600/30'
            }`}
          >
            {isSubscribed ? 'Inscrito' : 'Inscrever-se'}
          </button>
        </div>
      </div>

      {/* 3. TABS NAVIGATION */}
      <div className="px-4 lg:px-8 border-b border-zinc-800 flex gap-2 sm:gap-6 overflow-x-auto text-xs sm:text-sm font-bold">
        {[
          { id: 'inicio', label: 'Início', icon: Film },
          { id: 'videos', label: 'Vídeos', icon: Film },
          { id: 'shorts', label: 'Shorts', icon: Flame },
          { id: 'galerias', label: 'Galerias VIP', icon: Layers },
          { id: 'sobre', label: 'Sobre', icon: Info },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 py-3 px-2 border-b-2 transition-all ${
                isActive
                  ? 'border-red-500 text-white'
                  : 'border-transparent text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-red-500' : ''}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 4. TAB CONTENTS */}
      <div className="px-4 lg:px-8">
        {/* INICIO TAB */}
        {activeTab === 'inicio' && (
          <div className="space-y-8">
            {/* Featured Video Card */}
            {featuredVideo && (
              <div className="p-6 rounded-3xl glass-panel grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
                <div className="aspect-video rounded-2xl overflow-hidden bg-black relative group">
                  <img
                    src={featuredVideo.thumbnailUrl}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <Link
                    href={`/watch/${featuredVideo.slug}`}
                    className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <div className="w-14 h-14 rounded-full bg-red-600 text-white flex items-center justify-center shadow-xl">
                      <Play className="w-6 h-6 fill-white ml-0.5" />
                    </div>
                  </Link>
                </div>

                <div className="space-y-3">
                  <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-red-500/20 text-red-400 border border-red-500/30">
                    DESTAQUE DO CANAL
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-white leading-tight">
                    {featuredVideo.title}
                  </h3>
                  <p className="text-xs text-zinc-400 line-clamp-3 leading-relaxed">
                    {featuredVideo.description}
                  </p>
                  <Link
                    href={`/watch/${featuredVideo.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-lg shadow-red-600/30 transition-all"
                  >
                    <Play className="w-4 h-4 fill-white" />
                    <span>Assistir Agora</span>
                  </Link>
                </div>
              </div>
            )}

            {/* Videos List */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white">Todos os Vídeos Publicados</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {channelVideos.map((video) => (
                  <VideoCard key={video.id} video={video} />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* VIDEOS TAB */}
        {activeTab === 'videos' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {channelVideos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        )}

        {/* SHORTS TAB */}
        {activeTab === 'shorts' && (
          <div className="flex gap-4 overflow-x-auto pb-4 custom-scrollbar">
            {channelShorts.map((short) => (
              <ShortCard key={short.id} short={short} />
            ))}
          </div>
        )}

        {/* GALERIAS TAB */}
        {activeTab === 'galerias' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {channelGalleries.map((gal) => (
              <GalleryCard key={gal.id} gallery={gal} />
            ))}
          </div>
        )}

        {/* SOBRE TAB */}
        {activeTab === 'sobre' && (
          <div className="p-6 rounded-3xl glass-panel max-w-2xl space-y-4 text-xs sm:text-sm">
            <h3 className="text-lg font-bold text-white">Descrição do Canal</h3>
            <p className="text-zinc-300 leading-relaxed">{channel.description}</p>
            <div className="pt-4 border-t border-zinc-800 space-y-2 text-zinc-400">
              <div><strong>Inscritos:</strong> {(channel.subscriberCount).toLocaleString()}</div>
              <div><strong>Status:</strong> Canal Oficial Verificado CineFlow</div>
              <div><strong>Data de Criação:</strong> 15 de Janeiro de 2026</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
