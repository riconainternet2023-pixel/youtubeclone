'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, Filter, SlidersHorizontal, Film, Compass, Layers, Flame } from 'lucide-react';
import { MOCK_VIDEOS, MOCK_CHANNELS, MOCK_GALLERIES, MOCK_SHORTS } from '@/lib/mockData';
import { VideoCard } from '@/components/cards/VideoCard';
import { ChannelCard } from '@/components/cards/ChannelCard';
import { GalleryCard } from '@/components/cards/GalleryCard';
import { ShortCard } from '@/components/cards/ShortCard';

function SearchContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialCategory = searchParams.get('category') || 'all';

  const [query, setQuery] = useState(initialQuery);
  const [accessFilter, setAccessFilter] = useState<'ALL' | 'PUBLIC' | 'PREMIUM' | 'VIP'>('ALL');
  const [typeFilter, setTypeFilter] = useState<'ALL' | 'VIDEOS' | 'SHORTS' | 'GALLERIES' | 'CHANNELS'>('ALL');

  // Filter videos
  const filteredVideos = MOCK_VIDEOS.filter((v) => {
    const matchesQuery =
      !query ||
      v.title.toLowerCase().includes(query.toLowerCase()) ||
      v.description.toLowerCase().includes(query.toLowerCase()) ||
      v.channel.name.toLowerCase().includes(query.toLowerCase());

    const matchesAccess = accessFilter === 'ALL' || v.accessLevel === accessFilter;
    const matchesCategory = initialCategory === 'all' || v.category?.slug === initialCategory;

    return matchesQuery && matchesAccess && matchesCategory;
  });

  const filteredChannels = MOCK_CHANNELS.filter((c) =>
    !query || c.name.toLowerCase().includes(query.toLowerCase()) || c.description.toLowerCase().includes(query.toLowerCase())
  );

  const filteredGalleries = MOCK_GALLERIES.filter((g) =>
    !query || g.title.toLowerCase().includes(query.toLowerCase()) || g.description.toLowerCase().includes(query.toLowerCase())
  );

  const filteredShorts = MOCK_SHORTS.filter((s) =>
    !query || s.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="w-full max-w-7xl mx-auto p-4 lg:p-8 space-y-8 pb-16">
      {/* Search Input Bar */}
      <div className="relative max-w-2xl mx-auto">
        <input
          type="text"
          placeholder="Pesquise por títulos, séries, canais, fotos ou tags..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full bg-zinc-900 border border-zinc-700/80 rounded-2xl pl-12 pr-4 py-3.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 shadow-xl"
        />
        <Search className="w-5 h-5 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
      </div>

      {/* Filter Tabs Row */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        {/* Content Type Filter */}
        <div className="flex items-center gap-2 overflow-x-auto text-xs font-bold">
          {[
            { id: 'ALL', label: 'Tudo' },
            { id: 'VIDEOS', label: 'Vídeos', icon: Film },
            { id: 'SHORTS', label: 'Shorts', icon: Flame },
            { id: 'GALLERIES', label: 'Galerias VIP', icon: Layers },
            { id: 'CHANNELS', label: 'Canais', icon: Compass },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setTypeFilter(tab.id as any)}
              className={`px-3.5 py-1.5 rounded-xl transition-all ${
                typeFilter === tab.id
                  ? 'bg-red-600 text-white shadow-md shadow-red-600/20'
                  : 'bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-zinc-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Access Level Filter */}
        <div className="flex items-center gap-2 text-xs">
          <span className="text-zinc-500">Acesso:</span>
          <select
            value={accessFilter}
            onChange={(e) => setAccessFilter(e.target.value as any)}
            className="bg-zinc-900 border border-zinc-700 text-xs text-white rounded-xl px-3 py-1.5 focus:outline-none"
          >
            <option value="ALL">Todos os Níveis</option>
            <option value="PUBLIC">Público (Grátis)</option>
            <option value="PREMIUM">Premium</option>
            <option value="VIP">VIP Master</option>
          </select>
        </div>
      </div>

      {/* Results Section */}
      <div className="space-y-10">
        {/* Channels matches */}
        {(typeFilter === 'ALL' || typeFilter === 'CHANNELS') && filteredChannels.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-wider">Canais Encontrados</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredChannels.map((c) => (
                <ChannelCard key={c.id} channel={c} />
              ))}
            </div>
          </div>
        )}

        {/* Videos matches */}
        {(typeFilter === 'ALL' || typeFilter === 'VIDEOS') && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-wider">
              Vídeos ({filteredVideos.length})
            </h3>
            {filteredVideos.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {filteredVideos.map((video) => (
                  <VideoCard key={video.id} video={video} />
                ))}
              </div>
            ) : (
              <div className="p-8 text-center text-zinc-500 text-xs rounded-2xl bg-zinc-900/30 border border-zinc-800">
                Nenhum vídeo corresponde aos filtros selecionados.
              </div>
            )}
          </div>
        )}

        {/* Shorts matches */}
        {(typeFilter === 'ALL' || typeFilter === 'SHORTS') && filteredShorts.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-wider">Shorts</h3>
            <div className="flex gap-4 overflow-x-auto pb-4 custom-scrollbar">
              {filteredShorts.map((short) => (
                <ShortCard key={short.id} short={short} />
              ))}
            </div>
          </div>
        )}

        {/* Galleries matches */}
        {(typeFilter === 'ALL' || typeFilter === 'GALLERIES') && filteredGalleries.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-wider">Galerias de Fotos</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredGalleries.map((gal) => (
                <GalleryCard key={gal.id} gallery={gal} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-zinc-400">Carregando busca...</div>}>
      <SearchContent />
    </Suspense>
  );
}
