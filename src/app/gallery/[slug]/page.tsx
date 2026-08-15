'use client';

import React, { useState, use } from 'react';
import Link from 'next/link';
import {
  Crown,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Download,
  Share2,
} from 'lucide-react';
import { MOCK_GALLERIES } from '@/lib/mockData';
import { useAuth } from '@/context/AuthContext';
import { usePaywall } from '@/context/PaywallContext';

export default function GalleryViewerPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const { user } = useAuth();
  const { openPaywall } = usePaywall();

  const gallery = MOCK_GALLERIES.find((g) => g.slug === resolvedParams.slug) || MOCK_GALLERIES[0];
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const isVip = gallery.accessLevel === 'VIP';
  const userTier = user?.tier || 'FREE';
  const canAccess =
    gallery.accessLevel === 'PUBLIC' ||
    (gallery.accessLevel === 'PREMIUM' && (userTier === 'PREMIUM' || userTier === 'VIP')) ||
    (gallery.accessLevel === 'VIP' && userTier === 'VIP');

  const openLightbox = (index: number) => {
    if (!canAccess) {
      openPaywall({
        requiredTier: gallery.accessLevel as 'PREMIUM' | 'VIP',
        title: gallery.title,
        thumbnailUrl: gallery.coverUrl,
        itemType: 'gallery',
      });
    } else {
      setSelectedImageIndex(index);
    }
  };

  const handleNext = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex + 1) % gallery.images.length);
    }
  };

  const handlePrev = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex - 1 + gallery.images.length) % gallery.images.length);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-4 lg:p-8 space-y-6 pb-16">
      {/* Header Info */}
      <div className="space-y-2 border-b border-zinc-800 pb-6">
        <div className="flex items-center gap-2">
          {isVip && (
            <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-gradient-to-r from-amber-500 to-amber-600 text-black shadow-md">
              <Crown className="w-3.5 h-3.5 fill-black" />
              <span>GALERIA VIP MASTER</span>
            </span>
          )}
          <span className="text-xs text-zinc-400">• {gallery.images.length} Fotografias em 4K</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-black text-white">{gallery.title}</h1>
        <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl">{gallery.description}</p>
      </div>

      {/* Photo Masonry / Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {gallery.images.map((img, idx) => (
          <div
            key={img.id}
            onClick={() => openLightbox(idx)}
            className="group relative aspect-[4/3] rounded-3xl overflow-hidden bg-zinc-900 border border-zinc-800 hover:border-zinc-600 transition-all cursor-pointer shadow-xl hover:scale-[1.01]"
          >
            <img
              src={img.url}
              alt={img.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                <Maximize2 className="w-5 h-5" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* FULLSCREEN LIGHTBOX MODAL */}
      {selectedImageIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-8 animate-in fade-in select-none">
          {/* Lightbox Topbar */}
          <div className="flex items-center justify-between text-white z-10">
            <div className="text-xs font-bold text-zinc-300">
              {selectedImageIndex + 1} de {gallery.images.length} • {gallery.images[selectedImageIndex].title}
            </div>
            <button
              onClick={() => setSelectedImageIndex(null)}
              className="w-10 h-10 rounded-full bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Lightbox Image Container */}
          <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden">
            <button
              onClick={handlePrev}
              className="absolute left-2 sm:left-6 w-12 h-12 rounded-full bg-black/60 hover:bg-zinc-800 text-white flex items-center justify-center backdrop-blur-md transition-all z-10"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <img
              src={gallery.images[selectedImageIndex].url}
              alt=""
              className="max-h-[82vh] max-w-[90vw] object-contain rounded-2xl shadow-2xl animate-in zoom-in-95 duration-200"
            />

            <button
              onClick={handleNext}
              className="absolute right-2 sm:right-6 w-12 h-12 rounded-full bg-black/60 hover:bg-zinc-800 text-white flex items-center justify-center backdrop-blur-md transition-all z-10"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Lightbox Thumbnails Strip at bottom */}
          <div className="flex justify-center gap-2 overflow-x-auto py-2">
            {gallery.images.map((thumb, tIdx) => (
              <div
                key={thumb.id}
                onClick={() => setSelectedImageIndex(tIdx)}
                className={`w-16 h-12 rounded-lg overflow-hidden cursor-pointer border-2 transition-all ${
                  selectedImageIndex === tIdx
                    ? 'border-red-500 scale-105'
                    : 'border-transparent opacity-50 hover:opacity-100'
                }`}
              >
                <img src={thumb.url} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
