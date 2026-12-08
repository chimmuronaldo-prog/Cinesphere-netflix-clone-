# CineSphere REST API Documentation

Base URL (Local): `http://127.0.0.1:5001/api`  
Base URL (Production / Vercel): `https://<your-deployment>.vercel.app/api`

---

## Authentication

Protected endpoints require a Bearer JWT token issued by `/api/auth/signup`, `/api/auth/login`, or `/api/auth/demo`:

```http
Authorization: Bearer <jwt-token>
```

Passwords are hashed with `bcryptjs` (salt rounds: 10), and JWTs are signed with `JWT_SECRET` (7-day expiry).

---

## Endpoints

### 1. Health Check
- **`GET /api/health`**
  - Response `200`:
    ```json
    {
      "ok": true,
      "service": "CineSphere REST API",
      "database": "mongodb",
      "timestamp": "2026-12-08T08:30:00.000Z"
    }
    ```

### 2. Authentication & User Profile
- **`POST /api/auth/signup`**
  - Body: `{ "name": string, "email": string, "password": string, "plan"?: "CineBasic" | "CinePlus 4K" | "CineSphere Studio" }`
  - Response `201`: `{ "token": string, "user": UserProfile }`
- **`POST /api/auth/login`**
  - Body: `{ "email": string, "password": string }`
  - Response `200`: `{ "token": string, "user": UserProfile }`
- **`POST /api/auth/demo`**
  - Response `200`: `{ "token": string, "user": UserProfile }` (`demo@cinesphere.tv`)
- **`GET /api/auth/me`** *(Auth required)*
  - Response `200`: `{ "user": UserProfile }`
- **`PUT /api/auth/profile`** *(Auth required)*
  - Body: `{ "name"?: string, "plan"?: PlanName, "isCreatorProfile"?: boolean, "creatorHandle"?: string, "creatorBio"?: string }`
  - Response `200`: `{ "user": UserProfile }`

### 3. Movies & TV Shows Catalog
- **`GET /api/media/home`**
  - Returns curated sections for the homepage: `heroMovies`, `latestReleases`, `trending`, `mostWatched`, `mostWatchedDeck`, `movies`, `shows`, `upcoming`.
- **`GET /api/media`**
  - Query params: `type` (`movie` | `tv`), `genre` (e.g. `Action`, `Sci-Fi`), `search`, `status` (`released` | `upcoming`), `sort` (`rating` | `year` | `title`).
  - Response `200`: `{ "count": number, "items": MediaItem[] }`
- **`GET /api/media/:id`**
  - Response `200`: `{ "item": MediaItem, "related": MediaItem[] }`

### 4. Wishlist & Premiere Reminders
- **`GET /api/wishlist`** *(Auth required)*
  - Response `200`: `{ "wishlistIds": string[], "notifyIds": string[], "items": MediaItem[] }`
- **`POST /api/wishlist/:mediaId`** *(Auth required)*
  - Toggles `mediaId` in the user's wishlist. Response `200`: `{ "wishlistIds": string[], "saved": boolean }`
- **`DELETE /api/wishlist/:mediaId`** *(Auth required)*
  - Removes `mediaId` from wishlist. Response `200`: `{ "wishlistIds": string[] }`
- **`POST /api/wishlist/notify/:mediaId`** *(Auth required)*
  - Toggles upcoming release alert. Response `200`: `{ "notifyIds": string[], "notified": boolean }`

### 5. Subscription Plans & Newsletter
- **`GET /api/plans`**
  - Response `200`: `{ "plans": PlanDTO[] }`
- **`POST /api/plans/subscribe`** *(Auth required)*
  - Body: `{ "plan": "CineBasic" | "CinePlus 4K" | "CineSphere Studio" }`
  - Response `200`: `{ "message": string, "plan": string, "isCreatorProfile": boolean }`
- **`POST /api/plans/newsletter`**
  - Body: `{ "email": string }`
  - Response `201`: `{ "ok": true, "email": string }`

### 6. Community & Fan Art Creators
- **`GET /api/community`**
  - Query param: `creators=true` (optional)
  - Response `200`: `{ "posts": CommunityPost[] }`
- **`POST /api/community`**
  - Body: `{ "title": string, "mediaTag": string, "content": string, "artworkUrl"?: string, "isCreator": boolean }`
  - Response `201`: `{ "post": CommunityPost }`
- **`POST /api/community/:id/like`**
  - Toggles like count on post `:id`. Response `200`: `{ "post": CommunityPost }`
- **`POST /api/community/:id/comments`**
  - Body: `{ "text": string }`
  - Response `201`: `{ "post": CommunityPost }`

### 7. FAQs & Support
- **`GET /api/faqs`**
  - Response `200`: `{ "faqs": FAQItem[] }`
- **`POST /api/support/questions`**
  - Body: `{ "email": string, "topic": string, "question": string }`
  - Response `201`: `{ "ok": true, "ticketId": string }`
