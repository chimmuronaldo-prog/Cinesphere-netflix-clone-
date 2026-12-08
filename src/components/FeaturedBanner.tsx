import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { Bookmark, Check, ChevronLeft, ChevronRight, Film, Play, Star } from 'lucide-react';
import type { MediaItem } from '../types/media';
import { useApp } from '../context/useApp';
import { MediaImage } from './MediaImage';

interface FeaturedBannerProps {
  featured: MediaItem;
  sideCards: MediaItem[];
}

export const FeaturedBanner: React.FC<FeaturedBannerProps> = ({ featured, sideCards }) => {
  const containerRef = useRef<HTMLElement>(null);
  const [deckOffset, setDeckOffset] = useState(0);
  const [activeFeatured, setActiveFeatured] = useState<MediaItem>(featured);
  const { openPlayer, openTrailer, toggleWishlist, isInWishlist } = useApp();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  const visibleCards = [
    sideCards[deckOffset % sideCards.length],
    sideCards[(deckOffset + 1) % sideCards.length],
  ].filter(Boolean);

  const saved = isInWishlist(activeFeatured.id);

  const shiftDeck = (dir: 'prev' | 'next') => {
    setDeckOffset((prev) =>
      dir === 'next' ? (prev + 1) % sideCards.length : (prev - 1 + sideCards.length) % sideCards.length
    );
  };

  return (
    <section
      ref={containerRef}
      aria-label="Most Watched Featured Section"
      className="relative my-6 w-full overflow-hidden bg-[#050505] py-14 sm:py-20"
    >
      {/* Parallax Cinematic Backdrop */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 -inset-y-12 pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFeatured.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="h-full w-full"
          >
            <MediaImage
              src={activeFeatured.backdropUrl}
              alt={activeFeatured.title}
              className="h-full w-full object-cover object-center opacity-55"
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Atmospheric Dark Gradient Overlays matching reference */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/75 to-[#050505]/45" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8">
          {/* Left Content */}
          <div className="lg:col-span-6">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#D0C8DC]">
              This month&apos;s most watched
            </p>
            <p className="mt-1 text-xs text-[#A6A0B0]">
              Stream the global phenomenon in 4K HDR
            </p>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeFeatured.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
              >
                <div className="mt-6 flex items-center gap-2 text-xs text-[#A6A0B0]">
                  <span>{activeFeatured.year}</span>
                  {activeFeatured.id !== featured.id && (
                    <button
                      type="button"
                      onClick={() => setActiveFeatured(featured)}
                      className="ml-2 rounded-full border border-[#8500FF]/50 bg-[#8500FF]/15 px-2.5 py-0.5 text-[11px] text-[#D7B3FF] hover:bg-[#8500FF]/30 cursor-pointer"
                    >
                      Back to {featured.title}
                    </button>
                  )}
                </div>

                <h2 className="mt-1 text-3xl sm:text-4xl md:text-[44px] font-bold tracking-tight text-white">
                  {activeFeatured.title}
                </h2>

                <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#D6D1E0]">
                  <span className="inline-flex items-center gap-1 font-semibold text-white">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {activeFeatured.rating.toFixed(1)}
                  </span>
                  <span className="text-white/30">•</span>
                  <span>
                    {activeFeatured.seasons
                      ? `${activeFeatured.seasons} Seasons${
                          activeFeatured.episodesCount
                            ? ` • ${activeFeatured.episodesCount} Episodes`
                            : ''
                        }`
                      : activeFeatured.duration || 'Feature Film'}
                  </span>
                  <span className="text-white/30">•</span>
                  <span>{activeFeatured.genres.join(', ')}</span>
                </div>

                <p className="mt-3.5 max-w-lg text-xs sm:text-sm leading-relaxed text-[#A6A0B0]">
                  {activeFeatured.description}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => openPlayer(activeFeatured)}
                    className="btn-purple-primary inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-xs sm:text-sm font-semibold text-white cursor-pointer"
                  >
                    <Play className="h-4 w-4 fill-white" />
                    <span>Play Now</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => openTrailer(activeFeatured)}
                    className="btn-glass-secondary inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-xs sm:text-sm font-medium text-white cursor-pointer"
                  >
                    <Film className="h-4 w-4 text-[#C285FF]" />
                    <span>Watch Trailer</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(activeFeatured)}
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

          {/* Right Content: Two Large Overlapping/Paired Featured Poster Cards */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-end">
            <div className="relative flex items-center justify-center sm:justify-end gap-4 sm:gap-6 w-full max-w-[540px]">
              {visibleCards.map((card, idx) => {
                const isSelected = activeFeatured.id === card.id;
                return (
                  <motion.div
                    key={card.id}
                    whileHover={{ y: -8, scale: 1.02 }}
                    transition={{ duration: 0.28 }}
                    onClick={() => setActiveFeatured(card)}
                    className={`group relative w-[47%] max-w-[238px] cursor-pointer overflow-hidden rounded-2xl border-2 bg-[#100818] transition-all duration-300 ${
                      idx === 0 ? 'lg:-mr-2 z-10' : 'z-20'
                    } ${
                      isSelected
                        ? 'border-[#8500FF] shadow-[0_0_32px_rgba(133,0,255,0.62)]'
                        : 'border-[#8500FF]/60 shadow-[0_0_24px_rgba(133,0,255,0.35)] hover:border-[#A94DFF]'
                    }`}
                  >
                    <div className="aspect-[2/3] w-full overflow-hidden">
                      <MediaImage
                        src={card.posterUrl}
                        alt={card.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent p-3.5">
                      <p className="truncate text-sm font-semibold text-white">{card.title}</p>
                      <div className="mt-1 flex items-center justify-between text-[11px] text-[#C8BFE0]">
                        <span>{card.year}</span>
                        <Link
                          to={`/title/${card.id}`}
                          onClick={(e) => e.stopPropagation()}
                          className="text-[#C285FF] hover:underline"
                        >
                          Details →
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Circular Prev/Next Controls underneath right cards */}
            <div className="mt-5 flex items-center gap-2.5 self-center lg:self-end lg:pr-4">
              <button
                type="button"
                onClick={() => shiftDeck('prev')}
                aria-label="Previous featured show"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#8500FF]/50 bg-[#100818]/90 text-white/85 transition-all hover:border-[#8500FF] hover:bg-[#8500FF] hover:shadow-[0_0_16px_rgba(133,0,255,0.6)] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => shiftDeck('next')}
                aria-label="Next featured show"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#8500FF]/50 bg-[#100818]/90 text-white/85 transition-all hover:border-[#8500FF] hover:bg-[#8500FF] hover:shadow-[0_0_16px_rgba(133,0,255,0.6)] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
