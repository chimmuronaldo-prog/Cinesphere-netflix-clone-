export type MediaType = 'movie' | 'tv';

export interface CastMember {
  name: string;
  role: string;
}

export interface EpisodeItem {
  number: number;
  title: string;
  duration: string;
  synopsis: string;
}

export interface MediaItem {
  id: string;
  tmdbId?: number;
  type: MediaType;
  title: string;
  year: number;
  rating: number;
  genres: string[];
  duration?: string;
  seasons?: number;
  episodesCount?: number;
  description: string;
  posterUrl: string;
  backdropUrl: string;
  trailerYoutubeId?: string;
  demoVideoUrl: string;
  releaseStatus?: 'released' | 'upcoming';
  releaseDateLabel?: string;
  cast?: CastMember[];
  directorOrCreator?: string;
  maturityRating?: string;
  episodes?: EpisodeItem[];
}

export interface GenreCategory {
  id: string;
  name: string;
  imageUrl: string;
  featuredTitleId: string;
  tagline: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface CommunityPost {
  id: string;
  author: string;
  handle: string;
  isCreator: boolean;
  avatarColor: string;
  title: string;
  mediaTag: string;
  content: string;
  artworkUrl?: string;
  likes: number;
  likedByMe?: boolean;
  comments: { id: string; author: string; text: string; time: string }[];
  createdAt: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  plan: 'CineBasic' | 'CinePlus 4K' | 'CineSphere Studio';
  isCreatorProfile: boolean;
  creatorBio?: string;
  creatorHandle?: string;
  avatarInitials: string;
}
