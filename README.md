# Strokes

A full-stack social media web application built with **React**, **Redux Toolkit**, **Tailwind CSS**, **Node.js**, **Express**, **MongoDB**, and **Cloudinary** — featuring JWT authentication with email verification, posts with media uploads, nested comment replies, live people and post search, bidirectional friend management, and dark/light theming.

**Live App:** [stroke.vercel.app](https://stroke.vercel.app/) · **API:** [strokeserver.vercel.app/api/v1](https://strokeserver.vercel.app/api/v1) · **Demo Login** *(after seeding)*: `alex@strokes.dev` / `Password@123`

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React 18, Vite 4, React Router 6, Redux Toolkit, React Hook Form, Axios |
| **Styling & UI** | Tailwind CSS 3, Moment.js, React Icons, CSS variable-based dark/light themes |
| **Backend** | Node.js 26.x, Express 4, Helmet, CORS, Morgan, Nodemailer |
| **Database & Auth** | MongoDB Atlas (Mongoose 8), JWT (`jsonwebtoken`), `bcryptjs` |
| **Media & Hosting** | Cloudinary (unsigned uploads), separate Vercel deployments for `client` and `server` |

## Key Features

- **Authentication & Email Flows**: Registration with `bcryptjs` password hashing, email verification links via Nodemailer (SMTP/SSL), JWT-protected endpoints (`Authorization: Bearer <token>`), and tokenized password reset with dedicated HTML views (`server/views/`).
- **Feed & Media Posts**: Create text and media posts (image, video, GIF uploaded to Cloudinary), delete your own posts, toggle likes, and view feeds prioritized with friends' posts first. Upload errors are surfaced inline rather than swallowed silently.
- **Comments & Nested Replies**: Comment on posts, reply to individual comments, and toggle likes on both comments and replies.
- **Live People & Post Search**: Debounced (300 ms) top-bar dropdown searching users by first name, last name, full name, profession, or location (`POST /api/v1/users/search`). Submitting searches on `/` also filters posts by both description and author name while escaping regex characters and keeping non-friend matches visible.
- **Bidirectional Friend Management**: Accept or deny incoming friend requests, browse suggested users, view the friends list on both desktop and mobile (with empty state), and add or unfriend users directly from profiles or your friends list. Unfriending updates both users' `friends` arrays and clears prior `FriendRequest` documents so users can reconnect later.
- **Minimal Top Bar & Profile Hub**: The top bar exposes only the logo, search bar, **Home**, and **Profile** avatar links. Navigating to your profile (`/profile/:id`) displays your posts, friends list, and account controls (edit profile modal, light/dark theme toggle, and logout). Profile updates reissue a fresh JWT bound to the updated user document.
- **Serverless Resilience on Vercel (Node.js 26)**: Mongoose connections are cached across serverless invocations with `serverSelectionTimeoutMS: 5000`; a pre-router middleware runs after `cors()` so database outages return a clean `503` JSON response with CORS headers instead of hanging into a `504` timeout. A `SlowBuffer` polyfill (`server/polyfills/slowbuffer.cjs`) is loaded at the entrypoint for compatibility with `jsonwebtoken`'s `buffer-equal-constant-time` dependency on Node.js 25+.

## MongoDB Data Model & API Reference

### Mongoose Models

| Model | Key Fields | Purpose |
| :--- | :--- | :--- |
| `Users` | `firstName`, `lastName`, `email` (unique), `password`, `location`, `profileUrl`, `profession`, `friends` (`ObjectId[]`), `views` (`String[]`), `verified` | User profiles, authentication state, and bidirectional friend graph |
| `Posts` | `userId` (`Users` ref), `description`, `image`, `likes` (`String[]`), `comments` (`ObjectId[]`) | Feed posts and engagement references |
| `Comments` | `userId`, `postId`, `comment`, `from`, `likes`, `replies[]` (`rid`, `userId`, `from`, `replyAt`, `comment`, `likes`) | Comments with embedded nested replies and per-reply likes |
| `FriendRequest` | `requestFrom` (`Users` ref), `requestTo` (`Users` ref), `requestStatus` | Pending, accepted, or denied friend requests |
| `Verification` | `userId`, `token`, `createdAt`, `expiresAt` | Hashed email verification tokens |
| `Password-Reset` | `userId` (unique), `email` (unique), `token`, `createdAt`, `expiresAt` | Hashed password reset tokens |

### REST API (`/api/v1`)

| Group | Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- | :--- |
| **Auth** | `POST` | `/auth/register` | No | Register a user and send verification email |
| | `POST` | `/auth/login` | No | Authenticate user and return profile + JWT |
| **Users** | `GET` | `/users/verify/:userId/:token` | No | Verify email address |
| | `POST` | `/users/request-password-reset` | No | Send password reset link |
| | `GET` | `/users/reset-password/:userId/:token` | No | Validate reset link and redirect |
| | `POST` | `/users/reset-password` | No | Update password |
| | `POST` | `/users/userById/:id?` | JWT | Fetch current or target user with populated friends |
| | `PUT` | `/users/update-user` | JWT | Update profile fields and return refreshed JWT |
| | `POST` | `/users/search` | JWT | Search users by name, profession, or location |
| | `POST` | `/users/suggested-friends` | JWT | List non-friend user suggestions |
| | `POST` | `/users/friend-request` | JWT | Send a friend request |
| | `POST` | `/users/get-friend-request` | JWT | List pending incoming friend requests |
| | `POST` | `/users/accept-request` | JWT | Accept or deny a friend request |
| | `POST` | `/users/unfriend` | JWT | Remove friendship bidirectionally and clear prior requests |
| | `POST` | `/users/profile-view` | JWT | Record a profile view |
| **Posts** | `POST` | `/posts` | JWT | Fetch feed posts (optional `search` for description/author) |
| | `POST` | `/posts/create-post` | JWT | Create a post |
| | `GET` | `/posts/:id` | JWT | Fetch a single post by ID |
| | `POST` | `/posts/get-user-post/:id` | JWT | Fetch posts by user ID |
| | `DELETE` | `/posts/:id` | JWT | Delete a post |
| | `GET` | `/posts/comments/:postId` | No | Fetch comments and replies for a post |
| | `POST` | `/posts/comment/:id` | JWT | Add a comment to a post |
| | `POST` | `/posts/reply-comment/:id` | JWT | Add a reply to a comment |
| | `POST` | `/posts/like/:id` | JWT | Toggle like on a post |
| | `POST` | `/posts/like-comment/:id/:rid?` | JWT | Toggle like on a comment or reply |

## Project Structure

```text
strokes/
├── package.json                  # Root orchestration scripts
├── start.js                      # Spawns client and server concurrently with prefixed logs
├── client/
│   ├── vercel.json               # SPA fallback rewrite rules
│   ├── package.json              # Pins Node.js 26.x via engines
│   └── src/
│       ├── components/           # TopBar, PostCard, ProfileCard, FriendsCard, EditProfile, etc.
│       ├── pages/                # HomePage, Profile, Login, Register, ResetPassword
│       ├── toolkit/              # Redux store & slices (user, posts, theme)
│       └── utils/                # Axios client, Cloudinary upload helper, localStorage
└── server/
    ├── index.js                  # Express app, CORS allowlist, DB middleware, Vercel entrypoint
    ├── vercel.json               # @vercel/node build & routing config
    ├── package.json              # Pins Node.js 26.x via engines
    ├── seed.js                   # Seeds users, posts, comments, and friend requests
    ├── config/                   # Environment config & cached MongoDB connection
    ├── controllers/              # authController, userController, postController
    ├── middlewares/              # authMiddleware, validationMiddleware, errorMiddleware
    ├── models/                   # Mongoose schemas
    ├── polyfills/                # Node.js 25+ SlowBuffer polyfill (slowbuffer.cjs)
    ├── routes/                   # /auth, /users, /posts routers
    └── views/                    # Email verification & password reset HTML pages
```

## Getting Started

### Prerequisites

- Node.js `26.x` and npm
- A **MongoDB Atlas** (or local MongoDB) database
- A **Cloudinary** account with an unsigned upload preset (default: `strokes`)
- SMTP credentials *(optional, required for verification and password reset emails)*

### Local Setup

1. **Clone the repository and install dependencies**
   ```bash
   git clone https://github.com/gpraj-works/strokes.git
   cd strokes
   npm run setup-project
   ```

2. **Configure environment variables**

   Create `server/.env`:
   ```env
   MONGO_URI=your_mongodb_connection_string
   SECRET=your_jwt_secret
   MAIL_HOST=your_smtp_host
   MAIL_USERNAME=your_smtp_username
   MAIL_PASSWORD=your_smtp_password
   ```

   Create `client/.env`:
   ```env
   VITE_REACT_CLOUD_NAME=your_cloudinary_cloud_name
   VITE_CLOUDINARY_UPLOAD_PRESET=strokes
   VITE_API_URL=http://localhost:3002/api/v1
   ```
   > `VITE_CLOUDINARY_UPLOAD_PRESET` defaults to `strokes` and `VITE_API_URL` automatically falls back to `http://localhost:3002/api/v1` in development.

3. **Seed starter data *(optional)***
   ```bash
   npm --prefix server run seed
   ```
   Populates sample users, posts, comments, and friend requests and prints the demo login (`alex@strokes.dev` / `Password@123`).

4. **Run client and server together**
   ```bash
   npm run start-project
   ```
   Open [http://localhost:5173](http://localhost:5173) (API runs on [http://localhost:3002](http://localhost:3002)).

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run setup-project` | Installs dependencies in both `server/` and `client/` |
| `npm run start-project` | Starts both server (nodemon) and client (Vite) with prefixed logs |
| `npm --prefix server run seed` | Seeds starter users, posts, comments, and friend requests |
| `npm --prefix client run build` | Builds the production Vite bundle into `client/dist/` |
| `npm --prefix client run lint` | Runs ESLint across `client/` (`--max-warnings 0`) |

## Deployment (Vercel)

- `client/` and `server/` are deployed as **separate Vercel projects**, both pinned to `"engines": { "node": "26.x" }`.
- In **MongoDB Atlas → Network Access**, allow `0.0.0.0/0` so Vercel's dynamic serverless egress IPs can connect.
- Set `server/.env` variables in the server project's Vercel Environment Variables, and `client/.env` variables (notably `VITE_REACT_CLOUD_NAME`) in the client project's build environment. Redeploy after any env var change.

## Engineering Trade-offs & Production Roadmap

This project prioritizes a straightforward MERN deployment with clear separation between frontend and serverless API. Before scaling to production traffic, the next recommended improvements are:

- **Automated tests & CI**: Add unit/integration tests covering auth, friend request/unfriend transactions, search edge cases, and React UI flows (plus remove placeholder `test` script in `server/package.json`).
- **Environment-driven origins & URLs**: Move hardcoded production URLs in `server/config/envConfig.js` and the CORS allowlist in `server/index.js` into environment variables for preview/staging deployments.
- **Authorization & validation hardening**: Enforce post ownership checks on `DELETE /posts/:id`, protect `GET /posts/comments/:postId` if private feeds are introduced, validate ObjectIds before querying, and replace `alert()`/`confirm()` dialogs with in-app toasts and modals.
- **Feature & media polish**: Add post editing, cursor-based feed pagination, and signed server-side media uploads (avoiding reliance on an unsigned client preset).

## License

Licensed under the [MIT License](https://opensource.org/licenses/MIT).
