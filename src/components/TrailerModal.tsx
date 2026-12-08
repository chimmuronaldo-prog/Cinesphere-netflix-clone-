import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bookmark, Check, Play, Star, X } from 'lucide-react';
import { useApp } from '../context/useApp';
import { fetchTmdbTrailerKey } from '../services/tmdb';

export const TrailerModal: React.FC = () => {
  const { activeTrailer, closeTrailer, openPlayer, toggleWishlist, isInWishlist } = useApp();
  const [ytKey, setYtKey] = useState<string | undefined>(undefined);
  const [useNativeFallback, setUseNativeFallback] = useState(false);

  const handleClose = () => {
    setUseNativeFallback(false);
    setYtKey(undefined);
    closeTrailer();
  };

  useEffect(() => {
    if (!activeTrailer) return;
    let mounted = true;
    fetchTmdbTrailerKey(activeTrailer).then((key) => {
      if (mounted) setYtKey(key);
    });
    return () => {
      mounted = false;
    };
  }, [activeTrailer]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <AnimatePresence>
      {activeTrailer && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 12 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl overflow-hidden rounded-2xl border border-[#8500FF]/40 bg-[#100818] shadow-[0_24px_80px_rgba(133,0,255,0.35)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div className="flex items-center gap-3">
                <span className="rounded bg-[#8500FF]/25 border border-[#8500FF]/50 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#D3A6FF]">
                  Official Trailer
                </span>
                <h3 className="text-sm sm:text-base font-semibold text-white truncate">
                  {activeTrailer.title} ({activeTrailer.year})
                </h3>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close trailer"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white/80 hover:bg-[#8500FF] hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Video Container */}
            <div className="relative aspect-video w-full bg-black">
              {ytKey && !useNativeFallback ? (
                <iframe
                  src={`https://www.youtube.com/embed/${ytKey}?autoplay=1&rel=0&modestbranding=1`}
                  title={`${activeTrailer.title} Trailer`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              ) : (
                <video
                  src={activeTrailer.demoVideoUrl}
                  poster={activeTrailer.backdropUrl}
                  controls
                  autoPlay
                  className="h-full w-full object-cover"
                />
              )}
            </div>

            {/* Footer Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-4 bg-[#0a0510]">
              <div className="min-w-0">
                <div className="flex items-center gap-2.5 text-xs text-[#A6A0B0]">
                  <span className="inline-flex items-center gap-1 font-semibold text-white">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {activeTrailer.rating.toFixed(1)}
                  </span>
                  <span>•</span>
                  <span>{activeTrailer.genres.join(', ')}</span>
                  {ytKey && (
                    <>
                      <span>•</span>
                      <button
                        type="button"
                        onClick={() => setUseNativeFallback((v) => !v)}
                        className="text-[#C285FF] hover:underline cursor-pointer"
                      >
                        {useNativeFallback ? 'Use YouTube Embed' : 'Switch to Demo Stream'}
                      </button>
                    </>
                  )}
                </div>
                <p className="mt-1 text-xs text-[#A6A0B0] line-clamp-2">
                  {activeTrailer.description}
                </p>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => toggleWishlist(activeTrailer)}
                  className="btn-glass-outline inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-medium text-white cursor-pointer"
                >
                  {isInWishlist(activeTrailer.id) ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#C285FF]" />
                      <span>Saved</span>
                    </>
                  ) : (
                    <>
                      <Bookmark className="h-3.5 w-3.5" />
                      <span>Wishlist</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const item = activeTrailer;
                    closeTrailer();
                    openPlayer(item);
                  }}
                  className="btn-purple-primary inline-flex items-center gap-1.5 rounded-md px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                >
                  <Play className="h-3.5 w-3.5 fill-white" />
                  <span>Watch Full Feature</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
