import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bookmark, Check, Film, Play, SlidersHorizontal, Star } from 'lucide-react';
import { CURATED_MOVIES, HERO_FEATURED_MOVIES, LATEST_RELEASES } from '../data/movies';
import { useApp } from '../context/useApp';
import { MediaImage } from '../components/MediaImage';
import { api } from '../services/api';
import type { MediaItem } from '../types/media';

const GENRES = ['All', 'Action', 'Adventure', 'Sci-Fi', 'Crime', 'Drama', 'Fantasy', 'Mystery', 'Thriller', 'Comedy'];

export const Movies: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialGenre = searchParams.get('genre') || 'All';
  const [selectedGenre, setSelectedGenre] = useState(initialGenre);
  const [sortBy, setSortBy] = useState<'rating' | 'year' | 'title'>('rating');
  const [liveMovies, setLiveMovies] = useState<MediaItem[] | null>(null);
  const { openPlayer, openTrailer, toggleWishlist, isInWishlist } = useApp();

  useEffect(() => {
    let active = true;
    api
      .listMedia({ type: 'movie', genre: selectedGenre, sort: sortBy })
      .then((res) => {
        if (active && res.items) setLiveMovies(res.items);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [selectedGenre, sortBy]);

  const allMovies = useMemo(() => {
    const combined = [...HERO_FEATURED_MOVIES, ...LATEST_RELEASES, ...CURATED_MOVIES].filter(
      (item) => item.type === 'movie'
    );
    return Array.from(new Map(combined.map((m) => [m.id, m])).values());
  }, []);

  const filtered = useMemo(() => {
    if (liveMovies) return liveMovies;
    const list =
      selectedGenre === 'All'
        ? allMovies
        : allMovies.filter((m) =>
            m.genres.some((g) => g.toLowerCase() === selectedGenre.toLowerCase())
          );

    return [...list].sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'year') return b.year - a.year;
      return a.title.localeCompare(b.title);
    });
  }, [liveMovies, allMovies, selectedGenre, sortBy]);

  const handleGenreChange = (genre: string) => {
    setSelectedGenre(genre);
    if (genre === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ genre });
    }
  };

  return (
    <main className="min-h-screen bg-[#050505] pt-24 pb-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#C285FF]">
              4K Ultra HD Collection
            </p>
            <h1 className="mt-1 text-3xl sm:text-4xl font-bold text-white">Movies</h1>
            <p className="mt-1.5 text-sm text-[#A6A0B0]">
              Explore critically acclaimed cinema, blockbusters, and director’s cuts.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <SlidersHorizontal className="h-4 w-4 text-[#A6A0B0]" />
            <label htmlFor="movie-sort" className="text-xs text-[#A6A0B0]">
              Sort by:
            </label>
            <select
              id="movie-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="rounded-lg border border-white/15 bg-[#100818] px-3 py-2 text-xs font-medium text-white focus:border-[#8500FF] focus:outline-none cursor-pointer"
            >
              <option value="rating">Top Rated</option>
              <option value="year">Newest First</option>
              <option value="title">A – Z</option>
            </select>
          </div>
        </div>

        {/* Genre Filter Pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          {GENRES.map((genre) => {
            const active = selectedGenre.toLowerCase() === genre.toLowerCase();
            return (
              <button
                key={genre}
                type="button"
                onClick={() => handleGenreChange(genre)}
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

        {/* Grid */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5">
          {filtered.map((movie) => {
            const saved = isInWishlist(movie.id);
            return (
              <motion.article
                key={movie.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="group"
              >
                <div className="relative aspect-[2/3] overflow-hidden rounded-xl border border-white/10 bg-[#100818] poster-card-glow group-hover:border-[#8500FF]/85">
                  <Link to={`/title/${movie.id}`} className="block h-full w-full">
                    <MediaImage
                      src={movie.posterUrl}
                      alt={movie.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>

                  <div className="absolute bottom-2.5 inset-x-2.5 flex items-center justify-between opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openPlayer(movie)}
                        aria-label={`Play ${movie.title}`}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-[#8500FF] text-white hover:bg-[#9926FF] cursor-pointer"
                      >
                        <Play className="h-3.5 w-3.5 fill-white ml-0.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => openTrailer(movie)}
                        aria-label={`Watch trailer for ${movie.title}`}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/70 text-white hover:border-[#8500FF] cursor-pointer"
                      >
                        <Film className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(movie)}
                      aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
                      className={`flex h-8 w-8 items-center justify-center rounded-full border cursor-pointer ${
                        saved
                          ? 'border-[#8500FF] bg-[#8500FF] text-white'
                          : 'border-white/25 bg-black/70 text-white hover:border-[#8500FF]'
                      }`}
                    >
                      {saved ? <Check className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
                    </button>
                  </div>
                </div>

                <div className="mt-2.5">
                  <Link
                    to={`/title/${movie.id}`}
                    className="block truncate text-sm font-semibold text-white group-hover:text-[#C88BFF]"
                  >
                    {movie.title}
                  </Link>
                  <div className="mt-0.5 flex items-center justify-between text-xs text-[#A6A0B0]">
                    <span>{movie.year}</span>
                    <span className="inline-flex items-center gap-1 text-white/90">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      {movie.rating.toFixed(1)}
                    </span>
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
