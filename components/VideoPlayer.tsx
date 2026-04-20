'use client';

import { useRef, useEffect, useState, useCallback } from 'react';
import { useVideoTracking, usePlaybackResume } from '@/hooks/usePlaybackResume';

interface VideoPlayerProps {
  src: string;
  poster: string;
  title: string;
  movieId: string;
  onBack?: () => void;
}

export default function VideoPlayer({ src, poster, title, movieId, onBack }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [bufferedTime, setBufferedTime] = useState(0);
  const [isBuffering, setIsBuffering] = useState(false);

  const { getResumeTime } = usePlaybackResume(movieId);
  useVideoTracking(videoRef, movieId);

  let controlsTimeout: NodeJS.Timeout | null = null;

  // Handle resume playback
  useEffect(() => {
    if (videoRef.current) {
      const resumeTime = getResumeTime();
      if (resumeTime) {
        videoRef.current.currentTime = resumeTime;
      }
    }
  }, [getResumeTime]);

  // Auto-hide controls on mouse move
  const handleMouseMove = useCallback(() => {
    setShowControls(true);
    if (controlsTimeout) clearTimeout(controlsTimeout);
    if (isPlaying) {
      controlsTimeout = setTimeout(() => setShowControls(false), 3000);
    }
  }, [isPlaying]);

  // Handle keyboard controls
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (!videoRef.current) return;

    switch (e.key) {
      case ' ':
      case 'k':
        e.preventDefault();
        setIsPlaying(!isPlaying);
        break;
      case 'm':
        e.preventDefault();
        setIsMuted(!isMuted);
        break;
      case 'f':
        e.preventDefault();
        handleFullscreen();
        break;
      case 'ArrowLeft':
        e.preventDefault();
        videoRef.current.currentTime = Math.max(0, videoRef.current.currentTime - 10);
        break;
      case 'ArrowRight':
        e.preventDefault();
        videoRef.current.currentTime = Math.min(duration, videoRef.current.currentTime + 10);
        break;
      case 'ArrowUp':
        e.preventDefault();
        setVolume(Math.min(1, volume + 0.1));
        break;
      case 'ArrowDown':
        e.preventDefault();
        setVolume(Math.max(0, volume - 0.1));
        break;
      case '>':
        e.preventDefault();
        setPlaybackRate(Math.min(2, playbackRate + 0.25));
        break;
      case '<':
        e.preventDefault();
        setPlaybackRate(Math.max(0.25, playbackRate - 0.25));
        break;
      case 'Escape':
        e.preventDefault();
        if (isFullscreen) {
          handleFullscreen();
        } else {
          onBack?.();
        }
        break;
    }
  }, [isPlaying, isMuted, isFullscreen, volume, playbackRate, duration, onBack]);

  // Update video properties
  useEffect(() => {
    if (!videoRef.current) return;
    videoRef.current.volume = volume;
    videoRef.current.muted = isMuted;
    videoRef.current.playbackRate = playbackRate;
  }, [volume, isMuted, playbackRate]);

  // Handle play/pause
  useEffect(() => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.play().catch(() => {
        setIsPlaying(false);
      });
    } else {
      videoRef.current.pause();
    }
  }, [isPlaying]);

  // Fullscreen
  const handleFullscreen = useCallback(() => {
    if (!containerRef.current) return;
    if (!isFullscreen) {
      containerRef.current.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
    setIsFullscreen(!isFullscreen);
  }, [isFullscreen]);

  // Format time
  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}` : `${m}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full bg-black overflow-hidden group"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        if (isPlaying) setShowControls(false);
      }}
    >
      {/* Video Element */}
      <video
        ref={videoRef}
        className="w-full h-full"
        poster={poster}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={(e) => {
          setCurrentTime(e.currentTarget.currentTime);
        }}
        onLoadedMetadata={(e) => {
          setDuration(e.currentTarget.duration);
        }}
        onProgress={(e) => {
          if (e.currentTarget.buffered.length > 0) {
            setBufferedTime(e.currentTarget.buffered.end(e.currentTarget.buffered.length - 1));
          }
        }}
        onWaiting={() => setIsBuffering(true)}
        onCanPlay={() => setIsBuffering(false)}
        onKeyDown={handleKeyDown}
        tabIndex={0}
      >
        <source src={src} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Loading Indicator */}
      {isBuffering && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-accent border-t-transparent" />
        </div>
      )}

      {/* Controls */}
      <div
        className={`absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20 transition-opacity duration-300 ${
          showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Top Controls */}
        <div className="absolute top-0 left-0 right-0 p-6 flex items-center justify-between">
          <button
            onClick={onBack}
            className="text-white text-2xl hover:text-accent transition-colors p-2 hover:bg-white/10 rounded-lg"
            title="Back (Esc)"
          >
            ← Back
          </button>
          <h2 className="text-2xl font-bold text-white text-center flex-1 text-balance">{title}</h2>
          <div className="w-12" />
        </div>

        {/* Progress Bar */}
        <div className="absolute bottom-20 left-0 right-0 px-6">
          <div className="relative h-1 bg-white/30 rounded-full group/progress cursor-pointer hover:h-2 transition-all">
            {/* Buffered */}
            <div className="absolute h-full bg-white/50 rounded-full" style={{ width: `${(bufferedTime / duration) * 100}%` }} />
            {/* Progress */}
            <div className="absolute h-full bg-accent rounded-full" style={{ width: `${(currentTime / duration) * 100}%` }} />
            {/* Scrubber */}
            <div
              className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-accent rounded-full shadow-lg opacity-0 group-hover/progress:opacity-100 transition-opacity"
              style={{ left: `calc(${(currentTime / duration) * 100}% - 8px)` }}
            />
          </div>
        </div>

        {/* Bottom Controls */}
        <div className="absolute bottom-0 left-0 right-0 p-6 flex items-center justify-between gap-4">
          {/* Play/Pause */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="text-white text-3xl hover:text-accent transition-colors p-2 hover:bg-white/10 rounded-lg"
            title={isPlaying ? 'Pause (Space)' : 'Play (Space)'}
          >
            {isPlaying ? '⏸' : '▶'}
          </button>

          {/* Time */}
          <div className="text-white text-sm font-mono">
            {formatTime(currentTime)} / {formatTime(duration)}
          </div>

          <div className="flex-1" />

          {/* Volume */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="text-white text-2xl hover:text-accent transition-colors p-2 hover:bg-white/10 rounded-lg"
              title={isMuted ? 'Unmute (M)' : 'Mute (M)'}
            >
              {isMuted ? '🔇' : '🔊'}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-20 cursor-pointer"
              title="Volume"
            />
          </div>

          {/* Playback Rate */}
          <select
            value={playbackRate}
            onChange={(e) => setPlaybackRate(parseFloat(e.target.value))}
            className="text-white text-sm bg-white/10 hover:bg-white/20 px-3 py-1 rounded-lg transition-colors"
            title="Playback Speed"
          >
            <option value="0.25">0.25x</option>
            <option value="0.5">0.5x</option>
            <option value="0.75">0.75x</option>
            <option value="1">1x</option>
            <option value="1.25">1.25x</option>
            <option value="1.5">1.5x</option>
            <option value="2">2x</option>
          </select>

          {/* Fullscreen */}
          <button
            onClick={handleFullscreen}
            className="text-white text-2xl hover:text-accent transition-colors p-2 hover:bg-white/10 rounded-lg"
            title="Fullscreen (F)"
          >
            {isFullscreen ? '⛶' : '⛶'}
          </button>
        </div>
      </div>

      {/* Center Play Button */}
      {!isPlaying && (
        <div className="absolute inset-0 flex items-center justify-center cursor-pointer" onClick={() => setIsPlaying(true)}>
          <div className="text-7xl text-white/80 hover:text-accent/80 transition-colors drop-shadow-lg">▶</div>
        </div>
      )}

      {/* Keyboard Help */}
      <div className="absolute bottom-6 left-6 text-xs text-gray-400 opacity-0 hover:opacity-100 transition-opacity pointer-events-none">
        <p>Space/K: Play | M: Mute | F: Fullscreen | ←/→: Seek | ↑/↓: Volume | Esc: Back</p>
      </div>
    </div>
  );
}
