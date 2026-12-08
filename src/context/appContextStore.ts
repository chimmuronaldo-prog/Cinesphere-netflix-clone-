import { createContext, useContext } from 'react';
import type { CommunityPost, MediaItem, UserProfile } from '../types/media';

export interface ToastMessage {
  id: string;
  text: string;
}

export interface AppContextValue {
  wishlistIds: string[];
  toggleWishlist: (item: MediaItem) => Promise<void>;
  isInWishlist: (id: string) => boolean;
  notifyIds: string[];
  toggleNotifyUpcoming: (item: MediaItem) => Promise<void>;
  isNotified: (id: string) => boolean;
  user: UserProfile | null;
  authLoading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (name: string, email: string, password: string, plan?: UserProfile['plan']) => Promise<void>;
  signInDemo: () => Promise<void>;
  signOut: () => void;
  updateUserProfile: (patch: Partial<UserProfile>) => Promise<void>;
  selectSubscriptionPlan: (plan: UserProfile['plan']) => Promise<void>;
  activeTrailer: MediaItem | null;
  openTrailer: (item: MediaItem) => void;
  closeTrailer: () => void;
  activePlayer: MediaItem | null;
  openPlayer: (item: MediaItem) => void;
  closePlayer: () => void;
  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  isAskQuestionOpen: boolean;
  openAskQuestion: () => void;
  closeAskQuestion: () => void;
  subscribedEmail: string | null;
  subscribeEmail: (email: string) => Promise<void>;
  communityPosts: CommunityPost[];
  refreshCommunity: (creatorsOnly?: boolean) => Promise<void>;
  addCommunityPost: (post: Omit<CommunityPost, 'id' | 'likes' | 'comments' | 'createdAt'>) => Promise<void>;
  toggleLikePost: (postId: string) => Promise<void>;
  addCommentToPost: (postId: string, text: string) => Promise<void>;
  submitSupportQuestion: (payload: { email: string; topic: string; question: string }) => Promise<void>;
  toasts: ToastMessage[];
  showToast: (text: string) => void;
}

export const AppContext = createContext<AppContextValue | undefined>(undefined);

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
