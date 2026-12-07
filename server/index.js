import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { getProjects } from './service.js'

const PORT = process.env.PORT || 3001
const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist')

const app = express()

app.get('/api/projects', async (_req, res) => {
  res.json(await getProjects())
})

// Optional: serve the built site from the same process (npm run build, then npm start).
app.use(express.static(dist))

app.listen(PORT, '127.0.0.1', () => console.log(`API on http://127.0.0.1:${PORT}`))
