// Vercel serverless function: GET /api/projects
import { getProjects } from '../server/service.js'

export default async function handler(_req, res) {
  const data = await getProjects()
  // Let Vercel's CDN cache it too, and serve stale while it refreshes.
  res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=3600')
  res.status(200).json(data)
}
