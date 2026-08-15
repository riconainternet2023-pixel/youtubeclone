'use client';

import React from 'react';
import { Bookmark, Sparkles } from 'lucide-react';
import { MOCK_VIDEOS } from '@/lib/mockData';
import { VideoCard } from '@/components/cards/VideoCard';

export default function FavoritesPage() {
  const favoriteVideos = MOCK_VIDEOS.slice(0, 4);

  return (
    <div className="w-full max-w-7xl mx-auto p-4 lg:p-8 space-y-6 pb-16">
      <div className="flex items-center gap-3 border-b border-zinc-800 pb-4">
        <div className="w-12 h-12 rounded-2xl bg-purple-500/20 text-purple-400 flex items-center justify-center">
          <Bookmark className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-black text-white">Meus Vídeos Favoritos</h1>
          <p className="text-xs text-zinc-400">Conteúdos salvos para assistir quando quiser</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {favoriteVideos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </div>
  );
}
