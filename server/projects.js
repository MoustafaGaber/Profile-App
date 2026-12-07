// Which repos appear on the site, with a clean title and a one-line summary.
// GitHub supplies the live facts (language, stars, link, last push).
// Most of his repos have no description, so the summaries are written from the code.
export const FEATURED = [
  { repo: 'qureo-student-report-web', title: 'QUREO Student Report', summary: 'A React and Express web app for checking student progress in QUREO classes, with Google sign-in through Firebase.' },
  { repo: 'mern-note-app', title: 'MERN Note App', summary: 'A notes app on the MERN stack: Express and Mongoose backend, JWT authentication, React frontend.' },
  { repo: 'mern-blog', title: 'MERN Blog', summary: 'A full stack blog built with Node.js, Express, MongoDB and React.' },
  { repo: 'Full-Stack-MERN-Product-CRUD-operation-', title: 'MERN Product CRUD', summary: 'Product CRUD app: React and Tailwind CSS frontend, Node.js, Express and MongoDB backend.' },
  { repo: 'mren-user-system', title: 'User System', summary: 'A user system with a JavaScript backend and a React frontend.' },
  { repo: 'CRUD-React-Django', title: 'React and Django CRUD', summary: 'A CRUD app with a React frontend and a Django backend.' },
  { repo: 'react-task-manager', title: 'React Task Manager', summary: 'A task manager built with React and Vite, using Axios for API calls.' },
  { repo: 'crud-php-using-modal', title: 'PHP CRUD with Modal', summary: 'A PHP CRUD app where records are added and edited in a modal.' },
]

// Used only if GitHub cannot be reached and no snapshot is available.
export const STATIC_FALLBACK = FEATURED.map((f) => ({
  repo: f.repo,
  title: f.title,
  summary: f.summary,
  language: f.repo.includes('php') ? 'PHP' : 'JavaScript',
  stars: f.repo === 'crud-php-using-modal' ? 1 : 0,
  url: `https://github.com/MoustafaGaber/${f.repo}`,
}))

export function buildProjects(repos) {
  const byName = new Map(repos.map((r) => [r.name, r]))
  const out = []
  for (const f of FEATURED) {
    const r = byName.get(f.repo)
    if (!r) continue
    out.push({
      repo: f.repo,
      title: f.title,
      summary: f.summary,
      language: r.language || 'Code',
      stars: r.stargazers_count || 0,
      url: r.html_url,
    })
  }
  return out
}

export async function fetchGithubProjects(user = 'MoustafaGaber') {
  const res = await fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`, {
    headers: {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'moustafa-portfolio',
      // Optional. Unauthenticated GitHub calls allow 60 per hour per IP, which shared hosts can hit.
      ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
    },
    signal: AbortSignal.timeout(8000),
  })
  if (!res.ok) throw new Error(`GitHub responded ${res.status}`)
  const projects = buildProjects(await res.json())
  if (!projects.length) throw new Error('No featured repos found')
  return projects
}
