import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { fetchGithubProjects, STATIC_FALLBACK } from './projects.js'

const PORT = process.env.PORT || 3001
const TTL_MS = 10 * 60 * 1000
const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist')

const app = express()
let cache = null // { at, projects }

app.get('/api/projects', async (_req, res) => {
  if (cache && Date.now() - cache.at < TTL_MS) {
    return res.json({ source: 'github-cache', projects: cache.projects })
  }
  try {
    const projects = await fetchGithubProjects()
    cache = { at: Date.now(), projects }
    res.json({ source: 'github', projects })
  } catch (err) {
    console.warn('GitHub fetch failed:', err.message)
    // Serve stale data if we have it, otherwise the short static list.
    if (cache) return res.json({ source: 'github-stale', projects: cache.projects })
    res.json({ source: 'static', projects: STATIC_FALLBACK })
  }
})

// Optional: serve the built site from the same process (npm run build, then npm start).
app.use(express.static(dist))

app.listen(PORT, '127.0.0.1', () => console.log(`API on http://127.0.0.1:${PORT}`))
