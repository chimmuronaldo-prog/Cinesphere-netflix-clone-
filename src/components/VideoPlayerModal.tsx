import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Captions,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useApp } from '../context/useApp';

export const VideoPlayerModal: React.FC = () => {
  const { activePlayer, closePlayer, showToast } = useApp();
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [quality, setQuality] = useState<'4K HDR' | '1080p' | '720p'>('4K HDR');
  const [subtitlesOn, setSubtitlesOn] = useState(true);
  const [activeEpisode, setActiveEpisode] = useState(1);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const handleClose = () => {
    setProgress(0);
    setCurrentTime(0);
    setIsPlaying(true);
    setActiveEpisode(1);
    closePlayer();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!activePlayer) return;
      if (e.key === 'Escape') handleClose();
      if (e.key === ' ') {
        e.preventDefault();
        togglePlay();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = videoRef.current;
    if (!v || !duration) return;
    const pct = Number(e.target.value);
    v.currentTime = (pct / 100) * duration;
    setProgress(pct);
  };

  const formatTime = (sec: number) => {
    if (!isFinite(sec) || sec <= 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleFullscreen = () => {
    const el = containerRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      el.requestFullscreen().catch(() => {});
    }
  };

  return (
    <AnimatePresence>
      {activePlayer && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/95 p-2 sm:p-6 backdrop-blur-lg"
        >
          <motion.div
            ref={containerRef}
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="relative flex w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-[#8500FF]/45 bg-[#08040e] shadow-[0_30px_100px_rgba(133,0,255,0.4)]"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#0d0618]/90 px-4 sm:px-6 py-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="rounded bg-[#8500FF] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                  CineSphere Player
                </span>
                <div className="truncate">
                  <p className="truncate text-sm sm:text-base font-semibold text-white">
                    {activePlayer.title}
                    {activePlayer.type === 'tv' ? ` — Episode ${activeEpisode}` : ''}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="hidden sm:inline-block rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[11px] text-[#A6A0B0]">
                  Licensed Demo Stream
                </span>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close player"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#8500FF] transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Video Stage */}
            <div className="relative aspect-video w-full bg-black group" onClick={togglePlay}>
              <video
                ref={videoRef}
                src={activePlayer.demoVideoUrl}
                poster={activePlayer.backdropUrl}
                autoPlay
                playsInline
                onTimeUpdate={() => {
                  const v = videoRef.current;
                  if (!v || !v.duration) return;
                  setCurrentTime(v.currentTime);
                  setDuration(v.duration);
                  setProgress((v.currentTime / v.duration) * 100);
                }}
                onLoadedMetadata={() => {
                  if (videoRef.current) setDuration(videoRef.current.duration);
                }}
                onEnded={() => setIsPlaying(false)}
                className="h-full w-full object-contain"
              />

              {/* Demo Subtitles Overlay */}
              {subtitlesOn && (
                <div className="pointer-events-none absolute bottom-16 inset-x-0 flex justify-center px-4">
                  <span className="rounded bg-black/75 px-3 py-1 text-xs sm:text-sm text-white/95 backdrop-blur-sm">
                    [Streaming {activePlayer.title} in {quality} • Dolby Atmos]
                  </span>
                </div>
              )}

              {/* Center Play Indicator when paused */}
              {!isPlaying && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/35">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#8500FF] text-white shadow-[0_0_32px_rgba(133,0,255,0.85)]">
                    <Play className="h-7 w-7 fill-white ml-1" />
                  </div>
                </div>
              )}
            </div>

            {/* Custom Controls Bar */}
            <div className="border-t border-white/10 bg-[#0d0618] px-4 sm:px-6 py-3.5 space-y-2.5">
              {/* Timeline Scrubber */}
              <div className="flex items-center gap-3">
                <span className="w-11 text-[11px] font-mono text-[#A6A0B0]">
                  {formatTime(currentTime)}
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={0.1}
                  value={progress}
                  onChange={handleSeek}
                  aria-label="Seek video timeline"
                  className="h-1.5 flex-1 accent-[#8500FF] cursor-pointer"
                />
                <span className="w-11 text-right text-[11px] font-mono text-[#A6A0B0]">
                  {formatTime(duration)}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 sm:gap-3">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pause' : 'Play'}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#8500FF] text-white hover:bg-[#9926FF] cursor-pointer"
                  >
                    {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-white ml-0.5" />}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (videoRef.current) {
                        videoRef.current.currentTime = Math.max(0, videoRef.current.currentTime - 10);
                      }
                    }}
                    title="Rewind 10s"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/85 hover:border-[#8500FF] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? 'Unmute' : 'Mute'}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/85 hover:border-[#8500FF] cursor-pointer"
                  >
                    {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  </button>
                </div>

                {/* Right: Episodes (if TV), Subtitles, Quality, Fullscreen */}
                <div className="flex flex-wrap items-center gap-2">
                  {activePlayer.type === 'tv' && (
                    <div className="flex items-center gap-1 rounded-md border border-white/15 bg-white/5 p-0.5">
                      {[1, 2, 3].map((ep) => (
                        <button
                          key={ep}
                          type="button"
                          onClick={() => {
                            setActiveEpisode(ep);
                            if (videoRef.current) {
                              videoRef.current.currentTime = 0;
                              videoRef.current.play().catch(() => {});
                              setIsPlaying(true);
                            }
                            showToast(`Playing ${activePlayer.title} — Episode ${ep}`);
                          }}
                          className={`rounded px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                            activeEpisode === ep
                              ? 'bg-[#8500FF] text-white'
                              : 'text-[#A6A0B0] hover:text-white'
                          }`}
                        >
                          Ep {ep}
                        </button>
                      ))}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setSubtitlesOn((s) => !s)}
                    className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      subtitlesOn
                        ? 'border-[#8500FF] bg-[#8500FF]/25 text-white'
                        : 'border-white/15 bg-white/5 text-[#A6A0B0]'
                    }`}
                  >
                    <Captions className="h-3.5 w-3.5" />
                    <span>CC</span>
                  </button>

                  <select
                    value={quality}
                    onChange={(e) => setQuality(e.target.value as typeof quality)}
                    aria-label="Stream quality"
                    className="rounded-md border border-white/15 bg-[#160b26] px-2.5 py-1.5 text-xs font-medium text-white focus:border-[#8500FF] focus:outline-none cursor-pointer"
                  >
                    <option value="4K HDR">4K HDR</option>
                    <option value="1080p">1080p HD</option>
                    <option value="720p">720p</option>
                  </select>

                  <button
                    type="button"
                    onClick={handleFullscreen}
                    aria-label="Toggle fullscreen"
                    className="flex h-8 w-8 items-center justify-center rounded-md border border-white/15 bg-white/5 text-white/85 hover:border-[#8500FF] cursor-pointer"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
