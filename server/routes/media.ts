import { Router } from 'express';
import { isMongoConnected } from '../config/db';
import { MediaModel } from '../models/Media';
import { memoryStore } from '../seed/memoryStore';
import { CURATED_MOVIES, HERO_FEATURED_MOVIES, LATEST_RELEASES, UPCOMING_RELEASES } from '../../src/data/movies';
import { CURATED_SHOWS, MOST_WATCHED_DECK, MOST_WATCHED_FEATURED, TRENDING_MIXED } from '../../src/data/shows';

const router = Router();

// GET /api/media/home
router.get('/home', async (_req, res) => {
  try {
    if (isMongoConnected()) {
      const all = await MediaModel.find().lean();
      if (all.length > 0) {
        const bySection = (tag: string, fallbackIds: string[]) => {
          const matched = all.filter((m) => m.sections?.includes(tag));
          const orderMap = new Map(fallbackIds.map((id, idx) => [id, idx]));
          return matched.sort((a, b) => (orderMap.get(a.id) ?? 99) - (orderMap.get(b.id) ?? 99));
        };

        res.json({
          heroMovies: bySection('hero', HERO_FEATURED_MOVIES.map((x) => x.id)),
          latestReleases: bySection('latest', LATEST_RELEASES.map((x) => x.id)),
          trending: bySection('trending', TRENDING_MIXED.map((x) => x.id)),
          mostWatched: all.find((m) => m.id === 'money-heist') || MOST_WATCHED_FEATURED,
          mostWatchedDeck: bySection('most-watched-deck', MOST_WATCHED_DECK.map((x) => x.id)),
          movies: bySection('movies', CURATED_MOVIES.map((x) => x.id)),
          shows: bySection('shows', CURATED_SHOWS.map((x) => x.id)),
          upcoming: bySection('upcoming', UPCOMING_RELEASES.map((x) => x.id)),
        });
        return;
      }
    }

    res.json({
      heroMovies: HERO_FEATURED_MOVIES,
      latestReleases: LATEST_RELEASES,
      trending: TRENDING_MIXED,
      mostWatched: MOST_WATCHED_FEATURED,
      mostWatchedDeck: MOST_WATCHED_DECK,
      movies: CURATED_MOVIES,
      shows: CURATED_SHOWS,
      upcoming: UPCOMING_RELEASES,
    });
  } catch {
    res.status(500).json({ error: 'Failed to load homepage catalog.' });
  }
});

// GET /api/media
router.get('/', async (req, res) => {
  try {
    const { type, genre, search, status, sort } = req.query as Record<string, string | undefined>;
    let items = isMongoConnected()
      ? await MediaModel.find().lean()
      : [...memoryStore.media];

    if (type === 'movie' || type === 'tv') {
      items = items.filter((item) => item.type === type);
    }

    if (status === 'upcoming' || status === 'released') {
      items = items.filter((item) => (item.releaseStatus || 'released') === status);
    }

    if (genre && genre.toLowerCase() !== 'all') {
      const gLower = genre.toLowerCase();
      items = items.filter((item) => item.genres.some((g) => g.toLowerCase() === gLower));
    }

    if (search && search.trim()) {
      const q = search.trim().toLowerCase();
      items = items.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.genres.some((g) => g.toLowerCase().includes(q)) ||
          String(item.year).includes(q)
      );
    }

    if (sort === 'year') {
      items.sort((a, b) => b.year - a.year);
    } else if (sort === 'title') {
      items.sort((a, b) => a.title.localeCompare(b.title));
    } else {
      items.sort((a, b) => b.rating - a.rating);
    }

    res.json({ count: items.length, items });
  } catch {
    res.status(500).json({ error: 'Failed to query media catalog.' });
  }
});

// GET /api/media/:id
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const all = isMongoConnected()
      ? await MediaModel.find().lean()
      : [...memoryStore.media];

    const item = all.find((m) => m.id === id);
    if (!item) {
      res.status(404).json({ error: 'Media title not found.' });
      return;
    }

    const related = all
      .filter(
        (other) =>
          other.id !== item.id &&
          other.genres.some((g) => item.genres.includes(g))
      )
      .slice(0, 8);

    res.json({ item, related });
  } catch {
    res.status(500).json({ error: 'Failed to fetch title details.' });
  }
});

export default router;
