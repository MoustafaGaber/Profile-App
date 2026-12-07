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

## Static hosting

Upload `dist/` to any static host. The API is not needed: the page falls back to the bundled snapshot. `dist/` uses relative paths, but browsers block ES modules on `file://`, so double-clicking `dist/index.html` will not work. Use `npm run preview` or a static host.

## Files

- `src/App.jsx`: all page content
- `src/useProjects.js`: API call with snapshot fallback
- `server/`: Express API and snapshot script
- `tailwind.config.js`: accent colour `#0f6b5c`
