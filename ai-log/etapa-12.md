# Stage 12: AI log

## Tools
- Claude (Cowork)

## Conversations
- Claude (Cowork) session – no share link, Cowork sessions cannot be shared (stage 12: Docker Compose)

## Key requests

### 1. Backend ready for a container
- Asked: Make the server wait for the database instead of stopping at the first error, and write the backend Dockerfile.
- Got: `asteaptaDb()` in `server.js` (10 tries, 3 s apart), `backend/Dockerfile` on `node:22-alpine` with `npm ci --omit=dev` and `USER node`, and `backend/.dockerignore`.
- Changed or rejected: Kept the `JWT_SECRET` check before the database check. Tested with the database stopped: the server counted three failed tries, then connected when MariaDB started.

### 2. Frontend served by nginx
- Asked: A production image for the React app.
- Got: a two-step `frontend/Dockerfile` (Node builds, nginx serves `dist/`), `frontend/nginx.conf` with `try_files` and long caching for `/assets/`, and `frontend/.dockerignore`.
- Changed or rejected: Checked that the lock file also has the Linux (musl) build packages that Vite needs in the Alpine image. Tested the nginx config: `/piese/1` and any unknown address get `index.html`, so React Router shows the detail page or its own 404 page.

### 3. Three services in compose
- Asked: Extend `docker-compose.yml` with the backend and the frontend.
- Got: the `backend` and `frontend` services, `depends_on` with `service_healthy`, required variables with `${VAR:?message}` and the new keys in `.env.example` (`JWT_SECRET`, `JWT_EXPIRES_IN`, `FRONTEND_PORT`, `BACKEND_PORT`).
- Changed or rejected: Kept the `bikeshop` database name. The database port is no longer published; I left it as a comment, because I still use `npm run dev` with the database in Docker. `VITE_API_URL` stays `http://localhost:3001`, because the requests are made by the browser, which does not know the name `backend`. Tested the built app on port 8080 against the API on 3001: login, the two users, add, edit, refresh on a detail page.

## What I learned / what did not work
- Inside the compose network the database is called `db`, not `localhost`; the browser, however, only sees the ports published on the computer.
- Vite writes `VITE_API_URL` into the files at build time, so it is a build argument, not a variable read when the container starts.
- `docker compose down -v` is needed when `schema.sql` changes, because the init script only runs on an empty volume.
