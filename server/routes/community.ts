import { Router } from 'express';
import { isMongoConnected } from '../config/db';
import { CommunityPostModel } from '../models/CommunityPost';
import { UserModel } from '../models/User';
import { memoryStore } from '../seed/memoryStore';
import { optionalAuth, type AuthenticatedRequest } from '../middleware/auth';

const router = Router();

function serializePost(p: {
  postId: string;
  author: string;
  handle: string;
  isCreator: boolean;
  avatarColor: string;
  title: string;
  mediaTag: string;
  content: string;
  artworkUrl?: string;
  likes: number;
  likedBy?: string[];
  comments: { id: string; author: string; text: string; time: string }[];
  createdAtLabel: string;
}, currentUserId?: string) {
  return {
    id: p.postId,
    author: p.author,
    handle: p.handle,
    isCreator: p.isCreator,
    avatarColor: p.avatarColor,
    title: p.title,
    mediaTag: p.mediaTag,
    content: p.content,
    artworkUrl: p.artworkUrl,
    likes: p.likes,
    likedByMe: currentUserId ? Boolean(p.likedBy?.includes(currentUserId)) : false,
    comments: p.comments,
    createdAt: p.createdAtLabel,
  };
}

// GET /api/community
router.get('/', optionalAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const creatorsOnly = req.query.creators === 'true';
    const userId = req.auth?.userId;

    if (isMongoConnected()) {
      const filter = creatorsOnly ? { isCreator: true } : {};
      const posts = await CommunityPostModel.find(filter).sort({ createdAt: -1 }).lean();
      res.json({ posts: posts.map((p) => serializePost(p, userId)) });
      return;
    }

    const posts = creatorsOnly
      ? memoryStore.posts.filter((p) => p.isCreator)
      : memoryStore.posts;
    res.json({ posts: posts.map((p) => serializePost(p, userId)) });
  } catch {
    res.status(500).json({ error: 'Failed to load community feed.' });
  }
});

// POST /api/community
router.post('/', optionalAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const { title, mediaTag, content, artworkUrl, isCreator, author, handle } = req.body as {
      title?: string;
      mediaTag?: string;
      content?: string;
      artworkUrl?: string;
      isCreator?: boolean;
      author?: string;
      handle?: string;
    };

    if (!title?.trim() || !content?.trim()) {
      res.status(400).json({ error: 'Post title and content are required.' });
      return;
    }

    let resolvedAuthor = author?.trim() || 'CineSphere Member';
    let resolvedHandle = handle?.trim() || '@cinesphere_member';
    const userId = req.auth?.userId;

    if (userId) {
      if (isMongoConnected()) {
        const user = await UserModel.findById(userId);
        if (user) {
          resolvedAuthor = user.name;
          resolvedHandle = user.creatorHandle || `@${user.name.toLowerCase().replace(/\s+/g, '_')}`;
        }
      } else {
        const memUser = memoryStore.users.find((u) => u.id === userId);
        if (memUser) {
          resolvedAuthor = memUser.name;
          resolvedHandle = memUser.creatorHandle || `@${memUser.name.toLowerCase().replace(/\s+/g, '_')}`;
        }
      }
    }

    const postId = `post-${Date.now()}`;
    const postPayload = {
      postId,
      author: resolvedAuthor,
      authorId: userId,
      handle: resolvedHandle,
      isCreator: Boolean(isCreator),
      avatarColor: 'from-[#8500FF] to-[#5C00B8]',
      title: title.trim(),
      mediaTag: mediaTag?.trim() || 'CineSphere',
      content: content.trim(),
      artworkUrl: artworkUrl?.trim() || undefined,
      likes: 1,
      likedBy: userId ? [userId] : [],
      comments: [],
      createdAtLabel: 'Just now',
    };

    if (isMongoConnected()) {
      const created = await CommunityPostModel.create(postPayload);
      res.status(201).json({ post: serializePost(created.toObject(), userId) });
      return;
    }

    memoryStore.posts.unshift(postPayload);
    res.status(201).json({ post: serializePost(postPayload, userId) });
  } catch {
    res.status(500).json({ error: 'Failed to publish post.' });
  }
});

// POST /api/community/:id/like
router.post('/:id/like', optionalAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const postId = String(req.params.id);
    const actorId = req.auth?.userId || 'guest-session';

    if (isMongoConnected()) {
      const post = await CommunityPostModel.findOne({ postId });
      if (!post) {
        res.status(404).json({ error: 'Post not found.' });
        return;
      }
      const alreadyLiked = post.likedBy.includes(actorId);
      if (alreadyLiked) {
        post.likedBy = post.likedBy.filter((id) => id !== actorId);
        post.likes = Math.max(0, post.likes - 1);
      } else {
        post.likedBy.push(actorId);
        post.likes += 1;
      }
      await post.save();
      res.json({ post: serializePost(post.toObject(), actorId) });
      return;
    }

    const memPost = memoryStore.posts.find((p) => p.postId === postId);
    if (!memPost) {
      res.status(404).json({ error: 'Post not found.' });
      return;
    }
    const alreadyLiked = memPost.likedBy.includes(actorId);
    if (alreadyLiked) {
      memPost.likedBy = memPost.likedBy.filter((id) => id !== actorId);
      memPost.likes = Math.max(0, memPost.likes - 1);
    } else {
      memPost.likedBy.push(actorId);
      memPost.likes += 1;
    }
    res.json({ post: serializePost(memPost, actorId) });
  } catch {
    res.status(500).json({ error: 'Failed to toggle like.' });
  }
});

// POST /api/community/:id/comments
router.post('/:id/comments', optionalAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const postId = String(req.params.id);
    const { text, author } = req.body as { text?: string; author?: string };
    if (!text?.trim()) {
      res.status(400).json({ error: 'Comment text is required.' });
      return;
    }

    let commentAuthor = author?.trim() || 'CineSphere Guest';
    if (req.auth?.userId) {
      if (isMongoConnected()) {
        const u = await UserModel.findById(req.auth.userId);
        if (u) commentAuthor = u.name;
      } else {
        const u = memoryStore.users.find((x) => x.id === req.auth!.userId);
        if (u) commentAuthor = u.name;
      }
    }

    const comment = {
      id: `c-${Date.now()}`,
      author: commentAuthor,
      text: text.trim(),
      time: 'Just now',
    };

    if (isMongoConnected()) {
      const post = await CommunityPostModel.findOne({ postId });
      if (!post) {
        res.status(404).json({ error: 'Post not found.' });
        return;
      }
      post.comments.push(comment);
      await post.save();
      res.status(201).json({ post: serializePost(post.toObject(), req.auth?.userId) });
      return;
    }

    const memPost = memoryStore.posts.find((p) => p.postId === postId);
    if (!memPost) {
      res.status(404).json({ error: 'Post not found.' });
      return;
    }
    memPost.comments.push(comment);
    res.status(201).json({ post: serializePost(memPost, req.auth?.userId) });
  } catch {
    res.status(500).json({ error: 'Failed to add comment.' });
  }
});

export default router;
