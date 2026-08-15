'use client';

import React, { useState, useRef, useEffect } from 'react';
import Hls from 'hls.js';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Volume1,
  Maximize,
  Minimize,
  Settings,
  Tv,
  PictureInPicture,
  RotateCcw,
  RotateCw,
  ExternalLink,
  X,
  Sparkles,
} from 'lucide-react';
import { VideoItem, MOCK_ADS } from '@/lib/mockData';
import { useAuth } from '@/context/AuthContext';

interface CinePlayerProps {
  video: VideoItem;
  autoPlay?: boolean;
  onEnded?: () => void;
}

export function CinePlayer({ video, autoPlay = true, onEnded }: CinePlayerProps) {
  const { user, isVIP, isPremium } = useAuth();

  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(video.duration || 0);
  const [buffered, setBuffered] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isTheater, setIsTheater] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [selectedQuality, setSelectedQuality] = useState('Auto');
  const [showSettingsMenu, setShowSettingsMenu] = useState(false);

  // Ad State (Only for Free users or visitors)
  const isAdFree = isVIP || (isPremium && video.accessLevel !== 'PUBLIC');
  const [isAdPlaying, setIsAdPlaying] = useState(!isAdFree);
  const [adTimeLeft, setAdTimeLeft] = useState(5);
  const [canSkipAd, setCanSkipAd] = useState(false);
  const [showOverlayAd, setShowOverlayAd] = useState(!isAdFree);

  const activePreRollAd = MOCK_ADS.find((a) => a.type === 'PRE_ROLL') || MOCK_ADS[0];
  const activeOverlayAd = MOCK_ADS.find((a) => a.type === 'OVERLAY');

  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize HLS.js or native video
  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    let hls: Hls | null = null;

    const sourceUrl = isAdPlaying ? activePreRollAd.mediaUrl : (video.hlsUrl || video.videoUrl);

    if (Hls.isSupported() && sourceUrl.endsWith('.m3u8')) {
      hls = new Hls({
        enableWorker: true,
        lowLatencyMode: true,
      });

      hls.loadSource(sourceUrl);
      hls.attachMedia(videoElement);

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        if (autoPlay) {
          videoElement.play().catch(() => setIsPlaying(false));
        }
      });
    } else {
      videoElement.src = sourceUrl;
      if (autoPlay) {
        videoElement.play().catch(() => setIsPlaying(false));
      }
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
    };
  }, [video, isAdPlaying, autoPlay]);

  // Ad countdown timer
  useEffect(() => {
    if (!isAdPlaying) return;

    const timer = setInterval(() => {
      setAdTimeLeft((prev) => {
        if (prev <= 1) {
          setCanSkipAd(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isAdPlaying]);

  const handleSkipAd = () => {
    setIsAdPlaying(false);
    setCurrentTime(0);
  };

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in comments or input
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) {
        return;
      }

      switch (e.key.toLowerCase()) {
        case ' ':
        case 'k':
          e.preventDefault();
          togglePlay();
          break;
        case 'f':
          e.preventDefault();
          toggleFullscreen();
          break;
        case 'm':
          e.preventDefault();
          toggleMute();
          break;
        case 't':
          e.preventDefault();
          setIsTheater((prev) => !prev);
          break;
        case 'arrowleft':
        case 'j':
          e.preventDefault();
          seekRelative(-10);
          break;
        case 'arrowright':
        case 'l':
          e.preventDefault();
          seekRelative(10);
          break;
        case 'arrowup':
          e.preventDefault();
          changeVolume(Math.min(1, volume + 0.1));
          break;
        case 'arrowdown':
          e.preventDefault();
          changeVolume(Math.max(0, volume - 0.1));
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [volume, isPlaying]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const seekRelative = (seconds: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = Math.max(0, Math.min(video.duration, video.currentTime + seconds));
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;

    setCurrentTime(video.currentTime);
    setDuration(video.duration || 0);

    if (video.buffered.length > 0) {
      setBuffered(video.buffered.end(video.buffered.length - 1));
    }
  };

  const handleSeekChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = time;
    setCurrentTime(time);
  };

  const changeVolume = (val: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.volume = val;
    setVolume(val);
    setIsMuted(val === 0);
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    if (isMuted) {
      video.muted = false;
      setIsMuted(false);
      video.volume = volume || 0.5;
    } else {
      video.muted = true;
      setIsMuted(true);
    }
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;

    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const togglePiP = async () => {
    const video = videoRef.current;
    if (!video) return;

    if (document.pictureInPictureElement) {
      await document.exitPictureInPicture().catch(() => {});
    } else if (document.pictureInPictureEnabled) {
      await video.requestPictureInPicture().catch(() => {});
    }
  };

  const handleSpeedChange = (speed: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.playbackRate = speed;
    setPlaybackSpeed(speed);
    setShowSettingsMenu(false);
  };

  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    controlsTimeoutRef.current = setTimeout(() => {
      if (isPlaying) {
        setShowControls(false);
      }
    }, 3000);
  };

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    if (h > 0) {
      return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    }
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => isPlaying && setShowControls(false)}
      className={`relative w-full overflow-hidden bg-black rounded-3xl group shadow-2xl transition-all select-none ${
        isTheater ? 'max-w-none aspect-[21/9]' : 'aspect-video'
      }`}
    >
      {/* Ambient Lighting Backdrop Glow */}
      <div className="player-ambient-backdrop" />

      {/* Video Element */}
      <video
        ref={videoRef}
        onClick={togglePlay}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => {
          if (isAdPlaying) {
            handleSkipAd();
          } else if (onEnded) {
            onEnded();
          }
        }}
        playsInline
        className="w-full h-full object-contain relative z-10 cursor-pointer"
      />

      {/* In-Stream Pre-roll Ad Banner & Skip Button */}
      {isAdPlaying && (
        <div className="absolute inset-0 z-30 pointer-events-none flex flex-col justify-between p-6">
          <div className="flex items-center justify-between">
            <div className="px-3 py-1 rounded-lg bg-amber-500 text-black font-extrabold text-xs flex items-center gap-1.5 shadow-lg">
              <Sparkles className="w-3.5 h-3.5 fill-black" />
              <span>Anúncio • {activePreRollAd.title}</span>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pointer-events-auto">
            {canSkipAd ? (
              <button
                onClick={handleSkipAd}
                className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold shadow-xl transition-all transform hover:scale-105"
              >
                Pular Anúncio »
              </button>
            ) : (
              <div className="px-4 py-2 rounded-xl bg-black/80 text-zinc-300 text-xs font-semibold backdrop-blur-md border border-white/10">
                Pular em {adTimeLeft}s
              </div>
            )}
          </div>
        </div>
      )}

      {/* Overlay Ad (Bottom Banner) */}
      {!isAdPlaying && showOverlayAd && activeOverlayAd && (
        <div className="absolute bottom-20 left-6 z-20 max-w-sm glass-modal p-3 rounded-2xl flex items-center gap-3 border border-zinc-700/80 shadow-2xl animate-in slide-in-from-left-4">
          <img
            src={activeOverlayAd.mediaUrl}
            alt=""
            className="w-14 h-14 object-cover rounded-xl flex-shrink-0"
          />
          <div className="flex-1 min-w-0">
            <span className="text-[9px] uppercase font-bold text-amber-400">Patrocinado</span>
            <h6 className="text-xs font-bold text-white truncate">{activeOverlayAd.title}</h6>
            <a
              href={activeOverlayAd.linkUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[11px] text-red-400 hover:text-red-300 font-semibold flex items-center gap-1 mt-0.5"
            >
              <span>Saiba mais</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
          <button
            onClick={() => setShowOverlayAd(false)}
            className="w-6 h-6 rounded-full bg-zinc-800 text-zinc-400 hover:text-white flex items-center justify-center"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Center Big Play Button when Paused */}
      {!isPlaying && !isAdPlaying && (
        <div
          onClick={togglePlay}
          className="absolute inset-0 z-20 flex items-center justify-center bg-black/30 backdrop-blur-[1px] cursor-pointer"
        >
          <div className="w-20 h-20 rounded-full bg-red-600/90 text-white flex items-center justify-center shadow-2xl shadow-red-600/50 hover:scale-110 transition-transform">
            <Play className="w-8 h-8 fill-white ml-1" />
          </div>
        </div>
      )}

      {/* Custom Video Controls Bar */}
      <div
        className={`absolute inset-x-0 bottom-0 z-30 p-4 bg-gradient-to-t from-black via-black/80 to-transparent transition-opacity duration-300 ${
          showControls || !isPlaying ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Progress & Scrub Bar */}
        <div className="relative mb-3 group/scrub">
          <input
            type="range"
            min={0}
            max={duration || 100}
            value={currentTime}
            onChange={handleSeekChange}
            className="w-full video-slider cursor-pointer"
          />
        </div>

        {/* Action Controls Row */}
        <div className="flex items-center justify-between text-white text-xs">
          {/* Left: Play/Pause, Skips, Volume, Time */}
          <div className="flex items-center gap-3">
            <button
              onClick={togglePlay}
              className="p-1.5 rounded-lg hover:bg-white/10 text-white transition-colors"
              title={isPlaying ? 'Pausar (Espaço/K)' : 'Reproduzir (Espaço/K)'}
            >
              {isPlaying ? <Pause className="w-5 h-5 fill-white" /> : <Play className="w-5 h-5 fill-white" />}
            </button>

            <button
              onClick={() => seekRelative(-10)}
              className="p-1.5 rounded-lg hover:bg-white/10 text-zinc-300 hover:text-white transition-colors"
              title="Voltar 10s (J)"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              onClick={() => seekRelative(10)}
              className="p-1.5 rounded-lg hover:bg-white/10 text-zinc-300 hover:text-white transition-colors"
              title="Avançar 10s (L)"
            >
              <RotateCw className="w-4 h-4" />
            </button>

            {/* Volume Control */}
            <div className="flex items-center gap-1.5 group/vol">
              <button
                onClick={toggleMute}
                className="p-1.5 rounded-lg hover:bg-white/10 text-white transition-colors"
                title="Mutar/Desmutar (M)"
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="w-5 h-5 text-red-500" />
                ) : volume < 0.5 ? (
                  <Volume1 className="w-5 h-5" />
                ) : (
                  <Volume2 className="w-5 h-5" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={isMuted ? 0 : volume}
                onChange={(e) => changeVolume(parseFloat(e.target.value))}
                className="w-16 h-1 bg-zinc-600 rounded-lg cursor-pointer accent-red-600"
              />
            </div>

            {/* Time Stamp */}
            <div className="text-[11px] font-medium text-zinc-300 ml-2">
              <span>{formatTime(currentTime)}</span>
              <span className="text-zinc-500 mx-1">/</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Right: Quality, Speed, Theater, PiP, Fullscreen */}
          <div className="flex items-center gap-2 relative">
            {/* Resolution Badge */}
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-zinc-800 text-zinc-300 border border-zinc-700">
              {video.resolution || '1080p 60fps'}
            </span>

            {/* Settings Dropdown Button */}
            <div className="relative">
              <button
                onClick={() => setShowSettingsMenu(!showSettingsMenu)}
                className="p-1.5 rounded-lg hover:bg-white/10 text-zinc-300 hover:text-white transition-colors"
                title="Configurações de Velocidade e Qualidade"
              >
                <Settings className="w-4 h-4" />
              </button>

              {/* Settings Menu */}
              {showSettingsMenu && (
                <div className="absolute right-0 bottom-full mb-3 w-48 glass-modal p-2 rounded-2xl shadow-2xl z-50 text-xs border border-zinc-700">
                  <div className="px-3 py-1 font-bold text-zinc-400 uppercase text-[10px] tracking-wider border-b border-zinc-800">
                    Velocidade
                  </div>
                  {[0.5, 1, 1.25, 1.5, 2].map((s) => (
                    <button
                      key={s}
                      onClick={() => handleSpeedChange(s)}
                      className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg hover:bg-zinc-800 text-left ${
                        playbackSpeed === s ? 'text-red-500 font-bold' : 'text-zinc-300'
                      }`}
                    >
                      <span>{s === 1 ? 'Normal' : `${s}x`}</span>
                      {playbackSpeed === s && <span>✓</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Picture-in-Picture */}
            <button
              onClick={togglePiP}
              className="p-1.5 rounded-lg hover:bg-white/10 text-zinc-300 hover:text-white transition-colors hidden sm:block"
              title="Picture-in-Picture"
            >
              <PictureInPicture className="w-4 h-4" />
            </button>

            {/* Theater Mode */}
            <button
              onClick={() => setIsTheater(!isTheater)}
              className="p-1.5 rounded-lg hover:bg-white/10 text-zinc-300 hover:text-white transition-colors hidden sm:block"
              title="Modo Teatro (T)"
            >
              <Tv className="w-4 h-4" />
            </button>

            {/* Fullscreen */}
            <button
              onClick={toggleFullscreen}
              className="p-1.5 rounded-lg hover:bg-white/10 text-zinc-300 hover:text-white transition-colors"
              title="Tela Cheia (F)"
            >
              {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
