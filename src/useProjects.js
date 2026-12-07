import { useEffect, useState } from 'react'
import snapshot from './data/projects.snapshot.json'

// Starts with the bundled snapshot so the page is never empty,
// then swaps in live data if the API answers.
export default function useProjects() {
  const [state, setState] = useState({ projects: snapshot, source: 'snapshot' })
  useEffect(() => {
    const ctrl = new AbortController()
    const timer = setTimeout(() => ctrl.abort(), 6000)
    fetch('/api/projects', { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
      .then((d) => {
        if (Array.isArray(d.projects) && d.projects.length) setState({ projects: d.projects, source: d.source })
      })
      .catch(() => {})
      .finally(() => clearTimeout(timer))
    return () => { ctrl.abort(); clearTimeout(timer) }
  }, [])
  return state
}
