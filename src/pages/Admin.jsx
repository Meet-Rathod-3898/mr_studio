import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  Check,
  Code2,
  Copy,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  Lock,
  MonitorSmartphone,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
  Unlock,
} from 'lucide-react'
import BrandLogo from '../components/BrandLogo'
import ProjectThumbnail from '../components/ProjectThumbnail'
import WorkModal from '../components/WorkModal'
import { SITE } from '../config/site'
import {
  DEFAULT_PROJECTS,
  DRAFT_ENABLED_KEY,
  DRAFT_PROJECTS_KEY,
  mergeProjects,
  normalizeProject,
  readLocalDraft,
  serializeProjectsForExport,
  slugifyProjectId,
} from '../data/projects'

const ADMIN_SESSION_KEY = 'mr_studio_admin_unlocked_v1'

const CATEGORY_PRESETS = [
  'Education',
  'Healthcare',
  'Commerce',
  'Salon',
  'Cafe',
  'Creator',
]

const BADGE_PRESETS = ['2026', 'BUSINESS PRO', 'STARTER', 'LIVE DEMO']

const PACKAGE_PRESETS = [
  'Starter · ₹3,500',
  'Business Pro · ₹15,000',
  'Custom Full-Stack · ₹25,000+',
]

function emptyForm() {
  return {
    id: '',
    title: '',
    category: 'Salon',
    badge: '2026',
    packageTag: 'Business Pro · ₹15,000',
    summary: '',
    metric: 'WhatsApp Lead Flow',
    liveUrl: '',
    thumbnail: '',
  }
}

export default function Admin() {
  const [unlocked, setUnlocked] = useState(() => {
    if (typeof window === 'undefined') return false
    try {
      return window.sessionStorage.getItem(ADMIN_SESSION_KEY) === '1'
    } catch {
      return false
    }
  })
  const [passphrase, setPassphrase] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [authError, setAuthError] = useState('')

  const [projects, setProjects] = useState(() => {
    const draft = readLocalDraft()
    if (draft.projects && draft.projects.length > 0) {
      return mergeProjects(
        [],
        draft.projects.map((item) => {
          const fallback = DEFAULT_PROJECTS.find((p) => p.id === item.id)
          return {
            ...fallback,
            ...item,
            thumbnail: item.thumbnail || fallback?.thumbnail || '',
          }
        })
      )
    }
    return mergeProjects(DEFAULT_PROJECTS, [])
  })

  const [localDraftEnabled, setLocalDraftEnabled] = useState(
    () => readLocalDraft().enabled
  )
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [formError, setFormError] = useState('')
  const [notice, setNotice] = useState('')
  const [copiedJson, setCopiedJson] = useState(false)
  const [showJson, setShowJson] = useState(false)
  const [previewProject, setPreviewProject] = useState(null)

  const notify = (msg) => {
    setNotice(msg)
    window.setTimeout(() => setNotice(''), 2600)
  }

  // Load latest published /projects.json once if no local draft exists
  useEffect(() => {
    const draft = readLocalDraft()
    if (draft.projects && draft.projects.length > 0) return
    let active = true
    fetch('./projects.json', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (!active || !Array.isArray(data) || data.length === 0) return
        setProjects(mergeProjects(DEFAULT_PROJECTS, data))
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  // Persist optional local draft when enabled
  const syncDraftStorage = (nextList, nextEnabled = localDraftEnabled) => {
    try {
      window.localStorage.setItem(DRAFT_ENABLED_KEY, nextEnabled ? 'true' : 'false')
      if (nextEnabled) {
        const exportable = serializeProjectsForExport(nextList)
        window.localStorage.setItem(DRAFT_PROJECTS_KEY, JSON.stringify(exportable))
      } else {
        window.localStorage.removeItem(DRAFT_PROJECTS_KEY)
      }
      window.dispatchEvent(new Event('mr-studio-draft-updated'))
    } catch {
      // ignore storage quota errors
    }
  }

  const updateProjects = (updater) => {
    setProjects((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater
      if (localDraftEnabled) {
        syncDraftStorage(next, true)
      }
      return next
    })
  }

  const handleToggleDraft = () => {
    const next = !localDraftEnabled
    setLocalDraftEnabled(next)
    syncDraftStorage(projects, next)
    notify(
      next
        ? 'Local Draft Only enabled — /work previews your browser edits.'
        : 'Local Draft disabled — /work shows published projects.json.'
    )
  }

  const handleUnlock = (event) => {
    event.preventDefault()
    if (passphrase.trim() === SITE.adminPassphrase) {
      setUnlocked(true)
      setAuthError('')
      setPassphrase('')
      try {
        window.sessionStorage.setItem(ADMIN_SESSION_KEY, '1')
      } catch {
        // ignore storage errors
      }
    } else {
      setAuthError('Incorrect passphrase. Please try again.')
    }
  }

  const handleLock = () => {
    setUnlocked(false)
    try {
      window.sessionStorage.removeItem(ADMIN_SESSION_KEY)
    } catch {
      // ignore
    }
  }

  const liveCardDraft = useMemo(() => {
    return (
      normalizeProject({
        ...form,
        id: form.id || slugifyProjectId(form.title || 'preview-site'),
        title: form.title || 'Your New Showcase Site',
        badge: form.badge || '2026',
        summary:
          form.summary ||
          'Paste a live URL and add a crisp one-line summary to preview how this card looks on /work.',
      }) || DEFAULT_PROJECTS[0]
    )
  }, [form])

  const exportJson = useMemo(
    () => JSON.stringify(serializeProjectsForExport(projects), null, 2),
    [projects]
  )

  const handleSaveProject = (event) => {
    event.preventDefault()
    setFormError('')

    const title = form.title.trim()
    if (!title) {
      setFormError('Please enter a project title.')
      return
    }

    const nextId = form.id.trim()
      ? slugifyProjectId(form.id)
      : slugifyProjectId(title)

    const existing = editingId ? projects.find((p) => p.id === editingId) : null
    const normalized = normalizeProject({
      ...existing,
      ...form,
      id: nextId,
      title,
      badge: form.badge.trim() || '2026',
      thumbnail: form.thumbnail.trim() || existing?.thumbnail || '',
      source: 'json',
    })

    if (!normalized) {
      setFormError('Could not normalize project details.')
      return
    }

    if (editingId) {
      updateProjects((prev) =>
        prev.map((item) => (item.id === editingId ? normalized : item))
      )
      notify(`Updated "${normalized.title}".`)
    } else {
      if (projects.some((item) => item.id === normalized.id)) {
        normalized.id = `${normalized.id}-${Date.now().toString().slice(-4)}`
      }
      updateProjects((prev) => [normalized, ...prev])
      notify(`Added "${normalized.title}" to showcase list.`)
    }

    setForm(emptyForm())
    setEditingId(null)
  }

  const handleEdit = (project) => {
    setEditingId(project.id)
    setForm({
      id: project.id,
      title: project.title,
      category: project.category,
      badge: project.badge || project.yearOrBadge || '2026',
      packageTag: project.packageTag || 'Business Pro · ₹15,000',
      summary: project.summary || '',
      metric: project.metric || '',
      liveUrl: project.liveUrl || '',
      thumbnail:
        project.thumbnail?.startsWith('http') ||
        (project.thumbnail?.startsWith('/') && !project.thumbnail.startsWith('/assets/'))
          ? project.thumbnail
          : '',
    })
    setFormError('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDuplicate = (project) => {
    const copyId = `${slugifyProjectId(project.id)}-copy-${Date.now()
      .toString()
      .slice(-3)}`
    const copy = normalizeProject({
      ...project,
      id: copyId,
      title: `${project.title} (Copy)`,
    })
    if (!copy) return
    updateProjects((prev) => {
      const idx = prev.findIndex((item) => item.id === project.id)
      if (idx === -1) return [copy, ...prev]
      const next = [...prev]
      next.splice(idx + 1, 0, copy)
      return next
    })
    notify(`Duplicated "${project.title}".`)
  }

  const handleDelete = (project) => {
    updateProjects((prev) => prev.filter((item) => item.id !== project.id))
    if (editingId === project.id) {
      setEditingId(null)
      setForm(emptyForm())
    }
    notify(`Removed "${project.title}".`)
  }

  const handleMove = (index, direction) => {
    const target = index + direction
    if (target < 0 || target >= projects.length) return
    updateProjects((prev) => {
      const next = [...prev]
      const [moved] = next.splice(index, 1)
      next.splice(target, 0, moved)
      return next
    })
  }

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(exportJson)
    } catch {
      const area = document.createElement('textarea')
      area.value = exportJson
      document.body.appendChild(area)
      area.select()
      document.execCommand('copy')
      document.body.removeChild(area)
    }
    setCopiedJson(true)
    notify('Copied projects.json to clipboard.')
    window.setTimeout(() => setCopiedJson(false), 1900)
  }

  const handleDownloadJson = () => {
    const blob = new Blob([exportJson], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'projects.json'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
    notify('Downloaded projects.json — replace public/projects.json on Netlify.')
  }

  const handleResetPublished = async () => {
    setLocalDraftEnabled(false)
    try {
      window.localStorage.removeItem(DRAFT_ENABLED_KEY)
      window.localStorage.removeItem(DRAFT_PROJECTS_KEY)
      window.dispatchEvent(new Event('mr-studio-draft-updated'))
    } catch {
      // ignore
    }
    try {
      const res = await fetch('./projects.json', { cache: 'no-store' })
      const data = res.ok ? await res.json() : []
      setProjects(mergeProjects(DEFAULT_PROJECTS, Array.isArray(data) ? data : []))
    } catch {
      setProjects(mergeProjects(DEFAULT_PROJECTS, []))
    }
    setEditingId(null)
    setForm(emptyForm())
    notify('Reset to published projects.json + defaults.')
  }

  // Passphrase Gate View
  if (!unlocked) {
    return (
      <div className="surface-sheen flex min-h-[calc(100vh-140px)] items-center justify-center px-4 py-16 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md rounded-3xl border border-white/10 card-depth p-7 sm:p-9"
        >
          <div className="flex items-center gap-3">
            <BrandLogo
              imgClassName="h-10 w-auto rounded-lg object-contain"
              fallbackClassName="h-10 w-12"
            />
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F2A64A]">
                Dashboard #2
              </p>
              <h1 className="text-xl font-extrabold text-[#F7F5EF]">
                Admin / Add-Sites Panel
              </h1>
            </div>
          </div>

          <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#F2A64A]/30 bg-[#F2A64A]/8 p-3.5 text-xs leading-relaxed text-[#F7F5EF]/90">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#F2A64A]" />
            <span>
              <strong>Static-host notice:</strong> Because this site runs as a
              static frontend bundle, client-side passphrase gates cannot
              enforce server-grade authentication. Use this panel solely to
              compose and export public portfolio data.
            </span>
          </div>

          <form onSubmit={handleUnlock} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-passphrase"
                className="mb-1.5 block text-xs font-semibold text-[#F7F5EF]"
              >
                Passphrase
              </label>
              <div className="relative">
                <input
                  id="admin-passphrase"
                  type={showPass ? 'text' : 'password'}
                  value={passphrase}
                  onChange={(e) => {
                    setPassphrase(e.target.value)
                    setAuthError('')
                  }}
                  placeholder="Enter dashboard passphrase"
                  className="w-full rounded-xl border border-white/12 bg-[#14243A] py-3 pr-11 pl-4 text-sm text-[#F7F5EF] placeholder-[#B8C4D4]/50 outline-none transition focus:border-[#F2A64A]"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  aria-label={showPass ? 'Hide passphrase' : 'Show passphrase'}
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-[#B8C4D4] hover:text-[#F7F5EF]"
                >
                  {showPass ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {authError && (
                <p className="mt-2 text-xs font-semibold text-red-300">
                  {authError}
                </p>
              )}
              <p className="mt-2 text-[11px] text-[#B8C4D4]">
                Default passphrase: <code className="text-[#F2A64A]">mrstudio2026</code>{' '}
                (override via <code className="text-[#F7F5EF]">VITE_ADMIN_PASSPHRASE</code>).
              </p>
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F2A64A] px-5 py-3 text-sm font-bold text-[#14243A] transition hover:bg-[#FFB75E]"
            >
              <Unlock className="h-4 w-4" />
              Unlock Dashboard
            </button>
          </form>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="surface-sheen px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Top Bar */}
        <div className="flex flex-col gap-4 rounded-3xl border border-white/10 card-depth p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F2A64A]">
              Dashboard #2 · Zero-Code Manager
            </p>
            <h1 className="mt-1 text-2xl font-extrabold text-[#F7F5EF] sm:text-3xl">
              Add &amp; Manage Portfolio Sites
            </h1>
            <p className="mt-1 text-xs text-[#B8C4D4] sm:text-sm">
              {projects.length} project{projects.length === 1 ? '' : 's'} ready ·
              Paste a live URL to add a card, test the modal, then export{' '}
              <code className="text-[#F7F5EF]">projects.json</code>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleToggleDraft}
              role="switch"
              aria-checked={localDraftEnabled}
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-bold transition ${
                localDraftEnabled
                  ? 'border-[#F2A64A] bg-[#F2A64A]/15 text-[#FFB75E]'
                  : 'border-white/12 bg-[#14243A] text-[#B8C4D4] hover:text-[#F7F5EF]'
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  localDraftEnabled ? 'bg-[#F2A64A]' : 'bg-white/25'
                }`}
              />
              Local Draft Only: {localDraftEnabled ? 'ON' : 'OFF'}
            </button>

            <Link
              to="/work"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#14243A] px-3.5 py-2 text-xs font-semibold text-[#F7F5EF] transition hover:border-[#F2A64A] hover:text-[#F2A64A]"
            >
              View /work
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={handleLock}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#14243A] px-3.5 py-2 text-xs font-semibold text-[#B8C4D4] transition hover:text-[#F7F5EF]"
            >
              <Lock className="h-3.5 w-3.5" />
              Lock
            </button>
          </div>
        </div>

        {/* Security Note & Toast */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="inline-flex items-center gap-2 text-xs text-[#B8C4D4]">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-[#F2A64A]" />
            Static frontend gate only — always publish final updates by
            replacing <code className="text-[#F7F5EF]">public/projects.json</code>{' '}
            on Netlify.
          </p>
          <AnimatePresence>
            {notice && (
              <motion.p
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#25D366]/40 bg-[#25D366]/12 px-3.5 py-1 text-xs font-semibold text-[#7CF0A4]"
              >
                <Check className="h-3.5 w-3.5" />
                {notice}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Main 2-Column Workspace */}
        <div className="grid gap-7 lg:grid-cols-12">
          {/* Left: Form + Live Card Preview */}
          <div className="space-y-6 lg:col-span-5">
            <form
              onSubmit={handleSaveProject}
              className="rounded-3xl border border-white/10 card-depth p-5 sm:p-6"
            >
              <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-4">
                <h2 className="text-lg font-extrabold text-[#F7F5EF]">
                  {editingId ? 'Edit Project' : 'Add Site by URL'}
                </h2>
                {editingId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingId(null)
                      setForm(emptyForm())
                    }}
                    className="text-xs font-semibold text-[#B8C4D4] hover:text-[#F7F5EF]"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="admin-live-url"
                    className="mb-1 block text-xs font-semibold text-[#F7F5EF]"
                  >
                    Live Demo URL (paste link)
                  </label>
                  <input
                    id="admin-live-url"
                    type="url"
                    value={form.liveUrl}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, liveUrl: e.target.value }))
                    }
                    placeholder="https://my-client-demo.netlify.app"
                    className="w-full rounded-xl border border-white/12 bg-[#14243A] px-3.5 py-2.5 text-sm text-[#F7F5EF] placeholder-[#B8C4D4]/45 outline-none transition focus:border-[#F2A64A]"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="admin-title"
                      className="mb-1 block text-xs font-semibold text-[#F7F5EF]"
                    >
                      Project Title *
                    </label>
                    <input
                      id="admin-title"
                      type="text"
                      required
                      value={form.title}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, title: e.target.value }))
                      }
                      placeholder="Glow Luxe Salon"
                      className="w-full rounded-xl border border-white/12 bg-[#14243A] px-3.5 py-2.5 text-sm text-[#F7F5EF] placeholder-[#B8C4D4]/45 outline-none transition focus:border-[#F2A64A]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="admin-id"
                      className="mb-1 block text-xs font-semibold text-[#F7F5EF]"
                    >
                      ID (auto if blank)
                    </label>
                    <input
                      id="admin-id"
                      type="text"
                      value={form.id}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, id: e.target.value }))
                      }
                      placeholder="glow-luxe-salon"
                      className="w-full rounded-xl border border-white/12 bg-[#14243A] px-3.5 py-2.5 text-sm text-[#F7F5EF] placeholder-[#B8C4D4]/45 outline-none transition focus:border-[#F2A64A]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="admin-category"
                    className="mb-1 block text-xs font-semibold text-[#F7F5EF]"
                  >
                    Category (auto-creates tab on /work)
                  </label>
                  <input
                    id="admin-category"
                    type="text"
                    value={form.category}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, category: e.target.value }))
                    }
                    placeholder="Salon"
                    className="w-full rounded-xl border border-white/12 bg-[#14243A] px-3.5 py-2.5 text-sm text-[#F7F5EF] placeholder-[#B8C4D4]/45 outline-none transition focus:border-[#F2A64A]"
                  />
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {CATEGORY_PRESETS.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({ ...prev, category: cat }))
                        }
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition ${
                          form.category === cat
                            ? 'bg-[#F2A64A] text-[#14243A]'
                            : 'bg-[#14243A] text-[#B8C4D4] hover:text-[#F7F5EF]'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="admin-badge"
                      className="mb-1 block text-xs font-semibold text-[#F7F5EF]"
                    >
                      Badge (default 2026)
                    </label>
                    <input
                      id="admin-badge"
                      type="text"
                      value={form.badge}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, badge: e.target.value }))
                      }
                      placeholder="2026"
                      className="w-full rounded-xl border border-white/12 bg-[#14243A] px-3.5 py-2.5 text-sm text-[#F7F5EF] placeholder-[#B8C4D4]/45 outline-none transition focus:border-[#F2A64A]"
                    />
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {BADGE_PRESETS.map((badge) => (
                        <button
                          key={badge}
                          type="button"
                          onClick={() =>
                            setForm((prev) => ({ ...prev, badge }))
                          }
                          className="rounded-md bg-[#14243A] px-2 py-0.5 text-[10px] font-semibold text-[#B8C4D4] hover:text-[#F2A64A]"
                        >
                          {badge}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="admin-package"
                      className="mb-1 block text-xs font-semibold text-[#F7F5EF]"
                    >
                      Package Tag
                    </label>
                    <select
                      id="admin-package"
                      value={form.packageTag}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          packageTag: e.target.value,
                        }))
                      }
                      className="w-full rounded-xl border border-white/12 bg-[#14243A] px-3 py-2.5 text-sm text-[#F7F5EF] outline-none transition focus:border-[#F2A64A]"
                    >
                      {PACKAGE_PRESETS.map((pkg) => (
                        <option key={pkg} value={pkg}>
                          {pkg}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="admin-metric"
                    className="mb-1 block text-xs font-semibold text-[#F7F5EF]"
                  >
                    Highlight Metric / Tag
                  </label>
                  <input
                    id="admin-metric"
                    type="text"
                    value={form.metric}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, metric: e.target.value }))
                    }
                    placeholder="1-Tap WhatsApp Booking"
                    className="w-full rounded-xl border border-white/12 bg-[#14243A] px-3.5 py-2.5 text-sm text-[#F7F5EF] placeholder-[#B8C4D4]/45 outline-none transition focus:border-[#F2A64A]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="admin-summary"
                    className="mb-1 block text-xs font-semibold text-[#F7F5EF]"
                  >
                    Short Summary
                  </label>
                  <textarea
                    id="admin-summary"
                    rows={2}
                    value={form.summary}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, summary: e.target.value }))
                    }
                    placeholder="Modern website with service menu and instant WhatsApp booking."
                    className="w-full resize-none rounded-xl border border-white/12 bg-[#14243A] px-3.5 py-2.5 text-sm text-[#F7F5EF] placeholder-[#B8C4D4]/45 outline-none transition focus:border-[#F2A64A]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="admin-thumb"
                    className="mb-1 block text-xs font-semibold text-[#F7F5EF]"
                  >
                    Thumbnail URL (optional)
                  </label>
                  <input
                    id="admin-thumb"
                    type="url"
                    value={form.thumbnail}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        thumbnail: e.target.value,
                      }))
                    }
                    placeholder="https://... (leave blank for branded fallback)"
                    className="w-full rounded-xl border border-white/12 bg-[#14243A] px-3.5 py-2.5 text-sm text-[#F7F5EF] placeholder-[#B8C4D4]/45 outline-none transition focus:border-[#F2A64A]"
                  />
                </div>

                {formError && (
                  <p className="text-xs font-semibold text-red-300">
                    {formError}
                  </p>
                )}

                <div className="flex flex-wrap gap-2.5 pt-2">
                  <button
                    type="submit"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#F2A64A] px-5 py-3 text-sm font-bold text-[#14243A] transition hover:bg-[#FFB75E]"
                  >
                    <Plus className="h-4 w-4" />
                    {editingId ? 'Save Changes' : 'Add Project'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewProject(liveCardDraft)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-[#14243A] px-4 py-3 text-xs font-bold text-[#F7F5EF] transition hover:border-[#F2A64A] hover:text-[#F2A64A]"
                  >
                    <MonitorSmartphone className="h-4 w-4" />
                    Test Modal
                  </button>
                </div>
              </div>
            </form>

            {/* Live Card Preview */}
            <div className="rounded-3xl border border-white/10 bg-[#0F1C2E]/85 p-5">
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#B8C4D4]">
                Live Card Preview (as shown on /work)
              </p>
              <div className="group overflow-hidden rounded-2xl border border-white/10 bg-[#1D3352]">
                <ProjectThumbnail project={liveCardDraft} className="aspect-video" />
                <div className="p-4">
                  <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#F2A64A]">
                    {liveCardDraft.category} · {liveCardDraft.badge}
                  </p>
                  <h3 className="mt-1 text-lg font-extrabold text-[#F7F5EF]">
                    {liveCardDraft.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#B8C4D4]">
                    {liveCardDraft.summary}
                  </p>
                  <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3 text-xs">
                    <span className="text-[#B8C4D4]">
                      {liveCardDraft.packageTag}
                    </span>
                    <span className="font-bold text-[#F2A64A]">
                      {liveCardDraft.metric}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Export Controls + Ordered Projects List */}
          <div className="space-y-6 lg:col-span-7">
            {/* Export / Publish Actions */}
            <div className="rounded-3xl border border-[#F2A64A]/35 bg-[#1D3352] p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-extrabold text-[#F7F5EF]">
                    Publish to Netlify (<code>projects.json</code>)
                  </h2>
                  <p className="mt-0.5 text-xs text-[#B8C4D4]">
                    Copy or download the JSON below and drop it into{' '}
                    <code className="text-[#F7F5EF]">public/projects.json</code>.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleCopyJson}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#F2A64A] px-4 py-2 text-xs font-bold text-[#14243A] transition hover:bg-[#FFB75E]"
                  >
                    {copiedJson ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    {copiedJson ? 'Copied JSON' : 'Copy JSON'}
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadJson}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#14243A] px-4 py-2 text-xs font-bold text-[#F7F5EF] transition hover:border-[#F2A64A] hover:text-[#F2A64A]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download projects.json
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowJson((v) => !v)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#14243A]/70 px-3.5 py-2 text-xs font-semibold text-[#B8C4D4] hover:text-[#F7F5EF]"
                  >
                    <Code2 className="h-3.5 w-3.5" />
                    {showJson ? 'Hide' : 'View'} JSON
                  </button>
                  <button
                    type="button"
                    onClick={handleResetPublished}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#14243A]/70 px-3.5 py-2 text-xs font-semibold text-[#B8C4D4] hover:text-[#F7F5EF]"
                    title="Reset back to published projects.json + defaults"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset
                  </button>
                </div>
              </div>

              <AnimatePresence>
                {showJson && (
                  <motion.pre
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-4 max-h-72 overflow-auto rounded-2xl border border-white/10 bg-[#0F1C2E] p-4 text-xs leading-relaxed text-[#F7F5EF]/90"
                  >
                    <code>{exportJson}</code>
                  </motion.pre>
                )}
              </AnimatePresence>
            </div>

            {/* Ordered Projects List */}
            <div className="space-y-3">
              {projects.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-white/15 bg-[#1D3352]/40 p-10 text-center text-sm text-[#B8C4D4]">
                  No projects yet. Paste a live URL on the left to add your first
                  showcase site.
                </div>
              ) : (
                projects.map((project, index) => (
                  <div
                    key={project.id}
                    className={`flex flex-col gap-4 rounded-2xl border bg-[#1D3352]/85 p-4 transition sm:flex-row sm:items-center ${
                      editingId === project.id
                        ? 'border-[#F2A64A]'
                        : 'border-white/10 hover:border-white/20'
                    }`}
                  >
                    <div className="w-full shrink-0 overflow-hidden rounded-xl border border-white/10 sm:w-28">
                      <ProjectThumbnail
                        project={project}
                        className="aspect-video"
                        compact
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#F2A64A]">
                        {project.category} · {project.badge} ·{' '}
                        {project.packageTag}
                      </p>
                      <h3 className="truncate text-base font-extrabold text-[#F7F5EF]">
                        {project.title}
                      </h3>
                      <p className="truncate text-xs text-[#B8C4D4]">
                        {project.liveUrl || `id: ${project.id} (no external URL)`}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 sm:justify-end">
                      <button
                        type="button"
                        onClick={() => handleMove(index, -1)}
                        disabled={index === 0}
                        aria-label={`Move ${project.title} up`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/12 bg-[#14243A] text-[#F7F5EF] disabled:opacity-30 hover:border-[#F2A64A]"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMove(index, 1)}
                        disabled={index === projects.length - 1}
                        aria-label={`Move ${project.title} down`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/12 bg-[#14243A] text-[#F7F5EF] disabled:opacity-30 hover:border-[#F2A64A]"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setPreviewProject(project)}
                        aria-label={`Preview ${project.title}`}
                        className="inline-flex h-8 items-center gap-1 rounded-lg border border-white/12 bg-[#14243A] px-2.5 text-[11px] font-semibold text-[#F7F5EF] hover:border-[#F2A64A] hover:text-[#F2A64A]"
                      >
                        <MonitorSmartphone className="h-3.5 w-3.5" />
                        Preview
                      </button>
                      <button
                        type="button"
                        onClick={() => handleEdit(project)}
                        aria-label={`Edit ${project.title}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/12 bg-[#14243A] text-[#F7F5EF] hover:border-[#F2A64A] hover:text-[#F2A64A]"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDuplicate(project)}
                        aria-label={`Duplicate ${project.title}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/12 bg-[#14243A] text-[#F7F5EF] hover:border-[#F2A64A] hover:text-[#F2A64A]"
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(project)}
                        aria-label={`Delete ${project.title}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/12 bg-[#14243A] text-red-300 hover:border-red-400 hover:bg-red-500/10"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      <WorkModal
        project={previewProject}
        onClose={() => setPreviewProject(null)}
      />
    </div>
  )
}
