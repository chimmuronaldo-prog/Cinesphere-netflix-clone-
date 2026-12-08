import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { MediaItem } from '../types/media';
import { MovieCard } from './MovieCard';

interface MovieCarouselProps {
  title: string;
  items: MediaItem[];
  variant?: 'portrait' | 'landscape';
  highlightFirst?: boolean;
}

export const MovieCarousel: React.FC<MovieCarouselProps> = ({
  title,
  items,
  variant = 'portrait',
  highlightFirst = false,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (dir: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const distance = Math.max(320, el.clientWidth * 0.72);
    el.scrollBy({
      left: dir === 'next' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12 py-7 sm:py-9"
    >
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-lg sm:text-xl md:text-[22px] font-semibold tracking-tight text-white">
          {title}
        </h2>
      </div>

      {/* Horizontal Scroll Track */}
      <div
        ref={trackRef}
        className="no-scrollbar flex gap-4 overflow-x-auto scroll-smooth pb-2"
      >
        {items.map((item, idx) => (
          <MovieCard
            key={item.id}
            item={item}
            variant={variant}
            highlight={highlightFirst && idx === 0}
          />
        ))}
      </div>

      {/* Bottom-Right Circular Purple Prev/Next Buttons matching reference */}
      <div className="mt-4 flex items-center justify-end gap-2.5">
        <button
          type="button"
          onClick={() => scrollByAmount('prev')}
          aria-label={`Previous ${title}`}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#8500FF]/45 bg-[#100818] text-white/85 transition-all duration-200 hover:border-[#8500FF] hover:bg-[#8500FF] hover:text-white hover:shadow-[0_0_16px_rgba(133,0,255,0.6)] cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => scrollByAmount('next')}
          aria-label={`Next ${title}`}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#8500FF]/45 bg-[#100818] text-white/85 transition-all duration-200 hover:border-[#8500FF] hover:bg-[#8500FF] hover:text-white hover:shadow-[0_0_16px_rgba(133,0,255,0.6)] cursor-pointer"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </motion.section>
  );
};
