import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bookmark, Check, Film, Play, Star } from 'lucide-react';
import type { MediaItem } from '../types/media';
import { useApp } from '../context/useApp';
import { MediaImage } from './MediaImage';

interface HeroBannerProps {
  items: MediaItem[];
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ items }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const { openPlayer, openTrailer, toggleWishlist, isInWishlist } = useApp();

  useEffect(() => {
    if (items.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 7500);
    return () => clearInterval(timer);
  }, [items.length]);

  const current = items[activeIndex] || items[0];
  if (!current) return null;

  const saved = isInWishlist(current.id);

  return (
    <section
      aria-label="Featured Movie"
      className="relative w-full min-h-[560px] h-[82vh] md:h-[88vh] max-h-[860px] overflow-hidden bg-[#050505]"
    >
      {/* Background Cinematic Artwork with Crossfade */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
          className="absolute inset-0"
        >
          <MediaImage
            src={current.backdropUrl}
            alt={current.title}
            loading="eager"
            className="h-full w-full object-cover object-center md:object-[65%_25%]"
          />
          {/* Deep left-to-right & bottom-to-top cinematic gradients matching reference */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/20 to-[#050505]/55" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050505] to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Left-aligned Content */}
      <div className="relative z-10 mx-auto flex h-full w-full min-w-0 max-w-[1440px] flex-col justify-end px-4 pb-16 sm:px-6 md:pb-24 lg:px-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="w-full max-w-xl"
          >
            <p className="mb-1.5 text-xs sm:text-sm font-medium tracking-wider text-[#A6A0B0]">
              {current.year}
            </p>
            <h1 className="text-3xl sm:text-5xl md:text-[54px] font-bold tracking-tight text-white leading-[1.08]">
              {current.title}
            </h1>

            {/* Rating + Genres + Duration */}
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm text-[#D6D1E0]">
              <span className="inline-flex items-center gap-1 font-semibold text-white">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                {current.rating.toFixed(1)}
              </span>
              <span className="text-white/35">•</span>
              <span>{current.genres.join(', ')}</span>
              {current.duration && (
                <>
                  <span className="text-white/35">•</span>
                  <span className="text-[#A6A0B0]">{current.duration}</span>
                </>
              )}
            </div>

            {/* Short Description */}
            <p className="mt-3.5 text-xs sm:text-sm md:text-[15px] leading-relaxed text-[#A6A0B0] line-clamp-3 max-w-lg">
              {current.description}
            </p>

            {/* CTA Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openPlayer(current)}
                className="btn-purple-primary inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-xs sm:text-sm font-semibold text-white cursor-pointer"
              >
                <Play className="h-4 w-4 fill-white" />
                <span>Play Now</span>
              </button>

              <button
                type="button"
                onClick={() => openTrailer(current)}
                className="btn-glass-secondary inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-xs sm:text-sm font-medium text-white cursor-pointer"
              >
                <Film className="h-4 w-4 text-[#C285FF]" />
                <span>Watch Trailer</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(current)}
                className={`btn-glass-outline inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-xs sm:text-sm font-medium cursor-pointer ${
                  saved ? 'border-[#8500FF] bg-[#8500FF]/25 text-white' : 'text-white/90'
                }`}
              >
                {saved ? (
                  <>
                    <Check className="h-4 w-4 text-[#C285FF]" />
                    <span>In Wishlist</span>
                  </>
                ) : (
                  <>
                    <Bookmark className="h-4 w-4" />
                    <span>Add to Wishlist</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Center Carousel Pagination Indicators (5 dots) */}
      <div
        className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2.5"
        role="tablist"
        aria-label="Hero slide pagination"
      >
        {items.slice(0, 5).map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Show featured movie ${item.title}`}
              aria-selected={isActive}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'w-7 bg-[#8500FF] shadow-[0_0_12px_rgba(133,0,255,0.85)]'
                  : 'w-2.5 bg-white/75 hover:bg-white'
              }`}
            />
          );
        })}
      </div>
    </section>
  );
};
