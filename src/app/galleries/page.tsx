'use client';

import React from 'react';
import { Layers, Crown, Sparkles } from 'lucide-react';
import { MOCK_GALLERIES } from '@/lib/mockData';
import { GalleryCard } from '@/components/cards/GalleryCard';

export default function GalleriesPage() {
  return (
    <div className="w-full max-w-7xl mx-auto p-4 lg:p-8 space-y-8">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-zinc-800 pb-4">
        <div className="w-12 h-12 rounded-2xl bg-purple-500/20 text-purple-400 flex items-center justify-center">
          <Layers className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <span>Galerias de Fotos & Ensaios 4K</span>
            <Crown className="w-5 h-5 text-amber-400" />
          </h1>
          <p className="text-xs text-zinc-400">
            Sessões fotográficas exclusivas, concept arts e ensaios de alta resolução
          </p>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_GALLERIES.map((gallery) => (
          <GalleryCard key={gallery.id} gallery={gallery} />
        ))}
      </div>
    </div>
  );
}
