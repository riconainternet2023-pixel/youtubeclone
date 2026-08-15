'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import {
  ThumbsUp,
  ThumbsDown,
  MessageSquare,
  Share2,
  Volume2,
  VolumeX,
  ChevronUp,
  ChevronDown,
  Sparkles,
  Play,
  Pause,
} from 'lucide-react';
import { MOCK_SHORTS } from '@/lib/mockData';

export default function ShortsPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [likedMap, setLikedMap] = useState<Record<string, boolean>>({});

  const currentShort = MOCK_SHORTS[currentIndex];

  const handleNext = () => {
    if (currentIndex < MOCK_SHORTS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const toggleLike = (id: string) => {
    setLikedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="w-full flex-1 flex items-center justify-center p-4 min-h-[calc(100vh-140px)] select-none">
      <div className="relative flex items-center gap-6">
        {/* Main Vertical Short Container */}
        <div className="relative w-full max-w-sm sm:max-w-md aspect-[9/16] rounded-3xl overflow-hidden bg-black border border-zinc-800 shadow-2xl group">
          {/* Video Player */}
          <video
            src={currentShort.videoUrl}
            poster={currentShort.thumbnailUrl}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-full h-full object-cover cursor-pointer"
          />

          {/* Mute toggle top right */}
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-md transition-all"
          >
            {isMuted ? <VolumeX className="w-5 h-5 text-red-500" /> : <Volume2 className="w-5 h-5" />}
          </button>

          {/* Overlay Info at bottom */}
          <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black via-black/70 to-transparent z-10 space-y-3">
            {/* Channel info & Subscribe */}
            <div className="flex items-center gap-3">
              <img
                src={currentShort.channel.avatarUrl}
                alt=""
                className="w-10 h-10 rounded-full object-cover border border-zinc-700"
              />
              <div className="flex-1 min-w-0">
                <div className="text-xs font-bold text-white flex items-center gap-1.5 truncate">
                  <span>{currentShort.channel.name}</span>
                  {currentShort.channel.isVerified && (
                    <Sparkles className="w-3.5 h-3.5 text-red-500" />
                  )}
                </div>
                <div className="text-[10px] text-zinc-400">Áudio Original • CineFlow 4K</div>
              </div>

              <button className="px-3.5 py-1.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-lg shadow-red-600/30">
                Inscrever
              </button>
            </div>

            {/* Short Title */}
            <p className="text-xs sm:text-sm font-semibold text-white leading-snug">
              {currentShort.title}
            </p>
          </div>
        </div>

        {/* Floating Vertical Action Bar */}
        <div className="flex flex-col items-center gap-4">
          {/* Like */}
          <button
            onClick={() => toggleLike(currentShort.id)}
            className="flex flex-col items-center gap-1 group"
          >
            <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
              likedMap[currentShort.id]
                ? 'bg-red-600 text-white scale-110 shadow-lg shadow-red-600/30'
                : 'bg-zinc-900/90 text-zinc-300 hover:bg-zinc-800 border border-zinc-800'
            }`}>
              <ThumbsUp className={`w-5 h-5 ${likedMap[currentShort.id] ? 'fill-white' : ''}`} />
            </div>
            <span className="text-[10px] font-bold text-zinc-400">
              {((currentShort.likesCount + (likedMap[currentShort.id] ? 1 : 0)) / 1000).toFixed(0)}k
            </span>
          </button>

          {/* Comments */}
          <div className="flex flex-col items-center gap-1">
            <div className="w-12 h-12 rounded-full bg-zinc-900/90 hover:bg-zinc-800 text-zinc-300 flex items-center justify-center border border-zinc-800 transition-colors cursor-pointer">
              <MessageSquare className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-bold text-zinc-400">{currentShort.commentsCount}</span>
          </div>

          {/* Share */}
          <div className="flex flex-col items-center gap-1">
            <div className="w-12 h-12 rounded-full bg-zinc-900/90 hover:bg-zinc-800 text-zinc-300 flex items-center justify-center border border-zinc-800 transition-colors cursor-pointer">
              <Share2 className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-bold text-zinc-400">Share</span>
          </div>

          {/* Navigation Up / Down Arrows */}
          <div className="flex flex-col gap-2 pt-4">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="w-10 h-10 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-300 disabled:opacity-30 flex items-center justify-center transition-colors border border-zinc-800"
            >
              <ChevronUp className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              disabled={currentIndex === MOCK_SHORTS.length - 1}
              className="w-10 h-10 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-300 disabled:opacity-30 flex items-center justify-center transition-colors border border-zinc-800"
            >
              <ChevronDown className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
