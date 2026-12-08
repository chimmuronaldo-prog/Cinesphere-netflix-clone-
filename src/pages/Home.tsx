import React, { useEffect, useState } from 'react';
import { HeroBanner } from '../components/HeroBanner';
import { MovieCarousel } from '../components/MovieCarousel';
import { FeaturedBanner } from '../components/FeaturedBanner';
import { GenreSection } from '../components/GenreSection';
import { FAQSection } from '../components/FAQSection';
import { SubscriptionBanner } from '../components/SubscriptionBanner';
import { getHomeCatalog } from '../services/tmdb';
import { MOST_WATCHED_DECK } from '../data/shows';
import { api, type HomeCatalogResponse } from '../services/api';

export const Home: React.FC = () => {
  const localCatalog = getHomeCatalog();
  const [catalog, setCatalog] = useState<HomeCatalogResponse>({
    heroMovies: localCatalog.heroMovies,
    latestReleases: localCatalog.latestReleases,
    trending: localCatalog.trending,
    mostWatched: localCatalog.mostWatched,
    mostWatchedDeck: MOST_WATCHED_DECK,
    movies: localCatalog.movies,
    shows: localCatalog.shows,
    upcoming: localCatalog.upcoming,
  });

  useEffect(() => {
    let mounted = true;
    api
      .getHomeCatalog()
      .then((res) => {
        if (mounted && res.heroMovies?.length) {
          setCatalog(res);
        }
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <main className="w-full min-w-0 overflow-x-hidden bg-[#050505]">
      {/* Section 2: Hero Banner */}
      <HeroBanner items={catalog.heroMovies} />

      {/* Section 3: Latest Releases */}
      <MovieCarousel
        title="Latest Releases"
        items={catalog.latestReleases}
        variant="portrait"
      />

      {/* Section 4: Trending Movies & Shows */}
      <MovieCarousel
        title="Trending Movies & Shows"
        items={catalog.trending}
        variant="portrait"
        highlightFirst
      />

      {/* Section 5: Most Watched Featured Banner */}
      <FeaturedBanner
        featured={catalog.mostWatched}
        sideCards={catalog.mostWatchedDeck}
      />

      {/* Section 6: Movies (Landscape Cards) */}
      <MovieCarousel
        title="Movies"
        items={catalog.movies}
        variant="landscape"
      />

      {/* Section 7: Shows (Landscape Cards) */}
      <MovieCarousel
        title="Shows"
        items={catalog.shows}
        variant="landscape"
      />

      {/* Section 8: Explore Genres */}
      <GenreSection />

      {/* Section 9: Frequently Asked Questions */}
      <FAQSection />

      {/* Section 10: Subscription CTA Banner */}
      <SubscriptionBanner />
    </main>
  );
};
