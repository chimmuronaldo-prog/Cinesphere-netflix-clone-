# CineSphere — Full-Stack OTT Streaming Platform

A cinematic 9-page full-stack movie & TV streaming platform built with **React, TypeScript, Tailwind CSS, Framer Motion, Node.js, Express, MongoDB (Mongoose), and JWT Authentication**, deployable directly to **Vercel**.

## 9 Pages

1. **Home** (`/`) — Hero slider, Latest Releases, Trending Movies & Shows, Most Watched showcase, Movies, TV Shows, Explore Genres, FAQ accordion, Subscription CTA, Footer
2. **Movies** (`/movies`) — Genre filtering, sorting (rating / year / title), trailers & playback
3. **Shows** (`/shows`) — Series catalog with seasons & episode playback
4. **Upcoming** (`/upcoming`) — Premiere calendar with interactive release reminders
5. **Favorites** (`/favorites`) — Synced personal watchlist
6. **Community** (`/community`) — Fan Art Creator showcase, posts, likes, and comments
7. **Account** (`/account`) — JWT Login / Signup, profile, Creator Studio, plan management
8. **Plans** (`/plans`) — Monthly / Annual subscription tiers & checkout activation
9. **Title Details** (`/title/:id`) — Full synopsis, cast, episodes, trailers, and related titles

## Folder Structure

```text
├── api/
│   └── index.ts              # Vercel Serverless Function entry for Express
├── server/
│   ├── app.ts                # Express app configuration & middleware
│   ├── index.ts              # Local Node HTTP server
│   ├── config/db.ts          # Mongoose connection manager (with serverless cache)
│   ├── middleware/auth.ts    # JWT sign/verify & requireAuth middleware
│   ├── models/               # Mongoose schemas (User, Media, Plan, CommunityPost, Support)
│   ├── routes/               # REST API routes (auth, media, wishlist, plans, community, support)
│   └── seed/                 # Automatic MongoDB seeder + in-memory fallback store
├── src/
│   ├── components/           # Reusable UI & modal components
│   ├── context/              # Auth, wishlist & app state synchronized with /api/*
│   ├── pages/                # All 9 application pages
│   └── services/             # Typed REST API & TMDB clients
├── API_DOCS.md               # Complete REST API endpoint documentation
└── vercel.json               # Vercel routing for /api/* and SPA routes
```

## Quick Start

```bash
npm install
cp .env.example .env
npm run dev:full
```

- Frontend runs on `http://127.0.0.1:5173` (with `/api` proxied to Express).
- Backend Express API runs on `http://127.0.0.1:5001`.
- Set `MONGODB_URI` in `.env` (or Vercel Environment Variables) to persist to MongoDB Atlas; if omitted, the server automatically runs with a seeded in-memory store for instant preview.

## Deployment (Vercel)

```bash
npm run lint
npm run build
vercel --prod
```
