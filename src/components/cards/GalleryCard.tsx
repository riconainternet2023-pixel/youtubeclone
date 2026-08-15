'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Crown, Sparkles, Images, Eye } from 'lucide-react';
import { GalleryItem } from '@/lib/mockData';
import { useAuth } from '@/context/AuthContext';
import { usePaywall } from '@/context/PaywallContext';

export function GalleryCard({ gallery }: { gallery: GalleryItem }) {
  const router = useRouter();
  const { user } = useAuth();
  const { openPaywall } = usePaywall();

  const isVip = gallery.accessLevel === 'VIP';
  const isPremium = gallery.accessLevel === 'PREMIUM';

  const userTier = user?.tier || 'FREE';
  const canAccess =
    gallery.accessLevel === 'PUBLIC' ||
    (gallery.accessLevel === 'PREMIUM' && (userTier === 'PREMIUM' || userTier === 'VIP')) ||
    (gallery.accessLevel === 'VIP' && userTier === 'VIP');

  const handleClick = (e: React.MouseEvent) => {
    if (!canAccess) {
      e.preventDefault();
      openPaywall({
        requiredTier: gallery.accessLevel as 'PREMIUM' | 'VIP',
        title: gallery.title,
        thumbnailUrl: gallery.coverUrl,
        itemType: 'gallery',
      });
    } else {
      router.push(`/gallery/${gallery.slug}`);
    }
  };

  return (
    <div
      onClick={handleClick}
      className="group relative flex flex-col rounded-3xl overflow-hidden bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700 transition-all duration-300 hover:shadow-2xl cursor-pointer"
    >
      {/* Cover Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-950">
        <img
          src={gallery.coverUrl}
          alt={gallery.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {/* Badge Top Left */}
        <div className="absolute top-3 left-3 z-10">
          {isVip && (
            <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-gradient-to-r from-amber-500 to-amber-600 text-black shadow-lg shadow-amber-500/30">
              <Crown className="w-3.5 h-3.5 fill-black" />
              <span>GALERIA VIP</span>
            </span>
          )}
          {isPremium && (
            <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg shadow-red-600/30">
              <Sparkles className="w-3.5 h-3.5 fill-white" />
              <span>PREMIUM</span>
            </span>
          )}
        </div>

        {/* Photo Count Badge Top Right */}
        <div className="absolute top-3 right-3 z-10 flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-[10px] font-bold text-white border border-white/10">
          <Images className="w-3.5 h-3.5 text-zinc-300" />
          <span>{gallery.images.length} fotos</span>
        </div>

        {/* Locked Overlay */}
        {!canAccess && (
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center opacity-90 group-hover:opacity-100 transition-opacity">
            <div className="flex flex-col items-center gap-1 bg-black/80 px-3 py-1.5 rounded-xl border border-zinc-700 shadow-xl">
              {isVip ? (
                <Crown className="w-5 h-5 text-amber-400" />
              ) : (
                <Sparkles className="w-5 h-5 text-red-400" />
              )}
              <span className="text-[11px] font-bold text-zinc-200">
                {isVip ? 'Bloqueado (VIP Master)' : 'Bloqueado (Premium)'}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Info Body */}
      <div className="p-4">
        <h4 className="text-sm font-bold text-white group-hover:text-red-400 transition-colors line-clamp-1">
          {gallery.title}
        </h4>
        <p className="text-xs text-zinc-400 line-clamp-2 mt-1">
          {gallery.description}
        </p>

        <div className="flex items-center justify-between text-[11px] text-zinc-500 mt-3 pt-3 border-t border-zinc-800">
          <span>{gallery.channel.name}</span>
          <span>{(gallery.viewCount / 1000).toFixed(0)}k visualizações</span>
        </div>
      </div>
    </div>
  );
}
