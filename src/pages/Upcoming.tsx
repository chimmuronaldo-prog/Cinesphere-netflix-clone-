import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bell, BellRing, Bookmark, Calendar, Check, Film } from 'lucide-react';
import { UPCOMING_RELEASES } from '../data/movies';
import { useApp } from '../context/useApp';
import { MediaImage } from '../components/MediaImage';
import { api } from '../services/api';
import type { MediaItem } from '../types/media';

export const Upcoming: React.FC = () => {
  const [items, setItems] = useState<MediaItem[]>(UPCOMING_RELEASES);
  const { toggleNotifyUpcoming, isNotified, toggleWishlist, isInWishlist, openTrailer } = useApp();

  useEffect(() => {
    let active = true;
    api
      .listMedia({ status: 'upcoming' })
      .then((res) => {
        if (active && res.items?.length) setItems(res.items);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="min-h-screen bg-[#050505] pt-24 pb-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
        <div className="border-b border-white/10 pb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#C285FF]">
            Premiere Calendar
          </p>
          <h1 className="mt-1 text-3xl sm:text-4xl font-bold text-white">Upcoming Releases</h1>
          <p className="mt-1.5 text-sm text-[#A6A0B0]">
            Set premiere reminders for CineSphere’s most anticipated theatrical arrivals and original seasons.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {items.map((item, idx) => {
            const notified = isNotified(item.id);
            const saved = isInWishlist(item.id);
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="group flex flex-col sm:flex-row overflow-hidden rounded-2xl border border-white/10 bg-[#100818] poster-card-glow hover:border-[#8500FF]/70"
              >
                <Link
                  to={`/title/${item.id}`}
                  className="relative w-full sm:w-44 md:w-48 shrink-0 aspect-[16/9] sm:aspect-[2/3] overflow-hidden bg-black"
                >
                  <MediaImage
                    src={item.posterUrl}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8500FF]/45 bg-[#8500FF]/20 px-3 py-1 text-[11px] font-semibold text-[#D6AEFF]">
                        <Calendar className="h-3 w-3" />
                        {item.releaseDateLabel || `Coming ${item.year}`}
                      </span>
                      <span className="text-[11px] uppercase tracking-wider text-[#A6A0B0]">
                        {item.type === 'tv' ? 'Series' : 'Feature Film'}
                      </span>
                    </div>

                    <Link
                      to={`/title/${item.id}`}
                      className="mt-3 block text-lg sm:text-xl font-bold text-white group-hover:text-[#C88BFF]"
                    >
                      {item.title}
                    </Link>

                    <p className="mt-1 text-xs text-[#A6A0B0]">
                      {item.genres.join(' • ')} {item.directorOrCreator ? `• ${item.directorOrCreator}` : ''}
                    </p>

                    <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#B6B0C2] line-clamp-3">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => toggleNotifyUpcoming(item)}
                      className={`inline-flex items-center gap-1.5 rounded-md px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                        notified
                          ? 'border border-[#8500FF] bg-[#8500FF]/30 text-white'
                          : 'btn-purple-primary text-white'
                      }`}
                    >
                      {notified ? (
                        <>
                          <BellRing className="h-3.5 w-3.5 text-[#D8B4FE]" />
                          <span>Reminder Set</span>
                        </>
                      ) : (
                        <>
                          <Bell className="h-3.5 w-3.5" />
                          <span>Notify Me</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => openTrailer(item)}
                      className="btn-glass-secondary inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-medium text-white cursor-pointer"
                    >
                      <Film className="h-3.5 w-3.5 text-[#C285FF]" />
                      <span>Preview</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleWishlist(item)}
                      className="btn-glass-outline inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-medium text-white cursor-pointer"
                    >
                      {saved ? (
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
