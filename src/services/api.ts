import type { CommunityPost, FAQItem, MediaItem, UserProfile } from '../types/media';

const TOKEN_STORAGE_KEY = 'cs_jwt_token';

export interface PlanDTO {
  id: string;
  name: UserProfile['plan'];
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

export interface AuthUserDTO extends UserProfile {
  wishlist: string[];
  notifyUpcoming: string[];
}

export interface HomeCatalogResponse {
  heroMovies: MediaItem[];
  latestReleases: MediaItem[];
  trending: MediaItem[];
  mostWatched: MediaItem;
  mostWatchedDeck: MediaItem[];
  movies: MediaItem[];
  shows: MediaItem[];
  upcoming: MediaItem[];
}

export function getStoredToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function setStoredToken(token: string | null): void {
  try {
    if (token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

async function apiRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getStoredToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(path, { ...options, headers });
  const data = (await res.json().catch(() => ({}))) as T & { error?: string };

  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export const api = {
  health: () => apiRequest<{ ok: boolean; database: string }>('/api/health'),

  // Auth
  signup: (payload: {
    name: string;
    email: string;
    password: string;
    plan?: UserProfile['plan'];
  }) =>
    apiRequest<{ token: string; user: AuthUserDTO }>('/api/auth/signup', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  login: (payload: { email: string; password: string }) =>
    apiRequest<{ token: string; user: AuthUserDTO }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  demoLogin: () =>
    apiRequest<{ token: string; user: AuthUserDTO }>('/api/auth/demo', {
      method: 'POST',
    }),

  me: () => apiRequest<{ user: AuthUserDTO }>('/api/auth/me'),

  updateProfile: (patch: Partial<UserProfile>) =>
    apiRequest<{ user: AuthUserDTO }>('/api/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(patch),
    }),

  // Media Catalog
  getHomeCatalog: () => apiRequest<HomeCatalogResponse>('/api/media/home'),

  listMedia: (params: {
    type?: 'movie' | 'tv';
    genre?: string;
    search?: string;
    status?: 'released' | 'upcoming';
    sort?: 'rating' | 'year' | 'title';
  }) => {
    const sp = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v) sp.set(k, v);
    });
    const qs = sp.toString();
    return apiRequest<{ count: number; items: MediaItem[] }>(
      `/api/media${qs ? `?${qs}` : ''}`
    );
  },

  getMediaById: (id: string) =>
    apiRequest<{ item: MediaItem; related: MediaItem[] }>(`/api/media/${encodeURIComponent(id)}`),

  // Wishlist & Upcoming Reminders
  getWishlist: () =>
    apiRequest<{ wishlistIds: string[]; notifyIds: string[]; items: MediaItem[] }>(
      '/api/wishlist'
    ),

  toggleWishlist: (mediaId: string) =>
    apiRequest<{ wishlistIds: string[]; saved: boolean }>(
      `/api/wishlist/${encodeURIComponent(mediaId)}`,
      { method: 'POST' }
    ),

  toggleNotifyUpcoming: (mediaId: string) =>
    apiRequest<{ notifyIds: string[]; notified: boolean }>(
      `/api/wishlist/notify/${encodeURIComponent(mediaId)}`,
      { method: 'POST' }
    ),

  // Plans & Newsletter
  getPlans: () => apiRequest<{ plans: PlanDTO[] }>('/api/plans'),

  subscribePlan: (plan: UserProfile['plan']) =>
    apiRequest<{ message: string; plan: UserProfile['plan']; isCreatorProfile: boolean }>(
      '/api/plans/subscribe',
      {
        method: 'POST',
        body: JSON.stringify({ plan }),
      }
    ),

  submitNewsletter: (email: string) =>
    apiRequest<{ ok: boolean; email: string }>('/api/plans/newsletter', {
      method: 'POST',
      body: JSON.stringify({ email }),
    }),

  // Community
  getCommunityPosts: (creatorsOnly = false) =>
    apiRequest<{ posts: CommunityPost[] }>(
      `/api/community${creatorsOnly ? '?creators=true' : ''}`
    ),

  createCommunityPost: (payload: {
    title: string;
    mediaTag: string;
    content: string;
    artworkUrl?: string;
    isCreator: boolean;
    author?: string;
    handle?: string;
  }) =>
    apiRequest<{ post: CommunityPost }>('/api/community', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  toggleLikePost: (postId: string) =>
    apiRequest<{ post: CommunityPost }>(
      `/api/community/${encodeURIComponent(postId)}/like`,
      { method: 'POST' }
    ),

  addPostComment: (postId: string, text: string, author?: string) =>
    apiRequest<{ post: CommunityPost }>(
      `/api/community/${encodeURIComponent(postId)}/comments`,
      {
        method: 'POST',
        body: JSON.stringify({ text, author }),
      }
    ),

  // FAQs & Support
  getFaqs: () => apiRequest<{ faqs: FAQItem[] }>('/api/faqs'),

  submitQuestion: (payload: { email: string; topic: string; question: string }) =>
    apiRequest<{ ok: boolean; ticketId: string }>('/api/support/questions', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};
