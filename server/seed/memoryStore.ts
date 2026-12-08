import bcrypt from 'bcryptjs';
import {
  buildSeedMediaRecords,
  SEED_COMMUNITY_POSTS,
  SEED_PLANS,
  type PlanRecord,
} from './seedData';
import type { MediaItem } from '../../src/types/media';
import type { PlanName } from '../models/User';

export interface MemoryUser {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  plan: PlanName;
  isCreatorProfile: boolean;
  creatorHandle: string;
  creatorBio: string;
  avatarInitials: string;
  wishlist: string[];
  notifyUpcoming: string[];
}

export interface MemoryPost {
  postId: string;
  author: string;
  authorId?: string;
  handle: string;
  isCreator: boolean;
  avatarColor: string;
  title: string;
  mediaTag: string;
  content: string;
  artworkUrl?: string;
  likes: number;
  likedBy: string[];
  comments: { id: string; author: string; text: string; time: string }[];
  createdAtLabel: string;
}

class MemoryStore {
  media: Array<MediaItem & { sections: string[]; releaseStatus: 'released' | 'upcoming' }> =
    buildSeedMediaRecords();
  plans: PlanRecord[] = [...SEED_PLANS];
  posts: MemoryPost[] = SEED_COMMUNITY_POSTS.map((p) => ({
    ...p,
    likedBy: [...p.likedBy],
    comments: p.comments.map((c) => ({ ...c })),
  }));
  users: MemoryUser[] = [
    {
      id: 'user-demo-1',
      name: 'Aria Vance',
      email: 'demo@cinesphere.tv',
      passwordHash: bcrypt.hashSync('cinesphere123', 10),
      plan: 'CinePlus 4K',
      isCreatorProfile: true,
      creatorHandle: '@ariavance_art',
      creatorBio: 'Concept poster illustrator & 4K HDR film enthusiast on CineSphere.',
      avatarInitials: 'AV',
      wishlist: ['interstellar', 'peaky-blinders'],
      notifyUpcoming: ['upcoming-dune-messiah'],
    },
  ];
  newsletterLeads: Set<string> = new Set();
  supportQuestions: Array<{ id: string; email: string; topic: string; question: string; createdAt: string }> = [];
}

declare global {
  var __cinesphereMemoryStore: MemoryStore | undefined;
}

export const memoryStore: MemoryStore =
  globalThis.__cinesphereMemoryStore || new MemoryStore();
globalThis.__cinesphereMemoryStore = memoryStore;
