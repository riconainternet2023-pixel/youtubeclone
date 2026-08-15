'use client';

import React from 'react';
import { History, Trash2 } from 'lucide-react';
import { MOCK_VIDEOS } from '@/lib/mockData';
import { VideoCard } from '@/components/cards/VideoCard';

export default function HistoryPage() {
  const watchedVideos = MOCK_VIDEOS.slice(0, 6);

  return (
    <div className="w-full max-w-7xl mx-auto p-4 lg:p-8 space-y-6 pb-16">
      <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-blue-500/20 text-blue-400 flex items-center justify-center">
            <History className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white">Histórico de Visualização</h1>
            <p className="text-xs text-zinc-400">Continue de onde você parou</p>
          </div>
        </div>

        <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-red-400 text-xs font-semibold border border-zinc-800 transition-colors">
          <Trash2 className="w-4 h-4" />
          <span>Limpar Histórico</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {watchedVideos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </div>
  );
}
