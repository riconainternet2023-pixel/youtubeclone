'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Play, Pause, X, Maximize2, Volume2, VolumeX } from 'lucide-react';
import { usePlayer } from '@/context/PlayerContext';

export function FloatingMiniPlayer() {
  const { activeVideo, isPlaying, togglePlay, closePlayer } = usePlayer();
  const router = useRouter();

  if (!activeVideo) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 w-80 sm:w-96 glass-modal rounded-2xl shadow-2xl overflow-hidden border border-zinc-700/80 animate-in slide-in-from-bottom-5 duration-300">
      {/* Video Preview Container */}
      <div className="relative aspect-video bg-black group">
        <video
          src={activeVideo.videoUrl}
          poster={activeVideo.thumbnailUrl}
          autoPlay
          muted
          playsInline
          className="w-full h-full object-cover"
        />

        {/* Quick Hover Controls */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
          <button
            onClick={togglePlay}
            className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md flex items-center justify-center text-white transition-transform hover:scale-110"
          >
            {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-white" />}
          </button>
          <button
            onClick={() => router.push(`/watch/${activeVideo.slug}`)}
            className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md flex items-center justify-center text-white transition-transform hover:scale-110"
            title="Expandir para tela cheia"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>

        {/* Close Button Top Right */}
        <button
          onClick={closePlayer}
          className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/60 hover:bg-red-600 text-white flex items-center justify-center backdrop-blur-md transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* VIP / Resolution Tag */}
        <div className="absolute bottom-2 left-2 flex items-center gap-1.5 pointer-events-none">
          {activeVideo.accessLevel === 'VIP' && (
            <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-500 text-black">
              VIP
            </span>
          )}
          <span className="px-1.5 py-0.5 rounded text-[9px] font-semibold bg-black/70 text-zinc-300">
            {activeVideo.resolution}
          </span>
        </div>
      </div>

      {/* Meta Bar */}
      <div className="p-3 bg-zinc-900/90 flex items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h5 className="text-xs font-semibold text-white truncate">{activeVideo.title}</h5>
          <p className="text-[10px] text-zinc-400 truncate">{activeVideo.channel.name}</p>
        </div>
        <button
          onClick={() => router.push(`/watch/${activeVideo.slug}`)}
          className="text-xs font-bold text-red-500 hover:text-red-400 flex-shrink-0"
        >
          Assistir
        </button>
      </div>
    </div>
  );
}
