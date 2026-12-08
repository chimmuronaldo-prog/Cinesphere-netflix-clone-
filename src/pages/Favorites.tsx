import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bookmark, Play, Star, Trash2 } from 'lucide-react';
import { useApp } from '../context/useApp';
import { findMediaById } from '../services/tmdb';
import type { MediaItem } from '../types/media';
import { MediaImage } from '../components/MediaImage';
import { api, getStoredToken } from '../services/api';

export const Favorites: React.FC = () => {
  const { wishlistIds, toggleWishlist, openPlayer } = useApp();
  const [filter, setFilter] = useState<'all' | 'movie' | 'tv'>('all');
  const [serverItems, setServerItems] = useState<MediaItem[] | null>(null);

  useEffect(() => {
    if (!getStoredToken()) return;
    let active = true;
    api
      .getWishlist()
      .then((res) => {
        if (active && res.items) setServerItems(res.items);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [wishlistIds]);

  const savedItems = useMemo(() => {
    const items =
      serverItems && getStoredToken()
        ? serverItems
        : wishlistIds
            .map((id) => findMediaById(id))
            .filter((x): x is MediaItem => Boolean(x));

    if (filter === 'all') return items;
    return items.filter((item) => item.type === filter);
  }, [serverItems, wishlistIds, filter]);

  return (
    <main className="min-h-screen bg-[#050505] pt-24 pb-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#C285FF]">
              Personal Watchlist
            </p>
            <h1 className="mt-1 text-3xl sm:text-4xl font-bold text-white">My Favorites</h1>
            <p className="mt-1.5 text-sm text-[#A6A0B0]">
              Movies and series saved for your next cinema night.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {(['all', 'movie', 'tv'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`rounded-full border px-4 py-1.5 text-xs font-medium capitalize transition-all cursor-pointer ${
                  filter === tab
                    ? 'border-[#8500FF] bg-[#8500FF] text-white'
                    : 'border-white/15 bg-[#100818] text-[#A6A0B0] hover:text-white'
                }`}
              >
                {tab === 'all' ? 'All Saved' : tab === 'movie' ? 'Movies' : 'TV Shows'}
              </button>
            ))}
          </div>
        </div>

        {savedItems.length === 0 ? (
          <div className="mt-16 flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#100818]/60 py-16 px-6 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#8500FF]/20 text-[#C88BFF]">
              <Bookmark className="h-6 w-6" />
            </span>
            <h2 className="mt-4 text-lg font-semibold text-white">Your Favorites list is empty</h2>
            <p className="mt-1.5 max-w-md text-sm text-[#A6A0B0]">
              Click &ldquo;Add to Wishlist&rdquo; on any movie or series to curate your personal watchlist.
            </p>
            <Link
              to="/movies"
              className="btn-purple-primary mt-6 rounded-md px-5 py-2.5 text-xs font-semibold text-white"
            >
              Explore Movies &amp; Shows
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5">
            {savedItems.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="group"
              >
                <div className="relative aspect-[2/3] overflow-hidden rounded-xl border border-white/10 bg-[#100818] poster-card-glow group-hover:border-[#8500FF]/85">
                  <Link to={`/title/${item.id}`} className="block h-full w-full">
                    <MediaImage
                      src={item.posterUrl}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-65 group-hover:opacity-95" />
                  </Link>

                  <div className="absolute bottom-2.5 inset-x-2.5 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => openPlayer(item)}
                      className="inline-flex items-center gap-1 rounded-md bg-[#8500FF] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#9926FF] cursor-pointer"
                    >
                      <Play className="h-3 w-3 fill-white" />
                      <span>Play</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(item)}
                      aria-label={`Remove ${item.title}`}
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white/80 hover:border-rose-500 hover:bg-rose-500/80 hover:text-white cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="mt-2.5">
                  <Link
                    to={`/title/${item.id}`}
                    className="block truncate text-sm font-semibold text-white group-hover:text-[#C88BFF]"
                  >
                    {item.title}
                  </Link>
                  <div className="mt-0.5 flex items-center justify-between text-xs text-[#A6A0B0]">
                    <span>{item.year}</span>
                    <span className="inline-flex items-center gap-1 text-white/90">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      {item.rating.toFixed(1)}
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};
