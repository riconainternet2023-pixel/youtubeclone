'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Play, Crown, Sparkles, Clock, Check, MoreVertical, Eye } from 'lucide-react';
import { VideoItem } from '@/lib/mockData';
import { useAuth } from '@/context/AuthContext';
import { usePaywall } from '@/context/PaywallContext';

interface VideoCardProps {
  video: VideoItem;
  size?: 'normal' | 'large' | 'compact';
}

export function VideoCard({ video, size = 'normal' }: VideoCardProps) {
  const router = useRouter();
  const { user } = useAuth();
  const { openPaywall } = usePaywall();
  const [isHovered, setIsHovered] = useState(false);

  const isVip = video.accessLevel === 'VIP';
  const isPremium = video.accessLevel === 'PREMIUM';

  const userTier = user?.tier || 'FREE';
  const canAccess =
    video.accessLevel === 'PUBLIC' ||
    (video.accessLevel === 'PREMIUM' && (userTier === 'PREMIUM' || userTier === 'VIP')) ||
    (video.accessLevel === 'VIP' && userTier === 'VIP');

  const handleClick = (e: React.MouseEvent) => {
    if (!canAccess) {
      e.preventDefault();
      openPaywall({
        requiredTier: video.accessLevel as 'PREMIUM' | 'VIP',
        title: video.title,
        thumbnailUrl: video.thumbnailUrl,
        itemType: 'video',
      });
    } else {
      router.push(`/watch/${video.slug}`);
    }
  };

  return (
    <div
      className="group relative flex flex-col rounded-2xl overflow-hidden bg-zinc-900/40 border border-zinc-800/70 hover:border-zinc-700 transition-all duration-300 hover:shadow-2xl hover:shadow-black/80 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
    >
      {/* Thumbnail Container */}
      <div className="relative aspect-video w-full overflow-hidden bg-zinc-950">
        <img
          src={video.thumbnailUrl}
          alt={video.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {/* Access Badge (VIP or Premium) */}
        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 z-10">
          {isVip && (
            <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-gradient-to-r from-amber-500 to-amber-600 text-black shadow-md shadow-amber-500/30">
              <Crown className="w-3 h-3 fill-black" />
              <span>VIP</span>
            </span>
          )}
          {isPremium && (
            <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-gradient-to-r from-red-600 to-red-700 text-white shadow-md shadow-red-600/30">
              <Sparkles className="w-3 h-3 fill-white" />
              <span>PREMIUM</span>
            </span>
          )}
        </div>

        {/* Resolution & Duration Tag */}
        <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5 z-10">
          {video.resolution && (
            <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-black/70 backdrop-blur-md text-zinc-300 border border-white/10">
              {video.resolution}
            </span>
          )}
          <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-black/85 backdrop-blur-md text-white border border-white/10">
            {video.durationFormatted}
          </span>
        </div>

        {/* Center Hover Play Button */}
        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-red-600/90 text-white flex items-center justify-center shadow-lg shadow-red-600/50 transform scale-75 group-hover:scale-100 transition-all duration-300">
            <Play className="w-5 h-5 fill-white ml-0.5" />
          </div>
        </div>

        {/* Locked Overlay if user doesn't have access */}
        {!canAccess && (
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center opacity-90 group-hover:opacity-100 transition-opacity">
            <div className="flex flex-col items-center gap-1 bg-black/80 px-3 py-1.5 rounded-xl border border-zinc-700 shadow-xl">
              {isVip ? (
                <Crown className="w-4 h-4 text-amber-400" />
              ) : (
                <Sparkles className="w-4 h-4 text-red-400" />
              )}
              <span className="text-[10px] font-bold text-zinc-200">
                {isVip ? 'Bloqueado (VIP)' : 'Bloqueado (Premium)'}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Info Body */}
      <div className="p-3.5 flex gap-3">
        {/* Channel Avatar */}
        <Link
          href={`/channel/${video.channel.slug}`}
          onClick={(e) => e.stopPropagation()}
          className="flex-shrink-0"
        >
          <img
            src={video.channel.avatarUrl}
            alt={video.channel.name}
            className="w-8 h-8 rounded-full object-cover border border-zinc-700/80 hover:ring-2 hover:ring-red-500 transition-all"
          />
        </Link>

        {/* Title & Metadata */}
        <div className="flex-1 min-w-0">
          <h4 className="text-xs sm:text-sm font-semibold text-zinc-100 group-hover:text-white line-clamp-2 leading-snug transition-colors">
            {video.title}
          </h4>

          <Link
            href={`/channel/${video.channel.slug}`}
            onClick={(e) => e.stopPropagation()}
            className="text-[11px] text-zinc-400 hover:text-zinc-200 block truncate mt-1 transition-colors"
          >
            {video.channel.name}
          </Link>

          <div className="flex items-center gap-2 text-[11px] text-zinc-500 mt-1">
            <span>{(video.viewsCount / 1000).toFixed(0)} mil visualizações</span>
            <span>•</span>
            <span>há 3 dias</span>
          </div>
        </div>
      </div>
    </div>
  );
}
