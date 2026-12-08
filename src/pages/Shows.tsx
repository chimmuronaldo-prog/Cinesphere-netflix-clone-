import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bookmark, Check, Film, Play, Star } from 'lucide-react';
import { CURATED_SHOWS } from '../data/shows';
import { LATEST_RELEASES } from '../data/movies';
import { useApp } from '../context/useApp';
import { MediaImage } from '../components/MediaImage';
import { api } from '../services/api';
import type { MediaItem } from '../types/media';

const SHOW_GENRES = ['All', 'Crime', 'Drama', 'Fantasy', 'Sci-Fi', 'Adventure', 'Mystery', 'Action'];

export const Shows: React.FC = () => {
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [liveShows, setLiveShows] = useState<MediaItem[] | null>(null);
  const { openPlayer, openTrailer, toggleWishlist, isInWishlist } = useApp();

  useEffect(() => {
    let active = true;
    api
      .listMedia({ type: 'tv', genre: selectedGenre })
      .then((res) => {
        if (active && res.items) setLiveShows(res.items);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [selectedGenre]);

  const allShows = useMemo(() => {
    const combined = [...CURATED_SHOWS, ...LATEST_RELEASES.filter((x) => x.type === 'tv')];
    return Array.from(new Map(combined.map((s) => [s.id, s])).values());
  }, []);

  const filtered = useMemo(() => {
    if (liveShows) return liveShows;
    if (selectedGenre === 'All') return allShows;
    return allShows.filter((s) =>
      s.genres.some((g) => g.toLowerCase() === selectedGenre.toLowerCase())
    );
  }, [liveShows, allShows, selectedGenre]);

  return (
    <main className="min-h-screen bg-[#050505] pt-24 pb-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
        <div className="border-b border-white/10 pb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#C285FF]">
            Binge-Worthy Originals &amp; Series
          </p>
          <h1 className="mt-1 text-3xl sm:text-4xl font-bold text-white">TV Shows</h1>
          <p className="mt-1.5 text-sm text-[#A6A0B0]">
            Stream every season of iconic dramas, sci-fi epics, and fan-favorite anime.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {SHOW_GENRES.map((genre) => {
            const active = selectedGenre === genre;
            return (
              <button
                key={genre}
                type="button"
                onClick={() => setSelectedGenre(genre)}
                className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? 'border-[#8500FF] bg-[#8500FF] text-white shadow-[0_0_16px_rgba(133,0,255,0.5)]'
                    : 'border-white/15 bg-[#100818] text-[#A6A0B0] hover:border-[#8500FF]/60 hover:text-white'
                }`}
              >
                {genre}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((show) => {
            const saved = isInWishlist(show.id);
            return (
              <motion.article
                key={show.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#100818] poster-card-glow hover:border-[#8500FF]/75"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Link to={`/title/${show.id}`} className="block h-full w-full">
                    <MediaImage
                      src={show.backdropUrl}
                      alt={show.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#100818] via-transparent to-transparent" />
                  </Link>
                  <span className="absolute top-3 left-3 rounded-md bg-black/70 border border-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-md">
                    {show.seasons || 1} {(show.seasons || 1) === 1 ? 'Season' : 'Seasons'}
                  </span>
                </div>

                <div className="p-4 sm:p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Link
                        to={`/title/${show.id}`}
                        className="text-base sm:text-lg font-semibold text-white group-hover:text-[#C88BFF]"
                      >
                        {show.title}
                      </Link>
                      <div className="mt-1 flex items-center gap-2 text-xs text-[#A6A0B0]">
                        <span className="inline-flex items-center gap-1 font-medium text-white">
                          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                          {show.rating.toFixed(1)}
                        </span>
                        <span>•</span>
                        <span>{show.genres.join(', ')}</span>
                        <span>•</span>
                        <span>{show.year}</span>
                      </div>
                    </div>
                  </div>

                  <p className="mt-2.5 text-xs text-[#A6A0B0] line-clamp-2">{show.description}</p>

                  <div className="mt-4 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openPlayer(show)}
                      className="btn-purple-primary inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold text-white cursor-pointer"
                    >
                      <Play className="h-3.5 w-3.5 fill-white" />
                      <span>Play S1 E1</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openTrailer(show)}
                      className="btn-glass-secondary inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium text-white cursor-pointer"
                    >
                      <Film className="h-3.5 w-3.5 text-[#C285FF]" />
                      <span>Trailer</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(show)}
                      aria-label="Toggle wishlist"
                      className={`ml-auto flex h-8 w-8 items-center justify-center rounded-full border cursor-pointer ${
                        saved
                          ? 'border-[#8500FF] bg-[#8500FF] text-white'
                          : 'border-white/20 bg-white/5 text-white hover:border-[#8500FF]'
                      }`}
                    >
                      {saved ? <Check className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </main>
  );
};
