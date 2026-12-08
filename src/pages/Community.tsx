import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, MessageCircle, Palette, Plus, Send, Sparkles } from 'lucide-react';
import { useApp } from '../context/useApp';
import { MediaImage } from '../components/MediaImage';

export const Community: React.FC = () => {
  const { communityPosts, addCommunityPost, toggleLikePost, addCommentToPost, user } = useApp();
  const [filter, setFilter] = useState<'all' | 'creators'>('all');
  const [composerOpen, setComposerOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [mediaTag, setMediaTag] = useState('The Batman');
  const [content, setContent] = useState('');
  const [isCreator, setIsCreator] = useState(true);
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});

  const visiblePosts =
    filter === 'creators' ? communityPosts.filter((p) => p.isCreator) : communityPosts;

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    addCommunityPost({
      author: user?.name || 'CineSphere Member',
      handle: user?.creatorHandle || `@${(user?.name || 'member').toLowerCase().replace(/\s+/g, '_')}`,
      isCreator,
      avatarColor: 'from-[#8500FF] to-[#5C00B8]',
      title: title.trim(),
      mediaTag: mediaTag.trim() || 'CineSphere',
      content: content.trim(),
    });
    setTitle('');
    setContent('');
    setComposerOpen(false);
  };

  return (
    <main className="min-h-screen bg-[#050505] pt-24 pb-20">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#C285FF]">
              Fan Art &amp; Cinema Discussions
            </p>
            <h1 className="mt-1 text-3xl sm:text-4xl font-bold text-white">CineSphere Community</h1>
            <p className="mt-1.5 text-sm text-[#A6A0B0]">
              Explore Fan Art Creator showcases, alternate posters, and episode breakdowns.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setComposerOpen((o) => !o)}
            className="btn-purple-primary inline-flex items-center gap-2 self-start md:self-auto rounded-md px-4 py-2.5 text-xs font-semibold text-white cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Share Post / Fan Art</span>
          </button>
        </div>

        {/* Post Composer */}
        {composerOpen && (
          <motion.form
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handlePublish}
            className="mt-6 rounded-2xl border border-[#8500FF]/45 bg-[#100818] p-5 sm:p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-white">Create Community Post</h2>
              <label className="inline-flex items-center gap-2 text-xs text-[#D6D1E0] cursor-pointer">
                <input
                  type="checkbox"
                  checked={isCreator}
                  onChange={(e) => setIsCreator(e.target.checked)}
                  className="accent-[#8500FF]"
                />
                <span>Tag as Fan Art Creator</span>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Post title or artwork caption"
                className="rounded-lg border border-white/15 bg-[#050505] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#8500FF] focus:outline-none"
              />
              <input
                type="text"
                value={mediaTag}
                onChange={(e) => setMediaTag(e.target.value)}
                placeholder="Movie / Show tag (e.g., Dune)"
                className="rounded-lg border border-white/15 bg-[#050505] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#8500FF] focus:outline-none"
              />
            </div>

            <textarea
              required
              rows={3}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Share your cinematic review, theory, or creative process..."
              className="w-full rounded-lg border border-white/15 bg-[#050505] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#8500FF] focus:outline-none"
            />

            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setComposerOpen(false)}
                className="btn-glass-secondary rounded-md px-4 py-2 text-xs font-medium text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-purple-primary rounded-md px-5 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                Publish Post
              </button>
            </div>
          </motion.form>
        )}

        {/* Filter Tabs */}
        <div className="mt-6 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-all cursor-pointer ${
              filter === 'all'
                ? 'border-[#8500FF] bg-[#8500FF] text-white'
                : 'border-white/15 bg-[#100818] text-[#A6A0B0] hover:text-white'
            }`}
          >
            All Activity
          </button>
          <button
            type="button"
            onClick={() => setFilter('creators')}
            className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-medium transition-all cursor-pointer ${
              filter === 'creators'
                ? 'border-[#8500FF] bg-[#8500FF] text-white'
                : 'border-white/15 bg-[#100818] text-[#A6A0B0] hover:text-white'
            }`}
          >
            <Palette className="h-3.5 w-3.5" />
            <span>Fan Art Creators</span>
          </button>
        </div>

        {/* Feed */}
        <div className="mt-6 space-y-6">
          {visiblePosts.map((post) => (
            <article
              key={post.id}
              className="overflow-hidden rounded-2xl border border-white/10 bg-[#100818] p-5 sm:p-6"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${post.avatarColor} text-xs font-bold text-white`}
                  >
                    {post.author
                      .split(' ')
                      .map((n) => n[0])
                      .join('')
                      .slice(0, 2)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-white">{post.author}</p>
                      {post.isCreator && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#8500FF]/50 bg-[#8500FF]/20 px-2 py-0.5 text-[10px] font-semibold text-[#D6AEFF]">
                          <Sparkles className="h-2.5 w-2.5" />
                          Creator
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#A6A0B0]">
                      {post.handle} • {post.createdAt}
                    </p>
                  </div>
                </div>

                <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-[#C88BFF]">
                  {post.mediaTag}
                </span>
              </div>

              <h3 className="mt-4 text-base sm:text-lg font-bold text-white">{post.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#B6B0C2]">{post.content}</p>

              {post.artworkUrl && (
                <div className="mt-4 overflow-hidden rounded-xl border border-white/10 aspect-[16/9] max-h-[340px] w-full bg-black">
                  <MediaImage
                    src={post.artworkUrl}
                    alt={post.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

              {/* Actions */}
              <div className="mt-4 flex items-center gap-5 border-t border-white/10 pt-3.5">
                <button
                  type="button"
                  onClick={() => toggleLikePost(post.id)}
                  className={`inline-flex items-center gap-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    post.likedByMe ? 'text-[#C285FF]' : 'text-[#A6A0B0] hover:text-white'
                  }`}
                >
                  <Heart
                    className={`h-4 w-4 ${post.likedByMe ? 'fill-[#8500FF] text-[#8500FF]' : ''}`}
                  />
                  <span>{post.likes}</span>
                </button>
                <span className="inline-flex items-center gap-1.5 text-xs text-[#A6A0B0]">
                  <MessageCircle className="h-4 w-4" />
                  <span>{post.comments.length} Comments</span>
                </span>
              </div>

              {/* Comments */}
              {post.comments.length > 0 && (
                <div className="mt-3 space-y-2 rounded-xl bg-[#050505]/70 p-3.5">
                  {post.comments.map((c) => (
                    <div key={c.id} className="text-xs">
                      <span className="font-semibold text-white">{c.author}</span>{' '}
                      <span className="text-[#A6A0B0]">{c.text}</span>{' '}
                      <span className="text-[10px] text-white/35">• {c.time}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Add Comment */}
              <div className="mt-3 flex items-center gap-2">
                <input
                  type="text"
                  value={commentDrafts[post.id] || ''}
                  onChange={(e) =>
                    setCommentDrafts((prev) => ({ ...prev, [post.id]: e.target.value }))
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && commentDrafts[post.id]?.trim()) {
                      addCommentToPost(post.id, commentDrafts[post.id]);
                      setCommentDrafts((prev) => ({ ...prev, [post.id]: '' }));
                    }
                  }}
                  placeholder="Write a comment..."
                  className="flex-1 rounded-lg border border-white/10 bg-[#050505] px-3 py-2 text-xs text-white placeholder:text-white/35 focus:border-[#8500FF] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (commentDrafts[post.id]?.trim()) {
                      addCommentToPost(post.id, commentDrafts[post.id]);
                      setCommentDrafts((prev) => ({ ...prev, [post.id]: '' }));
                    }
                  }}
                  aria-label="Send comment"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#8500FF] text-white hover:bg-[#9926FF] cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
};
