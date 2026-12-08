import {
  ALL_CATALOG_ITEMS,
  CURATED_SHOWS,
  MOST_WATCHED_FEATURED,
  TRENDING_MIXED,
} from '../data/shows';
import {
  CURATED_MOVIES,
  HERO_FEATURED_MOVIES,
  LATEST_RELEASES,
  UPCOMING_RELEASES,
} from '../data/movies';
import type { MediaItem, MediaType } from '../types/media';

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMG_BASE = 'https://image.tmdb.org/t/p';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY as string | undefined;
const ACCESS_TOKEN = import.meta.env.VITE_TMDB_ACCESS_TOKEN as string | undefined;

const TMDB_GENRE_MAP: Record<number, string> = {
  28: 'Action',
  12: 'Adventure',
  16: 'Animation',
  35: 'Comedy',
  80: 'Crime',
  99: 'Documentary',
  18: 'Drama',
  10751: 'Family',
  14: 'Fantasy',
  36: 'History',
  27: 'Horror',
  9648: 'Mystery',
  10749: 'Romance',
  878: 'Sci-Fi',
  53: 'Thriller',
  10752: 'War',
  10759: 'Action',
  10765: 'Fantasy',
};

const DEMO_FALLBACK_VIDEO =
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4';

interface TmdbRawResult {
  id: number;
  media_type?: 'movie' | 'tv';
  title?: string;
  name?: string;
  release_date?: string;
  first_air_date?: string;
  vote_average?: number;
  genre_ids?: number[];
  overview?: string;
  poster_path?: string | null;
  backdrop_path?: string | null;
}

export function hasTmdbCredentials(): boolean {
  return Boolean((API_KEY && API_KEY.trim()) || (ACCESS_TOKEN && ACCESS_TOKEN.trim()));
}

async function tmdbFetch<T>(endpoint: string, params: Record<string, string> = {}): Promise<T | null> {
  if (!hasTmdbCredentials()) return null;

  try {
    const url = new URL(`${TMDB_BASE_URL}${endpoint}`);
    Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
    if (API_KEY && !ACCESS_TOKEN) {
      url.searchParams.set('api_key', API_KEY);
    }

    const headers: Record<string, string> = {
      Accept: 'application/json',
    };
    if (ACCESS_TOKEN) {
      headers.Authorization = `Bearer ${ACCESS_TOKEN}`;
    }

    const res = await fetch(url.toString(), { headers });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

function mapTmdbItem(raw: TmdbRawResult, fallbackType: MediaType = 'movie'): MediaItem | null {
  if (!raw.poster_path || !raw.backdrop_path) return null;
  const type: MediaType = raw.media_type === 'tv' ? 'tv' : raw.media_type === 'movie' ? 'movie' : fallbackType;
  const title = raw.title || raw.name || 'Untitled';
  const dateStr = raw.release_date || raw.first_air_date || '2024-01-01';
  const year = Number(dateStr.slice(0, 4)) || 2024;
  const genres = (raw.genre_ids || [])
    .map((id) => TMDB_GENRE_MAP[id])
    .filter(Boolean)
    .slice(0, 3);

  return {
    id: `tmdb-${type}-${raw.id}`,
    tmdbId: raw.id,
    type,
    title,
    year,
    rating: Number((raw.vote_average || 7.5).toFixed(1)),
    genres: genres.length ? genres : ['Drama'],
    duration: type === 'movie' ? '2h 12m' : undefined,
    seasons: type === 'tv' ? 2 : undefined,
    description: raw.overview || 'Stream in crisp 4K HDR exclusively on CineSphere.',
    posterUrl: `${TMDB_IMG_BASE}/w500${raw.poster_path}`,
    backdropUrl: `${TMDB_IMG_BASE}/original${raw.backdrop_path}`,
    demoVideoUrl: DEMO_FALLBACK_VIDEO,
    maturityRating: type === 'movie' ? 'PG-13' : 'TV-14',
  };
}

export async function searchCatalog(query: string): Promise<MediaItem[]> {
  const q = query.trim().toLowerCase();
  const localMatches = ALL_CATALOG_ITEMS.concat(UPCOMING_RELEASES).filter(
    (item) =>
      item.title.toLowerCase().includes(q) ||
      item.genres.some((g) => g.toLowerCase().includes(q)) ||
      String(item.year).includes(q)
  );

  if (!q || !hasTmdbCredentials()) {
    return Array.from(new Map(localMatches.map((m) => [m.id, m])).values());
  }

  const data = await tmdbFetch<{ results: TmdbRawResult[] }>('/search/multi', { query: q });
  if (!data?.results) return localMatches;

  const remote = data.results
    .filter((r) => r.media_type === 'movie' || r.media_type === 'tv')
    .map((r) => mapTmdbItem(r))
    .filter((x): x is MediaItem => Boolean(x));

  const merged = [...localMatches, ...remote];
  return Array.from(new Map(merged.map((m) => [m.title.toLowerCase(), m])).values());
}

export async function fetchTmdbTrailerKey(item: MediaItem): Promise<string | undefined> {
  if (item.trailerYoutubeId) return item.trailerYoutubeId;
  if (!item.tmdbId || !hasTmdbCredentials()) return undefined;

  const data = await tmdbFetch<{ results: { site: string; type: string; key: string }[] }>(
    `/${item.type}/${item.tmdbId}/videos`
  );
  const trailer = data?.results?.find(
    (v) => v.site === 'YouTube' && (v.type === 'Trailer' || v.type === 'Teaser')
  );
  return trailer?.key;
}

export function getHomeCatalog() {
  return {
    heroMovies: HERO_FEATURED_MOVIES,
    latestReleases: LATEST_RELEASES,
    trending: TRENDING_MIXED,
    mostWatched: MOST_WATCHED_FEATURED,
    movies: CURATED_MOVIES,
    shows: CURATED_SHOWS,
    upcoming: UPCOMING_RELEASES,
  };
}

export function findMediaById(id: string): MediaItem | undefined {
  return [...ALL_CATALOG_ITEMS, ...UPCOMING_RELEASES].find((item) => item.id === id);
}
