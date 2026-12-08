import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Play, Search, Star, X } from 'lucide-react';
import { useApp } from '../context/useApp';
import { searchCatalog } from '../services/tmdb';
import { api } from '../services/api';
import type { MediaItem } from '../types/media';
import { MediaImage } from './MediaImage';

const QUICK_GENRES = ['Action', 'Sci-Fi', 'Crime', 'Adventure', 'Fantasy', 'Thriller'];

export const SearchModal: React.FC = () => {
  const { isSearchOpen, closeSearch, openPlayer } = useApp();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const handleClose = () => {
    setQuery('');
    closeSearch();
  };

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [isSearchOpen]);

  useEffect(() => {
    if (!isSearchOpen) return;
    let cancelled = false;
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await api.listMedia({ search: query });
        if (!cancelled && res.items?.length) {
          setResults(res.items.slice(0, 12));
          setLoading(false);
          return;
        }
      } catch {
        // fall through to local/TMDB searchCatalog
      }
      const items = await searchCatalog(query);
      if (!cancelled) {
        setResults(items.slice(0, 12));
        setLoading(false);
      }
    }, 120);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query, isSearchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchOpen) handleClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 z-[75] flex items-start justify-center bg-black/85 px-4 pt-16 sm:pt-24 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: -18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl overflow-hidden rounded-2xl border border-[#8500FF]/45 bg-[#100818] shadow-[0_28px_90px_rgba(133,0,255,0.35)]"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
              <Search className="h-5 w-5 text-[#C285FF] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search movies, series, genres, or years..."
                className="w-full bg-transparent text-sm sm:text-base text-white placeholder:text-[#A6A0B0] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="text-xs text-[#A6A0B0] hover:text-white cursor-pointer"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close search"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white/80 hover:bg-[#8500FF] hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Quick Genre Chips */}
            <div className="flex flex-wrap items-center gap-2 border-b border-white/10 bg-[#0b0512] px-5 py-3">
              <span className="text-[11px] font-medium uppercase tracking-wider text-[#A6A0B0] mr-1">
                Quick Filter:
              </span>
              {QUICK_GENRES.map((genre) => (
                <button
                  key={genre}
                  type="button"
                  onClick={() => setQuery(genre)}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    query.toLowerCase() === genre.toLowerCase()
                      ? 'border-[#8500FF] bg-[#8500FF] text-white'
                      : 'border-white/15 bg-white/5 text-[#D0C8DC] hover:border-[#8500FF]/60 hover:text-white'
                  }`}
                >
                  {genre}
                </button>
              ))}
            </div>

            {/* Results */}
            <div className="max-h-[60vh] overflow-y-auto p-4 sm:p-5">
              {loading ? (
                <p className="py-10 text-center text-sm text-[#A6A0B0]">Searching CineSphere catalog...</p>
              ) : results.length === 0 ? (
                <p className="py-10 text-center text-sm text-[#A6A0B0]">
                  No movies or shows matched &ldquo;{query}&rdquo;.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {results.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => {
                        closeSearch();
                        navigate(`/title/${item.id}`);
                      }}
                      className="group flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#07040b] p-2.5 transition-all hover:border-[#8500FF]/70 hover:bg-[#170c26] cursor-pointer"
                    >
                      <div className="h-16 w-12 shrink-0 overflow-hidden rounded-lg bg-[#100818]">
                        <MediaImage
                          src={item.posterUrl}
                          alt={item.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-white group-hover:text-[#C88BFF]">
                          {item.title}
                        </p>
                        <div className="mt-1 flex items-center gap-2 text-xs text-[#A6A0B0]">
                          <span>{item.year}</span>
                          <span>•</span>
                          <span className="inline-flex items-center gap-0.5 text-white/90">
                            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                            {item.rating.toFixed(1)}
                          </span>
                          <span>•</span>
                          <span className="truncate uppercase text-[10px]">
                            {item.type === 'tv' ? 'Series' : 'Movie'}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          closeSearch();
                          openPlayer(item);
                        }}
                        aria-label={`Play ${item.title}`}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#8500FF]/25 text-[#D2A3FF] transition-colors group-hover:bg-[#8500FF] group-hover:text-white cursor-pointer"
                      >
                        <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
