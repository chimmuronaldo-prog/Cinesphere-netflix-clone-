import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bookmark, Check, Play, Star } from 'lucide-react';
import type { MediaItem } from '../types/media';
import { useApp } from '../context/useApp';
import { MediaImage } from './MediaImage';

interface MovieCardProps {
  item: MediaItem;
  variant?: 'portrait' | 'landscape';
  highlight?: boolean;
}

export const MovieCard: React.FC<MovieCardProps> = ({
  item,
  variant = 'portrait',
  highlight = false,
}) => {
  const { openPlayer, toggleWishlist, isInWishlist } = useApp();
  const saved = isInWishlist(item.id);

  if (variant === 'landscape') {
    return (
      <motion.article
        whileHover={{ y: -4 }}
        transition={{ duration: 0.25 }}
        className="group shrink-0 w-[260px] sm:w-[300px] md:w-[325px] lg:w-[340px]"
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/10 bg-[#100818] poster-card-glow group-hover:border-[#8500FF]/80">
          <Link to={`/title/${item.id}`} className="block h-full w-full">
            <MediaImage
              src={item.backdropUrl}
              alt={item.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
          </Link>

          {/* Hover Play + Wishlist Quick Actions */}
          <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                toggleWishlist(item);
              }}
              aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
              className={`flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-md transition-colors cursor-pointer ${
                saved
                  ? 'border-[#8500FF] bg-[#8500FF] text-white'
                  : 'border-white/25 bg-black/60 text-white hover:border-[#8500FF]'
              }`}
            >
              {saved ? <Check className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                openPlayer(item);
              }}
              aria-label={`Play ${item.title}`}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#8500FF] text-white shadow-[0_0_16px_rgba(133,0,255,0.7)] hover:bg-[#9926FF] cursor-pointer"
            >
              <Play className="h-3.5 w-3.5 fill-white ml-0.5" />
            </button>
          </div>
        </div>

        {/* Metadata below landscape card */}
        <div className="mt-2.5 px-0.5">
          <Link
            to={`/title/${item.id}`}
            className="block truncate text-sm sm:text-[15px] font-semibold text-white group-hover:text-[#C88BFF] transition-colors"
          >
            {item.title}
          </Link>
          <div className="mt-1 flex items-center gap-2 text-xs text-[#A6A0B0]">
            <span className="inline-flex items-center gap-1 font-medium text-white/90">
              <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
              {item.rating.toFixed(1)}
            </span>
            <span className="text-white/30">•</span>
            <span className="truncate">{item.genres.slice(0, 2).join(', ')}</span>
            <span className="text-white/30">•</span>
            <span className="shrink-0">
              {item.type === 'tv' && item.seasons
                ? `${item.seasons} ${item.seasons === 1 ? 'Season' : 'Seasons'}`
                : item.year}
            </span>
          </div>
        </div>
      </motion.article>
    );
  }

  // Portrait variant (6 cards visible across desktop)
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="group shrink-0 w-[148px] sm:w-[172px] md:w-[190px] lg:w-[calc((100%-5*16px)/6)]"
    >
      <div
        className={`relative aspect-[2/3] w-full overflow-hidden rounded-xl border bg-[#100818] poster-card-glow transition-all duration-300 ${
          highlight
            ? 'border-[#8500FF]/85 shadow-[0_0_24px_rgba(133,0,255,0.42)]'
            : 'border-white/10 group-hover:border-[#8500FF]/85'
        }`}
      >
        <Link to={`/title/${item.id}`} className="block h-full w-full">
          <MediaImage
            src={item.posterUrl}
            alt={item.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </Link>

        {/* Quick hover buttons */}
        <div className="absolute bottom-2.5 inset-x-2.5 flex items-center justify-between opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              openPlayer(item);
            }}
            className="inline-flex items-center gap-1 rounded-md bg-[#8500FF] px-2.5 py-1 text-[11px] font-semibold text-white shadow-[0_0_14px_rgba(133,0,255,0.75)] hover:bg-[#9622ff] cursor-pointer"
          >
            <Play className="h-3 w-3 fill-white" />
            <span>Play</span>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(item);
            }}
            aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
            className={`flex h-7 w-7 items-center justify-center rounded-full border backdrop-blur-md transition-colors cursor-pointer ${
              saved
                ? 'border-[#8500FF] bg-[#8500FF] text-white'
                : 'border-white/30 bg-black/65 text-white hover:border-[#8500FF]'
            }`}
          >
            {saved ? <Check className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {/* Movie Title, Year, Rating below poster */}
      <div className="mt-2.5 px-0.5">
        <Link
          to={`/title/${item.id}`}
          className="block truncate text-[13px] sm:text-sm font-semibold text-white group-hover:text-[#C88BFF] transition-colors"
        >
          {item.title}
        </Link>
        <div className="mt-0.5 flex items-center justify-between text-xs text-[#A6A0B0]">
          <span>{item.year}</span>
          <span className="inline-flex items-center gap-1 font-medium text-white/85">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            {item.rating.toFixed(1)}
          </span>
        </div>
      </div>
    </motion.article>
  );
};
