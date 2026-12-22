# Virtual Cafe

A browser-based ambient cafe: pick a vibe and scene, mix room sounds (native HTMLAudioElement), and run a focus session timer with a completion celebration. Built with Remix 2 (Vite) on a custom Express server, styled with Tailwind CSS 3.

The app is served under the fixed base path `/virtual-cafe` (Remix `basename` in `vite.config.js`), e.g. http://localhost:3000/virtual-cafe/. Routes: `/` (main room with session timer) and `/relax` (simpler mixer view), both under that prefix.

## Requirements

Node >= 20 (`engines` in `package.json`). The Docker image uses Node 26.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Express + Vite HMR on http://localhost:3000 |
| `npm run build` | Production build into `build/` |
| `npm start` | Run the production server (run `npm run build` first) |
| `npm test` | Playwright e2e tests (`npm run test:debug` to debug) |
| `npm run lint` | ESLint |

First run: `npm ci`, and `npx playwright install chromium` before the tests.

## Deployment

- Docker: multi-stage `Dockerfile` (build, prune dev deps, run as non-root). Listens on `PORT` (default 3000), `HOST=0.0.0.0`.

  ```sh
  docker build -t virtual-cafe .
  docker run --rm -p 3000:3000 virtual-cafe
  ```

- Fly.io: `fly.toml` (app `hongphuc-virtual-cafe`, region `sin`). Deploy with `fly deploy`.

## CI notifications

GitHub Actions failure notifications are documented in [`docs/ACTIONS_NOTIFICATIONS.md`](docs/ACTIONS_NOTIFICATIONS.md).
