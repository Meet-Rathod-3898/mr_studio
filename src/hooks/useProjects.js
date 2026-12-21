import { useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import {
  DEFAULT_PROJECTS,
  getProjectCategories,
  mergeProjects,
  readLocalDraft,
  sanitizeHttpUrl,
  slugifyProjectId,
} from '../data/projects'

function parseBase64Json(value) {
  try {
    const padded = value.replace(/-/g, '+').replace(/_/g, '/')
    const decoded = atob(padded)
    const parsed = JSON.parse(decoded)
    return Array.isArray(parsed) ? parsed : [parsed]
  } catch {
    return null
  }
}

export function parseDemosQuery(rawQuery) {
  if (!rawQuery || typeof rawQuery !== 'string') return []
  const trimmed = rawQuery.trim()
  if (!trimmed) return []

  if (!trimmed.includes('|')) {
    const jsonEntries = parseBase64Json(trimmed)
    if (jsonEntries) {
      return jsonEntries
        .filter((entry) => entry && typeof entry === 'object')
        .map((entry) => ({
          ...entry,
          badge: entry.badge || entry.yearOrBadge || 'LIVE DEMO',
          source: 'query',
        }))
    }
  }

  return trimmed
    .split(',')
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .map((chunk) => {
      const parts = chunk.split('|').map((part) => part.trim())
      if (parts.length < 3) return null
      const [title, category, ...urlParts] = parts
      const liveUrl = sanitizeHttpUrl(urlParts.join('|'))
      if (!title || !liveUrl) return null
      return {
        id: slugifyProjectId(`${category}-${title}`),
        title,
        category: category || 'Showcase',
        badge: 'LIVE DEMO',
        packageTag: 'Live Preview',
        summary: `Client preview for ${title} (${category || 'Showcase'}) shared by MR Studio.`,
        metric: 'External Live URL',
        liveUrl,
        source: 'query',
      }
    })
    .filter(Boolean)
}

export function useProjects() {
  const location = useLocation()
  const [remoteProjects, setRemoteProjects] = useState([])
  const [remoteLoaded, setRemoteLoaded] = useState(false)
  const [draftState, setDraftState] = useState(() => readLocalDraft())

  useEffect(() => {
    let active = true
    fetch('./projects.json', { cache: 'no-store' })
      .then((res) => {
        if (!res.ok) throw new Error('No external projects.json')
        return res.json()
      })
      .then((data) => {
        if (!active || !Array.isArray(data)) return
        setRemoteProjects(data.map((item) => ({ ...item, source: 'json' })))
      })
      .catch(() => {
        // Local DEFAULT_PROJECTS remains reliable fallback
      })
      .finally(() => {
        if (active) setRemoteLoaded(true)
      })

    const onDraftChange = () => setDraftState(readLocalDraft())
    window.addEventListener('storage', onDraftChange)
    window.addEventListener('mr-studio-draft-updated', onDraftChange)

    return () => {
      active = false
      window.removeEventListener('storage', onDraftChange)
      window.removeEventListener('mr-studio-draft-updated', onDraftChange)
    }
  }, [])

  const queryProjects = useMemo(() => {
    const hashParams = new URLSearchParams(location.search || '')
    const winParams = new URLSearchParams(
      typeof window !== 'undefined' ? window.location.search : ''
    )
    const rawDemos = hashParams.get('demos') || winParams.get('demos') || ''
    return parseDemosQuery(rawDemos)
  }, [location.search])

  const publishedProjects = useMemo(
    () => mergeProjects(DEFAULT_PROJECTS, remoteProjects),
    [remoteProjects]
  )

  const projects = useMemo(() => {
    const baseList =
      draftState.enabled && draftState.projects
        ? mergeProjects(
            [],
            draftState.projects.map((item) => {
              const fallback = publishedProjects.find((p) => p.id === item.id)
              return {
                ...fallback,
                ...item,
                thumbnail: item.thumbnail || fallback?.thumbnail || '',
                source: 'draft',
              }
            })
          )
        : publishedProjects

    return mergeProjects(baseList, queryProjects)
  }, [draftState, publishedProjects, queryProjects])

  const categories = useMemo(
    () => getProjectCategories(projects),
    [projects]
  )

  return {
    projects,
    publishedProjects,
    categories,
    remoteLoaded,
    hasQueryDemos: queryProjects.length > 0,
    isLocalDraftActive: Boolean(draftState.enabled && draftState.projects),
  }
}
