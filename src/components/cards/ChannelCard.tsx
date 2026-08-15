'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Sparkles, Check, Bell } from 'lucide-react';
import { ChannelItem } from '@/lib/mockData';

export function ChannelCard({ channel }: { channel: ChannelItem }) {
  const [isSubscribed, setIsSubscribed] = useState(false);

  return (
    <div className="group flex flex-col rounded-3xl overflow-hidden bg-zinc-900/50 border border-zinc-800/80 hover:border-zinc-700 transition-all duration-300 hover:shadow-2xl">
      {/* Channel Banner */}
      <div className="relative h-28 w-full bg-zinc-950 overflow-hidden">
        <img
          src={channel.bannerUrl}
          alt=""
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-transparent to-transparent" />
      </div>

      {/* Channel Info & Avatar */}
      <div className="p-5 -mt-10 flex flex-col items-center text-center relative z-10">
        <Link href={`/channel/${channel.slug}`}>
          <img
            src={channel.avatarUrl}
            alt={channel.name}
            className="w-16 h-16 rounded-full object-cover border-4 border-zinc-900 shadow-xl group-hover:ring-2 group-hover:ring-red-500 transition-all"
          />
        </Link>

        <div className="mt-3 flex items-center gap-1.5 justify-center">
          <Link
            href={`/channel/${channel.slug}`}
            className="text-sm font-bold text-white hover:text-red-400 transition-colors truncate"
          >
            {channel.name}
          </Link>
          {channel.isVerified && (
            <Sparkles className="w-3.5 h-3.5 text-red-500 flex-shrink-0" />
          )}
        </div>

        <p className="text-[11px] text-zinc-400 mt-1 line-clamp-2 px-2">
          {channel.description}
        </p>

        <div className="flex items-center gap-3 text-[11px] text-zinc-500 my-3">
          <span>{(channel.subscriberCount / 1000).toFixed(0)}k inscritos</span>
          <span>•</span>
          <span>{channel.videoCount} vídeos</span>
        </div>

        <div className="w-full flex items-center gap-2 mt-auto">
          <Link
            href={`/channel/${channel.slug}`}
            className="flex-1 py-2 rounded-xl text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-zinc-200 transition-colors text-center"
          >
            Ver Canal
          </Link>

          <button
            onClick={() => setIsSubscribed(!isSubscribed)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
              isSubscribed
                ? 'bg-zinc-800 text-zinc-300 border border-zinc-700'
                : 'bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-600/30'
            }`}
          >
            {isSubscribed ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>Inscrito</span>
              </>
            ) : (
              <span>Inscrever-se</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
