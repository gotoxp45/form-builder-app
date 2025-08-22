## Form Builder App – Setup Guide

This repository contains a Next.js 15 (App Router) app with a MongoDB backend. It includes:
- Auth (signup, login) with passwords hashed via Node crypto (scrypt)
- Protected routes via Next.js Middleware
- Form/Page builders and submissions

The project uses pnpm and a Node version pinned via `.nvmrc`.

### 1) Prerequisites
- Node (install the version in `.nvmrc`):
  ```bash
  nvm use
  # if needed
  nvm install
  ```
- pnpm:
  ```bash
  corepack enable
  corepack prepare pnpm@latest --activate
  ```
- A MongoDB connection string

### 2) Clone and install
```bash
git clone <your-repo-url>
cd <repo-folder>
nvm use
pnpm install
```

### 3) Environment variables
Create a `.env` file in the project root with at least:
```env
MONGODB_URI="mongodb+srv://<user>:<password>@<cluster>/<db>?retryWrites=true&w=majority"
```

> Note: `server/mongodb.ts` throws if `MONGODB_URI` is missing.

### 4) Run dev server
```bash
pnpm dev
```
Visit `http://localhost:3000`.

### 5) Project structure (high level)
```
app/
  (app)/                 # protected routes (dashboard, builders, public viewers)
  (auth)/                # login, signup pages
  api/                   # Next.js App Router API routes
app/modules/             # domain modules (forms, pages, submissions, users)
server/                  # server-only code (mongodb connection, mongoose models)
components/              # UI components
utils/                   # helpers (password hash, id/date utils, response helpers)
```

### 6) Auth flow (minimal)
- Signup: `POST /api/auth/signup` → creates a user in MongoDB
- Login: `POST /api/auth/login` → verifies password and sets a `fb_session` cookie
- Middleware guards all non-public routes; public routes are `/`, `/login`, `/signup`, `/api/auth/*`, and static assets
- Logout: `POST /api/auth/logout` → clears session

### 7) Common scripts
```bash
pnpm dev            # start dev server (Next.js)
pnpm build          # production build
pnpm start          # start prod server
pnpm lint           # eslint
pnpm lint:fix       # eslint --fix
pnpm format         # prettier --write .
pnpm format:check   # prettier --check .
```

### 8) Troubleshooting
- Hydration mismatch warnings: we use deterministic date formatting (UTC) in UI; if you add new date displays, import `utils/date` helpers instead of `toLocaleString`.
- Mongo connection errors: ensure `MONGODB_URI` is set and reachable; dev hot reload is cached in `server/mongodb.ts`.
- Login redirect loops: delete cookies for `localhost`, ensure `fb_session` is created by `/api/auth/login` and middleware allows `/login`.

### 9) Deployment notes
- Set environment variables in your hosting platform (at minimum `MONGODB_URI`).
- Run `pnpm build` then `pnpm start`.
