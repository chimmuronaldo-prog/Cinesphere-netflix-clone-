import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Bookmark, Check, Film, Play, Star } from 'lucide-react';
import { findMediaById } from '../services/tmdb';
import { ALL_CATALOG_ITEMS } from '../data/shows';
import { useApp } from '../context/useApp';
import { MovieCarousel } from '../components/MovieCarousel';
import { MediaImage } from '../components/MediaImage';
import { api } from '../services/api';
import type { MediaItem } from '../types/media';

export const TitleDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const localItem = id ? findMediaById(id) : undefined;
  const [liveData, setLiveData] = useState<{ item: MediaItem; related: MediaItem[] } | null>(null);
  const { openPlayer, openTrailer, toggleWishlist, isInWishlist } = useApp();

  useEffect(() => {
    if (!id) return;
    let active = true;
    api
      .getMediaById(id)
      .then((res) => {
        if (active && res.item) setLiveData(res);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [id]);

  const item = liveData?.item || localItem;

  if (!item) {
    return (
      <main className="min-h-screen bg-[#050505] pt-32 pb-20 px-4 text-center">
        <h1 className="text-2xl font-bold text-white">Title not found</h1>
        <p className="mt-2 text-sm text-[#A6A0B0]">
          The movie or series you requested could not be located.
        </p>
        <Link
          to="/"
          className="btn-purple-primary mt-6 inline-block rounded-md px-5 py-2.5 text-xs font-semibold text-white"
        >
          Back to Home
        </Link>
      </main>
    );
  }

  const saved = isInWishlist(item.id);
  const related =
    liveData?.related ||
    ALL_CATALOG_ITEMS.filter(
      (other) =>
        other.id !== item.id &&
        other.genres.some((g) => item.genres.includes(g))
    ).slice(0, 8);

  return (
    <main className="min-h-screen bg-[#050505] pb-16">
      {/* Hero Backdrop */}
      <section className="relative min-h-[540px] w-full overflow-hidden pt-24 pb-14">
        <MediaImage
          src={item.backdropUrl}
          alt={item.title}
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/80 to-[#050505]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/70" />

        <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#C8BFE0] hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Browse</span>
          </Link>

          <div className="mt-8 flex flex-col md:flex-row gap-8 items-start">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-44 sm:w-56 shrink-0 overflow-hidden rounded-2xl border border-[#8500FF]/50 bg-[#100818] shadow-[0_0_32px_rgba(133,0,255,0.35)]"
            >
              <MediaImage
                src={item.posterUrl}
                alt={item.title}
                className="aspect-[2/3] w-full object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="max-w-2xl"
            >
              <div className="flex flex-wrap items-center gap-2.5 text-xs">
                <span className="rounded bg-[#8500FF] px-2.5 py-0.5 font-semibold uppercase tracking-wider text-white">
                  {item.type === 'tv' ? 'Series' : 'Movie'}
                </span>
                {item.maturityRating && (
                  <span className="rounded border border-white/25 px-2 py-0.5 text-white/85">
                    {item.maturityRating}
                  </span>
                )}
                <span className="text-[#A6A0B0]">{item.year}</span>
              </div>

              <h1 className="mt-3 text-3xl sm:text-5xl font-bold text-white">{item.title}</h1>

              <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-[#D6D1E0]">
                <span className="inline-flex items-center gap-1 font-semibold text-white">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  {item.rating.toFixed(1)}
                </span>
                <span className="text-white/30">•</span>
                <span>{item.genres.join(', ')}</span>
                <span className="text-white/30">•</span>
                <span>
                  {item.type === 'tv' && item.seasons
                    ? `${item.seasons} ${item.seasons === 1 ? 'Season' : 'Seasons'}`
                    : item.duration || '2h 15m'}
                </span>
              </div>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#B6B0C2]">
                {item.description}
              </p>

              {item.directorOrCreator && (
                <p className="mt-3 text-xs text-[#A6A0B0]">
                  <span className="font-semibold text-white">
                    {item.type === 'tv' ? 'Creator:' : 'Director:'}
                  </span>{' '}
                  {item.directorOrCreator}
                </p>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => openPlayer(item)}
                  className="btn-purple-primary inline-flex items-center gap-2 rounded-md px-6 py-2.5 text-sm font-semibold text-white cursor-pointer"
                >
                  <Play className="h-4 w-4 fill-white" />
                  <span>Play Now</span>
                </button>
                <button
                  type="button"
                  onClick={() => openTrailer(item)}
                  className="btn-glass-secondary inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-sm font-medium text-white cursor-pointer"
                >
                  <Film className="h-4 w-4 text-[#C285FF]" />
                  <span>Watch Trailer</span>
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(item)}
                  className={`btn-glass-outline inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-sm font-medium cursor-pointer ${
                    saved ? 'border-[#8500FF] bg-[#8500FF]/25 text-white' : 'text-white'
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
          </div>
        </div>
      </section>

      {/* Cast & Episodes if available */}
      {(item.cast?.length || item.episodes?.length) && (
        <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12 py-6 space-y-8">
          {item.cast && item.cast.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold text-white">Featured Cast</h2>
              <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {item.cast.map((c) => (
                  <div
                    key={c.name}
                    className="rounded-xl border border-white/10 bg-[#100818] p-3.5"
                  >
                    <p className="text-sm font-semibold text-white">{c.name}</p>
                    <p className="mt-0.5 text-xs text-[#A6A0B0]">{c.role}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {item.episodes && item.episodes.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold text-white">Episodes</h2>
              <div className="mt-3 space-y-3">
                {item.episodes.map((ep) => (
                  <div
                    key={ep.number}
                    onClick={() => openPlayer(item)}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#100818] p-4 hover:border-[#8500FF]/70 cursor-pointer transition-colors"
                  >
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {ep.number}. {ep.title}
                      </p>
                      <p className="mt-1 text-xs text-[#A6A0B0]">{ep.synopsis}</p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-xs text-[#A6A0B0]">{ep.duration}</span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#8500FF] text-white">
                        <Play className="h-3.5 w-3.5 fill-white ml-0.5" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Related Titles */}
      {related.length > 0 && (
        <MovieCarousel
          title="More Like This"
          items={related}
          variant="portrait"
        />
      )}
    </main>
  );
};
