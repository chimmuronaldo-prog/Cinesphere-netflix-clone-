import React, { useCallback, useEffect, useState } from 'react';
import type { CommunityPost, MediaItem, UserProfile } from '../types/media';
import { AppContext, type ToastMessage } from './appContextStore';
import { api, getStoredToken, setStoredToken } from '../services/api';

const DEFAULT_POSTS: CommunityPost[] = [
  {
    id: 'post-1',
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
    comments: [
      { id: 'c1', author: 'Marcus K.', text: 'The lighting contrast on the cowl is unreal!', time: '2h ago' },
      { id: 'c2', author: 'Sora Takeshi', text: 'Need this as a 4K wallpaper immediately.', time: '1h ago' },
    ],
    createdAt: '3 hours ago',
  },
  {
    id: 'post-2',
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
    comments: [
      { id: 'c3', author: 'Aria Chen', text: 'Hans Zimmer really outdid himself on that cue.', time: '5h ago' },
    ],
    createdAt: '6 hours ago',
  },
  {
    id: 'post-3',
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
    comments: [],
    createdAt: '1 day ago',
  },
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('cs_wishlist');
      return saved ? JSON.parse(saved) : ['interstellar', 'peaky-blinders'];
    } catch {
      return ['interstellar', 'peaky-blinders'];
    }
  });

  const [notifyIds, setNotifyIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('cs_notify');
      return saved ? JSON.parse(saved) : ['upcoming-dune-messiah'];
    } catch {
      return ['upcoming-dune-messiah'];
    }
  });

  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem('cs_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [authLoading, setAuthLoading] = useState(false);

  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(() =>
    localStorage.getItem('cs_subscribed_email')
  );

  const [communityPosts, setCommunityPosts] = useState<CommunityPost[]>(DEFAULT_POSTS);
  const [activeTrailer, setActiveTrailer] = useState<MediaItem | null>(null);
  const [activePlayer, setActivePlayer] = useState<MediaItem | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAskQuestionOpen, setIsAskQuestionOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = useCallback((text: string) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, text }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  // Hydrate authenticated JWT user & community feed from backend API on mount
  useEffect(() => {
    const token = getStoredToken();
    if (token) {
      api
        .me()
        .then(({ user: serverUser }) => {
          setUser(serverUser);
          if (serverUser.wishlist) setWishlistIds(serverUser.wishlist);
          if (serverUser.notifyUpcoming) setNotifyIds(serverUser.notifyUpcoming);
        })
        .catch(() => {
          setStoredToken(null);
          setUser(null);
        });
    }

    api
      .getCommunityPosts(false)
      .then(({ posts }) => {
        if (posts?.length) setCommunityPosts(posts);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    localStorage.setItem('cs_wishlist', JSON.stringify(wishlistIds));
  }, [wishlistIds]);

  useEffect(() => {
    localStorage.setItem('cs_notify', JSON.stringify(notifyIds));
  }, [notifyIds]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('cs_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('cs_user');
    }
  }, [user]);

  const toggleWishlist = async (item: MediaItem) => {
    const existsLocally = wishlistIds.includes(item.id);
    setWishlistIds((prev) =>
      existsLocally ? prev.filter((id) => id !== item.id) : [item.id, ...prev]
    );

    if (getStoredToken()) {
      try {
        const res = await api.toggleWishlist(item.id);
        setWishlistIds(res.wishlistIds);
        showToast(
          res.saved
            ? `Added "${item.title}" to Favorites`
            : `Removed "${item.title}" from Favorites`
        );
        return;
      } catch {
        // fallback toast below
      }
    }

    showToast(
      existsLocally
        ? `Removed "${item.title}" from Favorites`
        : `Added "${item.title}" to Favorites`
    );
  };

  const isInWishlist = (id: string) => wishlistIds.includes(id);

  const toggleNotifyUpcoming = async (item: MediaItem) => {
    const existsLocally = notifyIds.includes(item.id);
    setNotifyIds((prev) =>
      existsLocally ? prev.filter((id) => id !== item.id) : [item.id, ...prev]
    );

    if (getStoredToken()) {
      try {
        const res = await api.toggleNotifyUpcoming(item.id);
        setNotifyIds(res.notifyIds);
        showToast(
          res.notified
            ? `We'll notify you when "${item.title}" premieres`
            : `Release reminder removed for "${item.title}"`
        );
        return;
      } catch {
        // fallback toast below
      }
    }

    showToast(
      existsLocally
        ? `Release reminder removed for "${item.title}"`
        : `We'll notify you when "${item.title}" premieres`
    );
  };

  const isNotified = (id: string) => notifyIds.includes(id);

  const signIn = async (email: string, password: string) => {
    setAuthLoading(true);
    try {
      const { token, user: loggedInUser } = await api.login({ email, password });
      setStoredToken(token);
      setUser(loggedInUser);
      if (loggedInUser.wishlist) setWishlistIds(loggedInUser.wishlist);
      if (loggedInUser.notifyUpcoming) setNotifyIds(loggedInUser.notifyUpcoming);
      showToast(`Welcome back, ${loggedInUser.name}!`);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to sign in.';
      showToast(message);
      throw err;
    } finally {
      setAuthLoading(false);
    }
  };

  const signUp = async (
    name: string,
    email: string,
    password: string,
    plan: UserProfile['plan'] = 'CinePlus 4K'
  ) => {
    setAuthLoading(true);
    try {
      const { token, user: createdUser } = await api.signup({ name, email, password, plan });
      setStoredToken(token);
      setUser(createdUser);
      if (createdUser.wishlist) setWishlistIds(createdUser.wishlist);
      if (createdUser.notifyUpcoming) setNotifyIds(createdUser.notifyUpcoming);
      showToast(`Account created on ${createdUser.plan}!`);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to sign up.';
      showToast(message);
      throw err;
    } finally {
      setAuthLoading(false);
    }
  };

  const signInDemo = async () => {
    setAuthLoading(true);
    try {
      const { token, user: demoUser } = await api.demoLogin();
      setStoredToken(token);
      setUser(demoUser);
      if (demoUser.wishlist) setWishlistIds(demoUser.wishlist);
      if (demoUser.notifyUpcoming) setNotifyIds(demoUser.notifyUpcoming);
      showToast(`Signed in as ${demoUser.name} (Demo)`);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Demo sign-in unavailable.';
      showToast(message);
    } finally {
      setAuthLoading(false);
    }
  };

  const signOut = () => {
    setStoredToken(null);
    setUser(null);
    showToast('Signed out of CineSphere');
  };

  const updateUserProfile = async (patch: Partial<UserProfile>) => {
    if (getStoredToken()) {
      try {
        const { user: updated } = await api.updateProfile(patch);
        setUser(updated);
        showToast('Profile settings saved to account');
        return;
      } catch (err) {
        showToast(err instanceof Error ? err.message : 'Failed to update profile');
        return;
      }
    }
    setUser((prev) => (prev ? { ...prev, ...patch } : prev));
    showToast('Profile settings updated');
  };

  const selectSubscriptionPlan = async (plan: UserProfile['plan']) => {
    if (getStoredToken()) {
      try {
        const res = await api.subscribePlan(plan);
        setUser((prev) =>
          prev
            ? { ...prev, plan: res.plan, isCreatorProfile: res.isCreatorProfile || prev.isCreatorProfile }
            : prev
        );
        showToast(res.message);
        return;
      } catch (err) {
        showToast(err instanceof Error ? err.message : 'Unable to update subscription plan');
        return;
      }
    }
    setUser((prev) => (prev ? { ...prev, plan } : prev));
    showToast(`Plan updated to ${plan}`);
  };

  const subscribeEmail = async (email: string) => {
    try {
      await api.submitNewsletter(email);
    } catch {
      // still acknowledge locally if offline
    }
    setSubscribedEmail(email);
    localStorage.setItem('cs_subscribed_email', email);
    showToast(`Membership pass sent to ${email}`);
  };

  const refreshCommunity = async (creatorsOnly = false) => {
    try {
      const { posts } = await api.getCommunityPosts(creatorsOnly);
      if (posts) setCommunityPosts(posts);
    } catch {
      // keep existing posts
    }
  };

  const addCommunityPost = async (
    post: Omit<CommunityPost, 'id' | 'likes' | 'comments' | 'createdAt'>
  ) => {
    try {
      const { post: created } = await api.createCommunityPost({
        title: post.title,
        mediaTag: post.mediaTag,
        content: post.content,
        artworkUrl: post.artworkUrl,
        isCreator: post.isCreator,
        author: post.author,
        handle: post.handle,
      });
      setCommunityPosts((prev) => [created, ...prev]);
      showToast('Published to CineSphere Community!');
    } catch {
      const newPost: CommunityPost = {
        ...post,
        id: `post-${Date.now()}`,
        likes: 1,
        likedByMe: true,
        comments: [],
        createdAt: 'Just now',
      };
      setCommunityPosts((prev) => [newPost, ...prev]);
      showToast('Published to CineSphere Community!');
    }
  };

  const toggleLikePost = async (postId: string) => {
    try {
      const { post: updated } = await api.toggleLikePost(postId);
      setCommunityPosts((prev) => prev.map((p) => (p.id === postId ? updated : p)));
    } catch {
      setCommunityPosts((prev) =>
        prev.map((p) =>
          p.id === postId
            ? {
                ...p,
                likedByMe: !p.likedByMe,
                likes: p.likedByMe ? Math.max(0, p.likes - 1) : p.likes + 1,
              }
            : p
        )
      );
    }
  };

  const addCommentToPost = async (postId: string, text: string) => {
    if (!text.trim()) return;
    try {
      const { post: updated } = await api.addPostComment(postId, text.trim(), user?.name);
      setCommunityPosts((prev) => prev.map((p) => (p.id === postId ? updated : p)));
    } catch {
      setCommunityPosts((prev) =>
        prev.map((p) =>
          p.id === postId
            ? {
                ...p,
                comments: [
                  ...p.comments,
                  {
                    id: `c-${Date.now()}`,
                    author: user?.name || 'CineSphere Guest',
                    text: text.trim(),
                    time: 'Just now',
                  },
                ],
              }
            : p
        )
      );
    }
  };

  const submitSupportQuestion = async (payload: {
    email: string;
    topic: string;
    question: string;
  }) => {
    try {
      await api.submitQuestion(payload);
    } catch {
      // still confirm submission
    }
    showToast('Your question has been sent to CineSphere Support!');
  };

  return (
    <AppContext.Provider
      value={{
        wishlistIds,
        toggleWishlist,
        isInWishlist,
        notifyIds,
        toggleNotifyUpcoming,
        isNotified,
        user,
        authLoading,
        signIn,
        signUp,
        signInDemo,
        signOut,
        updateUserProfile,
        selectSubscriptionPlan,
        activeTrailer,
        openTrailer: (item) => setActiveTrailer(item),
        closeTrailer: () => setActiveTrailer(null),
        activePlayer,
        openPlayer: (item) => setActivePlayer(item),
        closePlayer: () => setActivePlayer(null),
        isSearchOpen,
        openSearch: () => setIsSearchOpen(true),
        closeSearch: () => setIsSearchOpen(false),
        isAskQuestionOpen,
        openAskQuestion: () => setIsAskQuestionOpen(true),
        closeAskQuestion: () => setIsAskQuestionOpen(false),
        subscribedEmail,
        subscribeEmail,
        communityPosts,
        refreshCommunity,
        addCommunityPost,
        toggleLikePost,
        addCommentToPost,
        submitSupportQuestion,
        toasts,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
