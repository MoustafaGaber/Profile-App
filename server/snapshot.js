// Writes src/data/projects.snapshot.json from live GitHub data.
import { writeFile, mkdir } from 'node:fs/promises'
import { fetchGithubProjects } from './projects.js'

const projects = await fetchGithubProjects()
await mkdir(new URL('../src/data/', import.meta.url), { recursive: true })
await writeFile(new URL('../src/data/projects.snapshot.json', import.meta.url), JSON.stringify(projects, null, 2) + '\n')
console.log(`Wrote ${projects.length} projects`)
