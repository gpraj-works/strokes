# Strokes

Strokes is a full-stack social media web application built with the **MERN stack** (MongoDB, Express.js, React, Node.js), **Redux Toolkit**, **Tailwind CSS**, and **Cloudinary**. Users can register and verify accounts, publish posts with media, like and comment with nested replies, search for people and posts, manage friendships, and switch between light and dark themes.

- **Live App:** https://stroke.vercel.app/
- **API Base URL:** https://strokeserver.vercel.app/api/v1
- **Repository:** https://github.com/gpraj-works/strokes
- **Demo Account** (after seeding): `alex@strokes.dev` / `Password@123`

---

## Key Features

- **Authentication & Account Security**
  - Registration with bcrypt password hashing and email verification links (Nodemailer)
  - JWT-based login and route protection (`Authorization: Bearer <token>`)
  - Password reset flow via emailed token link
- **Feed & Post Management**
  - Create text and media posts (image, video, GIF via Cloudinary)
  - Delete your own posts
  - Like/unlike posts and view friends' posts prioritized at the top of the feed
- **Comments & Nested Replies**
  - Add comments and reply to existing comments
  - Like/unlike individual comments and replies
- **People & Post Search**
  - Debounced live people-search dropdown in the top bar matching first name, last name, full name, profession, and location
  - Post search matching both post description and author name (with friends' posts ranked first)
  - Regex-escaped queries to prevent invalid-pattern crashes
- **Friend Management**
  - View friend requests (accept/deny) and friend suggestions
  - View friends list on both desktop and mobile with empty state and profile navigation
  - Send friend requests or unfriend directly from user profiles or your friends list (cleans up both users' friend arrays and prior request records so users can reconnect later)
- **Profile & Preferences**
  - Minimal top bar with Home and Profile avatar navigation
  - Profile view displaying user details, posts, friends list, and (for your own profile) edit modal, light/dark theme toggle, and logout

---

## Architecture

```mermaid
flowchart LR
    Client["React + Vite Client<br/>(Vercel)"]
    API["Express REST API<br/>(Vercel Serverless)"]
    DB["MongoDB Atlas<br/>(Mongoose)"]
    Cloud["Cloudinary<br/>(Media Uploads)"]
    SMTP["SMTP Mail Server<br/>(Nodemailer)"]

    Client -->|"HTTPS / JSON + JWT"| API
    Client -->|"Unsigned multipart upload"| Cloud
    API -->|"Cached connection"| DB
    API -->|"Verification & reset emails"| SMTP
```

The frontend and backend are deployed as **separate Vercel projects** from a single repository (`client/` and `server/`).

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 18, Vite 4, Redux Toolkit, React Router 6, React Hook Form, Axios, Tailwind CSS 3, Moment.js, React Icons |
| **Backend** | Node.js 26.x, Express 4, Mongoose 8, JWT (`jsonwebtoken`), `bcryptjs`, Helmet, CORS, Morgan, Nodemailer |
| **Database & Media** | MongoDB Atlas, Cloudinary (unsigned uploads) |
| **Hosting** | Vercel (separate projects for `client` and `server`) |

---

## Project Structure

```text
strokes/
├── package.json              # Root scripts (setup-project, start-project)
├── start.js                  # Runs client and server concurrently for local dev
├── client/                   # React + Vite frontend
│   ├── vercel.json           # SPA rewrite rules
│   └── src/
│       ├── components/       # TopBar, PostCard, ProfileCard, FriendsCard, EditProfile, etc.
│       ├── pages/            # HomePage, Profile, Login, Register, ResetPassword
│       ├── toolkit/          # Redux store & slices (user, posts, theme)
│       └── utils/            # Axios API client, Cloudinary upload helper, localStorage
└── server/                   # Express + MongoDB REST API
    ├── index.js              # Express app & Vercel serverless entrypoint
    ├── vercel.json           # @vercel/node build & routing config
    ├── seed.js               # Database seeder (users, posts, comments, friend requests)
    ├── config/               # Environment & cached MongoDB connection setup
    ├── controllers/          # authController, userController, postController
    ├── middlewares/          # JWT auth, validation, error handler
    ├── models/               # Users, Posts, Comments, FriendRequest, Verification, PasswordReset
    ├── polyfills/            # Node.js 25+ SlowBuffer polyfill for jsonwebtoken/jwa
    ├── routes/               # /auth, /users, /posts routers
    └── views/                # Email verification & password reset HTML pages
```

---

## API Reference

Base URL: `/api/v1`

### Auth (`/auth`)

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/auth/register` | No | Register a new user and send verification email |
| `POST` | `/auth/login` | No | Authenticate user and return profile + JWT |

### Users (`/users`)

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/users/verify/:userId/:token` | No | Verify email address |
| `POST` | `/users/request-password-reset` | No | Send password reset email |
| `GET` | `/users/reset-password/:userId/:token` | No | Validate reset link and redirect |
| `POST` | `/users/reset-password` | No | Update password |
| `POST` | `/users/userById/:id?` | Yes | Fetch current or target user with populated friends |
| `PUT` | `/users/update-user` | Yes | Update profile details and refresh JWT |
| `POST` | `/users/search` | Yes | Search users by name, profession, or location |
| `POST` | `/users/suggested-friends` | Yes | List non-friend user suggestions |
| `POST` | `/users/friend-request` | Yes | Send a friend request |
| `POST` | `/users/get-friend-request` | Yes | List pending incoming friend requests |
| `POST` | `/users/accept-request` | Yes | Accept or deny a friend request |
| `POST` | `/users/unfriend` | Yes | Remove friendship bidirectionally and clear prior requests |
| `POST` | `/users/profile-view` | Yes | Record a profile view |

### Posts (`/posts`)

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/posts` | Yes | List feed posts (optional `search` query for description/author) |
| `POST` | `/posts/create-post` | Yes | Create a post |
| `GET` | `/posts/:id` | Yes | Get a single post by ID |
| `POST` | `/posts/get-user-post/:id` | Yes | Get posts authored by a user |
| `DELETE` | `/posts/:id` | Yes | Delete a post |
| `GET` | `/posts/comments/:postId` | No | Get comments and nested replies for a post |
| `POST` | `/posts/comment/:id` | Yes | Add a comment to a post |
| `POST` | `/posts/reply-comment/:id` | Yes | Reply to a comment |
| `POST` | `/posts/like/:id` | Yes | Toggle like on a post |
| `POST` | `/posts/like-comment/:id/:rid?` | Yes | Toggle like on a comment or reply |

---

## Engineering Highlights

- **Serverless-safe MongoDB handling:** `server/config/dbConfig.js` caches the Mongoose connection promise across invocations, clears the cache on failure, and enforces a 5 s `serverSelectionTimeoutMS`. A pre-router middleware runs after `cors()` so database outages return a clean `503` JSON response with CORS headers rather than hanging into a Vercel `504` timeout.
- **Node.js 26 compatibility:** Older transitive dependencies of `jsonwebtoken` (`buffer-equal-constant-time`) still reference `buffer.SlowBuffer`, removed in Node.js 25+. `server/polyfills/slowbuffer.cjs` is imported at the top of `server/index.js` so both local scripts and Vercel's `@vercel/node` entrypoint run cleanly on Node 26.
- **Resilient auth & upload flows:** Profile updates issue a fresh JWT bound to the updated user document (`updatedUser._id`), and `fileUpload.js` surfaces explicit Cloudinary error messages instead of silently falling back to stale image URLs.
- **Explicit CORS allowlist:** Configured with `credentials: true` for the production frontend (`https://stroke.vercel.app`) and local Vite dev server (`http://localhost:5173`).

---

## Local Development

### Prerequisites

- Node.js `26.x`
- A MongoDB Atlas (or local MongoDB) connection string
- A Cloudinary account with an unsigned upload preset (default name: `strokes`)
- SMTP credentials (optional, required for verification and password reset emails)

### 1. Clone & Install

```bash
git clone https://github.com/gpraj-works/strokes.git
cd strokes
npm run setup-project
```

### 2. Configure Environment Variables

**`server/.env`**

| Variable | Description |
| --- | --- |
| `MONGO_URI` | MongoDB connection string |
| `SECRET` | Secret key used to sign JWTs |
| `MAIL_HOST` | SMTP host for Nodemailer (port `465`, SSL) |
| `MAIL_USERNAME` | SMTP username / sender email |
| `MAIL_PASSWORD` | SMTP password / app password |

**`client/.env`**

| Variable | Description |
| --- | --- |
| `VITE_REACT_CLOUD_NAME` | Cloudinary cloud name |
| `VITE_CLOUDINARY_UPLOAD_PRESET` | *(Optional)* Unsigned upload preset name (defaults to `strokes`) |
| `VITE_API_URL` | *(Optional)* Override API base URL (defaults to `http://localhost:3002/api/v1` in dev) |

### 3. Seed Sample Data (Optional)

```bash
npm --prefix server run seed
```

Seeds sample users, posts, comments, and friend requests. Prints the test credentials (`alex@strokes.dev` / `Password@123`).

### 4. Run Both Apps

```bash
npm run start-project
```

- Client: `http://localhost:5173`
- Server: `http://localhost:3002`

---

## Deployment Notes (Vercel)

- Both `client/` and `server/` declare `"engines": { "node": "26.x" }` in their `package.json`, which pins the Node.js runtime on Vercel.
- Configure `server/.env` variables in the **server** Vercel project settings, and ensure **MongoDB Atlas → Network Access** allows `0.0.0.0/0` for Vercel's dynamic egress IPs.
- Configure `client/.env` variables (especially `VITE_REACT_CLOUD_NAME`) in the **client** Vercel project settings; Vite embeds `VITE_*` variables at build time, so redeploy after changes.

---

## Known Limitations & Future Improvements

- Automated unit/integration tests are not yet configured.
- Post editing is not yet implemented (create and delete are supported).
- Media uploads require an active Cloudinary account and matching unsigned upload preset.
- Hardcoded deployment URLs in `server/config/envConfig.js` and `server/index.js` CORS allowlist can be moved to environment variables for multi-environment setups.

---

## Author & License

Created by **Pushparaj Gunasekaran** — licensed under the [MIT License](https://opensource.org/licenses/MIT).
