// The one place that decides what /api/projects returns.
// Used by the Express server (server/index.js) and the Vercel function (api/projects.js).
import { fetchGithubProjects, STATIC_FALLBACK } from './projects.js'

export const TTL_MS = 10 * 60 * 1000
let cache = null // { at, projects }

export async function getProjects() {
  if (cache && Date.now() - cache.at < TTL_MS) {
    return { source: 'github-cache', projects: cache.projects }
  }
  try {
    const projects = await fetchGithubProjects()
    cache = { at: Date.now(), projects }
    return { source: 'github', projects }
  } catch (err) {
    console.warn('GitHub fetch failed:', err.message)
    // Stale data if we have it, otherwise the short static list.
    if (cache) return { source: 'github-stale', projects: cache.projects }
    return { source: 'static', projects: STATIC_FALLBACK }
  }
}
