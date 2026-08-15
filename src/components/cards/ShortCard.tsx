'use client';

import React from 'react';
import Link from 'next/link';
import { Flame, Play, Eye } from 'lucide-react';
import { ShortItem } from '@/lib/mockData';

export function ShortCard({ short }: { short: ShortItem }) {
  return (
    <Link
      href={`/shorts?id=${short.id}`}
      className="group relative flex-shrink-0 w-44 sm:w-52 aspect-[9/16] rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-800/80 hover:border-zinc-700 transition-all duration-300 hover:shadow-2xl hover:scale-[1.02]"
    >
      <img
        src={short.thumbnailUrl}
        alt={short.title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />

      {/* Top Tag */}
      <div className="absolute top-2.5 left-2.5 z-10 flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-[10px] font-bold text-orange-400 border border-orange-500/30">
        <Flame className="w-3 h-3 text-orange-500" />
        <span>Short</span>
      </div>

      {/* Hover Center Play */}
      <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
        <div className="w-10 h-10 rounded-full bg-red-600/90 text-white flex items-center justify-center shadow-lg transform scale-75 group-hover:scale-100 transition-transform">
          <Play className="w-4 h-4 fill-white ml-0.5" />
        </div>
      </div>

      {/* Bottom Content Overlay */}
      <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black via-black/70 to-transparent z-10">
        <h4 className="text-xs font-semibold text-white line-clamp-2 leading-snug mb-1">
          {short.title}
        </h4>
        <div className="flex items-center justify-between text-[10px] text-zinc-400">
          <span>{short.channel.name}</span>
          <span className="font-semibold text-zinc-300">
            {(short.viewsCount / 1000).toFixed(0)}k views
          </span>
        </div>
      </div>
    </Link>
  );
}
