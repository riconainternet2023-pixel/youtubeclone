'use client';

import React, { createContext, useContext, useState } from 'react';
import { VideoItem } from '@/lib/mockData';

interface PlayerContextType {
  activeVideo: VideoItem | null;
  isPlaying: boolean;
  isMiniPlayer: boolean;
  currentTime: number;
  playVideo: (video: VideoItem) => void;
  togglePlay: () => void;
  pauseVideo: () => void;
  resumeVideo: () => void;
  closePlayer: () => void;
  setMiniPlayer: (mini: boolean) => void;
  setCurrentTime: (time: number) => void;
}

const PlayerContext = createContext<PlayerContextType | undefined>(undefined);

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMiniPlayer, setIsMiniPlayer] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);

  const playVideo = (video: VideoItem) => {
    setActiveVideo(video);
    setIsPlaying(true);
    setIsMiniPlayer(false);
  };

  const togglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  const pauseVideo = () => {
    setIsPlaying(false);
  };

  const resumeVideo = () => {
    setIsPlaying(true);
  };

  const closePlayer = () => {
    setActiveVideo(null);
    setIsPlaying(false);
    setIsMiniPlayer(false);
    setCurrentTime(0);
  };

  const setMiniPlayer = (mini: boolean) => {
    setIsMiniPlayer(mini);
  };

  return (
    <PlayerContext.Provider
      value={{
        activeVideo,
        isPlaying,
        isMiniPlayer,
        currentTime,
        playVideo,
        togglePlay,
        pauseVideo,
        resumeVideo,
        closePlayer,
        setMiniPlayer,
        setCurrentTime,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const context = useContext(PlayerContext);
  if (!context) {
    throw new Error('usePlayer must be used within a PlayerProvider');
  }
  return context;
}
