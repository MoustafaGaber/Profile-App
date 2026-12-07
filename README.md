# Moustafa Gaber, portfolio

One-page portfolio. React + Vite, Tailwind CSS (configured through PostCSS, no CDN), and a small Node + Express API that reads his public GitHub repositories.

## How the projects section gets its data

1. The page starts with a bundled snapshot, `src/data/projects.snapshot.json`, so it is never empty and works on a static host.
2. It then calls `GET /api/projects`. If the API answers, the live list replaces the snapshot.
3. The API (`server/index.js`) fetches `api.github.com/users/MoustafaGaber/repos`, keeps the repos listed in `server/projects.js`, and takes language, star count and link from GitHub. Titles and one-line summaries are written by hand in `server/projects.js` because most repos have no description on GitHub. Responses are cached for 10 minutes. If GitHub is unreachable it serves the last cached list, or a short static list if there is none.

To change which repos appear, edit `FEATURED` in `server/projects.js`, then run `npm run snapshot` to refresh the bundled JSON.

## Run it (development)

    npm install
    npm run dev

This starts the API on http://127.0.0.1:3001 and Vite on http://localhost:5173 (Vite proxies `/api` to the API).
Front end only: `npx vite`. The snapshot is used.

## Build it

    npm run build

Output goes to `dist/`. Preview it with the API behind it:

    npm run api &
    npm run preview        # http://127.0.0.1:4173

Or serve the build and the API from one process: `npm run build && npm start`, then open http://127.0.0.1:3001.

## Deploy to Vercel

The repo is ready for Vercel as is: Vite builds the site into `dist/`, and `api/projects.js` becomes the serverless endpoint `/api/projects`. It uses the same code as the local Express server (`server/service.js` and `server/projects.js`), so there is one copy of the GitHub fetch, repo selection, titles and cache.

1. In Vercel choose Add New, Project, and import the GitHub repo.
2. Leave the settings as detected (Framework Vite, build `npm run build`, output `dist`; `vercel.json` already says this).
3. Deploy. Open `/api/projects` on the deployed URL to check it returns JSON with `"source":"github"`.

Environment variables: none are required. Optional: `GITHUB_TOKEN`, a GitHub token with no special scopes (public data only). Without it GitHub allows 60 requests per hour per IP, and Vercel's shared IPs can use that up. The function caches for 10 minutes per instance and the CDN caches for 10 minutes, so it is rarely a problem, and if GitHub refuses the request the site falls back to the bundled snapshot.

The `source` field in the API response tells you what happened: `github` (live), `github-cache`, `github-stale`, or `static` (short built-in list).

To change the featured repos, edit `FEATURED` in `server/projects.js`, run `npm run snapshot`, commit and push. Vercel redeploys on each push.

## Static hosting

Upload `dist/` to any static-only host (no `/api`). The API is not needed and the page will not show live data there: the page falls back to the bundled snapshot. `dist/` uses relative paths, but browsers block ES modules on `file://`, so double-clicking `dist/index.html` will not work. Use `npm run preview` or a static host.

## Files

- `src/App.jsx`: all page content
- `src/useProjects.js`: API call with snapshot fallback
- `server/`: Express API and snapshot script
- `tailwind.config.js`: accent colour `#0f6b5c`
