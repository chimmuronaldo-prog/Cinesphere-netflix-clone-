import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Bookmark, Check, ChevronLeft, ChevronRight, Film, Play, Star } from 'lucide-react';
import { GENRE_CATEGORIES } from '../data/shows';
import { findMediaById } from '../services/tmdb';
import { useApp } from '../context/useApp';
import { MediaImage } from './MediaImage';

export const GenreSection: React.FC = () => {
  const [selectedGenreId, setSelectedGenreId] = useState<string>('adventure');
  const trackRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { openPlayer, openTrailer, toggleWishlist, isInWishlist } = useApp();

  const activeGenre =
    GENRE_CATEGORIES.find((g) => g.id === selectedGenreId) || GENRE_CATEGORIES[0];
  const featuredItem =
    findMediaById(activeGenre.featuredTitleId) || findMediaById('one-piece')!;
  const saved = isInWishlist(featuredItem.id);

  const scrollGenres = (dir: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === 'next' ? 320 : -320, behavior: 'smooth' });
  };

  return (
    <section
      aria-label="Explore Genres"
      className="relative my-6 w-full overflow-hidden bg-[#050505] py-14 sm:py-20"
    >
      {/* Full-width Cinematic Background Image (One Piece / Active Genre) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeGenre.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65 }}
          className="absolute inset-0 pointer-events-none"
        >
          <MediaImage
            src={featuredItem.backdropUrl}
            alt={featuredItem.title}
            className="h-full w-full object-cover object-center opacity-70"
          />
        </motion.div>
      </AnimatePresence>

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/70 to-[#050505]/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
        {/* Top Content */}
        <div className="max-w-xl">
          <p className="text-xs sm:text-sm font-semibold tracking-wide text-white/90">
            Explore Genres
          </p>
          <p className="mt-1 text-xs text-[#A6A0B0]">{activeGenre.tagline}</p>

          <AnimatePresence mode="wait">
            <motion.div
              key={featuredItem.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
            >
              <p className="mt-6 text-xs text-[#A6A0B0]">{featuredItem.year}</p>
              <h2 className="mt-1 text-3xl sm:text-4xl md:text-[42px] font-bold tracking-tight text-white">
                {featuredItem.title}
              </h2>

              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#D6D1E0]">
                <span className="inline-flex items-center gap-1 font-semibold text-white">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  {featuredItem.rating.toFixed(1)}
                </span>
                <span className="text-white/30">•</span>
                <span>{featuredItem.genres.join(', ')}</span>
                <span className="text-white/30">•</span>
                <span>
                  {featuredItem.seasons
                    ? `${featuredItem.seasons} ${featuredItem.seasons === 1 ? 'Season' : 'Seasons'}`
                    : featuredItem.duration}
                </span>
              </div>

              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#B6B0C2] line-clamp-3">
                {featuredItem.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => openPlayer(featuredItem)}
                  className="btn-purple-primary inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-xs sm:text-sm font-semibold text-white cursor-pointer"
                >
                  <Play className="h-4 w-4 fill-white" />
                  <span>Play Now</span>
                </button>

                <button
                  type="button"
                  onClick={() => openTrailer(featuredItem)}
                  className="btn-glass-secondary inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-xs sm:text-sm font-medium text-white cursor-pointer"
                >
                  <Film className="h-4 w-4 text-[#C285FF]" />
                  <span>Watch Trailer</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(featuredItem)}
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

        {/* Horizontal Genre Category Cards */}
        <div
          ref={trackRef}
          className="no-scrollbar mt-10 flex gap-4 overflow-x-auto scroll-smooth pb-2"
        >
          {GENRE_CATEGORIES.map((genre) => {
            const isActive = genre.id === selectedGenreId;
            return (
              <motion.button
                key={genre.id}
                type="button"
                whileHover={{ y: -3 }}
                onClick={() => setSelectedGenreId(genre.id)}
                onDoubleClick={() => navigate(`/movies?genre=${encodeURIComponent(genre.name)}`)}
                className={`group relative h-[98px] sm:h-[112px] w-[178px] sm:w-[205px] shrink-0 overflow-hidden rounded-xl border text-center transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'border-[#A94DFF] shadow-[0_0_26px_rgba(133,0,255,0.65)]'
                    : 'border-white/15 hover:border-[#8500FF]/80'
                }`}
              >
                <MediaImage
                  src={genre.imageUrl}
                  alt={genre.name}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div
                  className={`absolute inset-0 transition-colors duration-300 ${
                    isActive
                      ? 'bg-[#8500FF]/55 backdrop-blur-[1px]'
                      : 'bg-black/60 group-hover:bg-[#5C00B8]/55'
                  }`}
                />
                <div className="relative z-10 flex h-full flex-col items-center justify-center px-3">
                  <span className="text-sm sm:text-base font-semibold tracking-wide text-white drop-shadow">
                    {genre.name}
                  </span>
                  {isActive && (
                    <span
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/movies?genre=${encodeURIComponent(genre.name)}`);
                      }}
                      className="mt-1 text-[10px] font-medium uppercase tracking-widest text-white/90 underline underline-offset-2"
                    >
                      Browse {genre.name}
                    </span>
                  )}
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Centered Prev/Next Navigation Buttons below genre strip */}
        <div className="mt-5 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => scrollGenres('prev')}
            aria-label="Scroll genres left"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#8500FF]/55 bg-[#100818]/90 text-white/85 transition-all hover:border-[#8500FF] hover:bg-[#8500FF] hover:shadow-[0_0_16px_rgba(133,0,255,0.65)] cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollGenres('next')}
            aria-label="Scroll genres right"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#8500FF]/55 bg-[#100818]/90 text-white/85 transition-all hover:border-[#8500FF] hover:bg-[#8500FF] hover:shadow-[0_0_16px_rgba(133,0,255,0.65)] cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
