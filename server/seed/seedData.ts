import bcrypt from 'bcryptjs';
import { CURATED_MOVIES, HERO_FEATURED_MOVIES, LATEST_RELEASES, UPCOMING_RELEASES } from '../../src/data/movies';
import { CURATED_SHOWS, MOST_WATCHED_DECK, TRENDING_MIXED } from '../../src/data/shows';
import { FAQS } from '../../src/data/faqs';
import { MediaModel } from '../models/Media';
import { PlanModel } from '../models/Plan';
import { CommunityPostModel } from '../models/CommunityPost';
import { UserModel } from '../models/User';
import type { MediaItem } from '../../src/types/media';

export interface PlanRecord {
  id: string;
  name: 'CineBasic' | 'CinePlus 4K' | 'CineSphere Studio';
  priceMonthly: number;
  priceAnnual: number;
  resolution: string;
  simultaneousStreams: number;
  offlineDownloads: number;
  creatorStudio: boolean;
  badge?: string;
  description: string;
  features: string[];
}

export const SEED_PLANS: PlanRecord[] = [
  {
    id: 'plan-basic',
    name: 'CineBasic',
    priceMonthly: 8.99,
    priceAnnual: 89.99,
    resolution: '1080p Full HD',
    simultaneousStreams: 1,
    offlineDownloads: 15,
    creatorStudio: false,
    description: 'Essential ad-free streaming for solo movie nights across all devices.',
    features: [
      '1080p Full HD streaming',
      '1 simultaneous screen',
      '15 offline mobile downloads',
      'Full movie & series catalog',
      'Cancel anytime with zero fees',
    ],
  },
  {
    id: 'plan-plus',
    name: 'CinePlus 4K',
    priceMonthly: 15.99,
    priceAnnual: 159.99,
    resolution: '4K Ultra HD + Dolby Vision',
    simultaneousStreams: 4,
    offlineDownloads: 100,
    creatorStudio: false,
    badge: 'Most Popular',
    description: 'Reference-grade 4K HDR & Dolby Atmos built for multi-screen households.',
    features: [
      '4K Ultra HD + Dolby Vision & Atmos',
      '4 simultaneous streams & 5 profiles',
      '100 offline downloads across devices',
      'Personalized watchlists & premiere alerts',
      'Zero ads across the entire platform',
    ],
  },
  {
    id: 'plan-studio',
    name: 'CineSphere Studio',
    priceMonthly: 22.99,
    priceAnnual: 229.99,
    resolution: '4K Mastering + IMAX Enhanced',
    simultaneousStreams: 6,
    offlineDownloads: 250,
    creatorStudio: true,
    badge: 'Creators & Collectors',
    description: 'Unlock Fan Art Creator Profiles, early premiere screenings, and collector perks.',
    features: [
      'Everything in CinePlus 4K',
      'Verified Fan Art Creator Profile & showcase',
      'Early access to festival & premiere drops',
      '6 simultaneous streams & 250 downloads',
      'Director commentary & behind-the-scenes reels',
    ],
  },
];

export const SEED_COMMUNITY_POSTS = [
  {
    postId: 'post-1',
    author: 'Elena Vance',
    handle: '@elenavfx',
    isCreator: true,
    avatarColor: 'from-purple-500 to-fuchsia-600',
    title: 'Neon Gotham — The Batman Crimson Rain Concept Poster',
    mediaTag: 'The Batman',
    content:
      'Recreated the iconic Gotham sunset silhouette with anamorphic purple rim-lighting inspired by CineSphere’s noir palette.',
    artworkUrl: 'https://image.tmdb.org/t/p/original/b0PlSFdDwbyK0cf5RxwDpaOJQvQ.jpg',
    likes: 342,
    likedBy: [],
    comments: [
      { id: 'c1', author: 'Marcus K.', text: 'The lighting contrast on the cowl is unreal!', time: '2h ago' },
      { id: 'c2', author: 'Sora Takeshi', text: 'Need this as a 4K wallpaper immediately.', time: '1h ago' },
    ],
    createdAtLabel: '3 hours ago',
  },
  {
    postId: 'post-2',
    author: 'Julian Mercer',
    handle: '@mercer_frames',
    isCreator: true,
    avatarColor: 'from-violet-600 to-indigo-700',
    title: 'Why Interstellar’s Docking Sequence Still Leads Cinema Sound Design',
    mediaTag: 'Interstellar',
    content:
      'Rewatched in 4K HDR on CineSphere tonight. The organ crescendo synced to the spinning Endurance station remains unmatched.',
    artworkUrl: 'https://image.tmdb.org/t/p/w780/xJHokMbljvjADYdit5fK5VQsXEG.jpg',
    likes: 218,
    likedBy: [],
    comments: [
      { id: 'c3', author: 'Aria Chen', text: 'Hans Zimmer really outdid himself on that cue.', time: '5h ago' },
    ],
    createdAtLabel: '6 hours ago',
  },
  {
    postId: 'post-3',
    author: 'Kaito Studio',
    handle: '@kaito_art',
    isCreator: true,
    avatarColor: 'from-fuchsia-600 to-purple-800',
    title: 'Grand Line Horizons — Going Merry Sunset Matte Painting',
    mediaTag: 'One Piece',
    content:
      'Painted a wide-format tribute to the Going Merry sailing into the twilight horizon ahead of Season 2.',
    artworkUrl: 'https://image.tmdb.org/t/p/original/qD211Hb5XwFxrszzBBe5EUYJerh.jpg',
    likes: 489,
    likedBy: [],
    comments: [],
    createdAtLabel: '1 day ago',
  },
];

export const SEED_FAQS = FAQS;

export function buildSeedMediaRecords(): Array<MediaItem & { sections: string[]; releaseStatus: 'released' | 'upcoming' }> {
  const map = new Map<string, MediaItem & { sections: string[]; releaseStatus: 'released' | 'upcoming' }>();

  const addGroup = (items: MediaItem[], sectionTag: string, status: 'released' | 'upcoming' = 'released') => {
    for (const item of items) {
      const existing = map.get(item.id);
      if (existing) {
        if (!existing.sections.includes(sectionTag)) {
          existing.sections.push(sectionTag);
        }
      } else {
        map.set(item.id, {
          ...item,
          releaseStatus: item.releaseStatus || status,
          sections: [sectionTag],
        });
      }
    }
  };

  addGroup(HERO_FEATURED_MOVIES, 'hero');
  addGroup(LATEST_RELEASES, 'latest');
  addGroup(TRENDING_MIXED, 'trending');
  addGroup(CURATED_MOVIES, 'movies');
  addGroup(CURATED_SHOWS, 'shows');
  addGroup(MOST_WATCHED_DECK, 'most-watched-deck');
  addGroup(UPCOMING_RELEASES, 'upcoming', 'upcoming');

  const moneyHeist = map.get('money-heist');
  if (moneyHeist && !moneyHeist.sections.includes('most-watched')) {
    moneyHeist.sections.push('most-watched');
  }

  return Array.from(map.values());
}

let seededOnce = false;

export async function ensureDatabaseSeeded(): Promise<void> {
  if (seededOnce) return;

  const mediaCount = await MediaModel.countDocuments();
  if (mediaCount === 0) {
    await MediaModel.insertMany(buildSeedMediaRecords());
  }

  const planCount = await PlanModel.countDocuments();
  if (planCount === 0) {
    await PlanModel.insertMany(SEED_PLANS);
  }

  const postCount = await CommunityPostModel.countDocuments();
  if (postCount === 0) {
    await CommunityPostModel.insertMany(SEED_COMMUNITY_POSTS);
  }

  const demoUser = await UserModel.findOne({ email: 'demo@cinesphere.tv' });
  if (!demoUser) {
    const passwordHash = await bcrypt.hash('cinesphere123', 10);
    await UserModel.create({
      name: 'Aria Vance',
      email: 'demo@cinesphere.tv',
      passwordHash,
      plan: 'CinePlus 4K',
      isCreatorProfile: true,
      creatorHandle: '@ariavance_art',
      creatorBio: 'Concept poster illustrator & 4K HDR film enthusiast on CineSphere.',
      avatarInitials: 'AV',
      wishlist: ['interstellar', 'peaky-blinders'],
      notifyUpcoming: ['upcoming-dune-messiah'],
    });
  }

  seededOnce = true;
}
