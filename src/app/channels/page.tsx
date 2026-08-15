'use client';

import React from 'react';
import { Compass, Sparkles } from 'lucide-react';
import { MOCK_CHANNELS } from '@/lib/mockData';
import { ChannelCard } from '@/components/cards/ChannelCard';

export default function ChannelsPage() {
  return (
    <div className="w-full max-w-7xl mx-auto p-4 lg:p-8 space-y-8">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-zinc-800 pb-4">
        <div className="w-12 h-12 rounded-2xl bg-blue-500/20 text-blue-400 flex items-center justify-center">
          <Compass className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <span>Canais Oficiais Verificados</span>
            <Sparkles className="w-5 h-5 text-red-500" />
          </h1>
          <p className="text-xs text-zinc-400">
            Estúdios parceiros, produtoras cinematográficas e canais exclusivos CineFlow
          </p>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_CHANNELS.map((channel) => (
          <ChannelCard key={channel.id} channel={channel} />
        ))}
      </div>
    </div>
  );
}
