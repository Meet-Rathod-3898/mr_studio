import brightpathImg from '../assets/work/brightpath.jpg'
import auracareImg from '../assets/work/auracare.jpg'
import meetfootwearImg from '../assets/work/meetfootwear.jpg'

export const DRAFT_ENABLED_KEY = 'mr_studio_local_draft_enabled_v1'
export const DRAFT_PROJECTS_KEY = 'mr_studio_local_draft_projects_v1'

/**
 * Single Data-Driven Portfolio Registry for MR Studio.
 *
 * Add any new showcase (for example, a Salon) via /admin, public/projects.json,
 * or appending one object here:
 * {
 *   id: 'glow-salon',
 *   title: 'Glow Luxe Salon',
 *   category: 'Salon',
 *   badge: '2026', // defaults to '2026' (or tier tag like 'BUSINESS PRO')
 *   packageTag: 'Business Pro · ₹15,000',
 *   summary: 'Modern salon website with service menu & instant WhatsApp booking.',
 *   metric: '1-Tap Slot Booking',
 *   liveUrl: 'https://your-demo-url.netlify.app',
 *   thumbnail: '', // optional image URL or ES import
 * }
 */
export const DEFAULT_PROJECTS = [
  {
    id: 'brightpath-academy',
    title: 'BrightPath Academy',
    category: 'Education',
    badge: 'BUSINESS PRO',
    packageTag: 'Business Pro · ₹15,000',
    summary:
      'Coaching institute website with structured courses, batch schedules, and a WhatsApp admissions inquiry flow.',
    metric: 'WhatsApp Admissions Flow',
    thumbnail: brightpathImg,
    liveUrl: '',
    highlights: [
      'Course & batch breakdown structured for fast parent scanning',
      'Direct WhatsApp counseling CTA pre-filled with selected exam track',
      'Sub-second static edge load with mobile-first inquiry drawer',
      'Trust metrics strip highlighting mock tests & mentorship',
    ],
    mobileMock: {
      brand: 'BrightPath',
      accent: '#F2A64A',
      surface: '#F7F5EF',
      ink: '#14243A',
      headline: 'Admissions Open',
      sub: 'JEE, NEET & Foundation batches with 1-on-1 faculty mentorship.',
      cta: 'Enquire on WhatsApp',
      cards: [
        { label: 'JEE / NEET Track', meta: 'Daily mock tests' },
        { label: 'Foundation Batch', meta: 'Small group mentoring' },
      ],
    },
    whatsappMessage:
      'Hi MR Studio! I saw "BrightPath Academy" in your portfolio and want a coaching website built in this style.',
  },
  {
    id: 'auracare-dental',
    title: 'AuraCare Dental Clinic',
    category: 'Healthcare',
    badge: 'BUSINESS PRO',
    packageTag: 'Business Pro · ₹15,000',
    summary:
      'Calm dental clinic showcase highlighting treatments, doctor credibility, and instant WhatsApp appointment booking.',
    metric: 'Instant Slot Booking',
    thumbnail: auracareImg,
    liveUrl: '',
    highlights: [
      'Specialized treatment cards for implants, aligners & cosmetic care',
      'Instant appointment bar sending date & treatment via WhatsApp',
      'Calm visual hierarchy with high-contrast readability on mobile',
      'Clinic location, ratings, and direct click-to-call button',
    ],
    mobileMock: {
      brand: 'AuraCare Dental',
      accent: '#14243A',
      surface: '#FAF8F4',
      ink: '#14243A',
      headline: 'Modern Dental Care',
      sub: 'Gentle treatments, digital X-rays & calm private suites.',
      cta: 'Book Appointment',
      cards: [
        { label: 'Cosmetic Dentistry', meta: 'Veneers & whitening' },
        { label: 'Clear Aligners', meta: 'Discreet orthodontics' },
      ],
    },
    whatsappMessage:
      'Hi MR Studio! I saw "AuraCare Dental Clinic" in your portfolio and want a clinic website built in this style.',
  },
  {
    id: 'meet-footwear',
    title: 'Meet Footwear Storefront',
    category: 'Commerce',
    badge: '2026',
    packageTag: 'Business Pro · ₹15,000',
    summary:
      'Contemporary Indian product catalog storefront pairing editorial photography with one-tap WhatsApp ordering.',
    metric: '1-Tap WhatsApp Orders',
    thumbnail: meetfootwearImg,
    liveUrl: '',
    highlights: [
      'Crisp product catalog with colorways & category filtering',
      'One-tap “Order on WhatsApp” buttons pre-filled per shoe model',
      'High-impact dark navy & cream hero highlighting flagship pairs',
      'Store locator & instant chat bar for sizing inquiries',
    ],
    mobileMock: {
      brand: 'MEET FOOTWEAR',
      accent: '#F2A64A',
      surface: '#14243A',
      ink: '#F7F5EF',
      headline: 'Handcrafted Steps',
      sub: 'Leather loafers & everyday sneakers delivered across India.',
      cta: 'Order on WhatsApp',
      cards: [
        { label: 'Heritage Penny Loafer', meta: 'Tap to check sizes' },
        { label: 'Aero-Knit Trainer', meta: 'Breathable everyday fit' },
      ],
    },
    whatsappMessage:
      'Hi MR Studio! I saw "Meet Footwear Storefront" in your portfolio and want a storefront built in this style.',
  },
]

export function slugifyProjectId(value = '') {
  return (
    value
      .toString()
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || `demo-${Date.now()}`
  )
}

export function sanitizeHttpUrl(url) {
  if (!url || typeof url !== 'string') return ''
  const trimmed = url.trim()
  if (!trimmed) return ''
  try {
    const parsed = new URL(trimmed)
    return parsed.protocol === 'https:' || parsed.protocol === 'http:'
      ? parsed.toString()
      : ''
  } catch {
    return ''
  }
}

export function normalizeProject(raw) {
  if (!raw || typeof raw !== 'object') return null
  const title = String(raw.title || raw.name || '').trim()
  if (!title) return null

  const id = String(raw.id || slugifyProjectId(title)).trim()
  const category = String(raw.category || 'Showcase').trim()
  const badge = String(raw.badge || raw.yearOrBadge || raw.year || '2026').trim()
  const packageTag = String(
    raw.packageTag || raw.planUsed || 'Business Pro · ₹15,000'
  ).trim()
  const summary = String(
    raw.summary ||
      raw.tagline ||
      raw.description ||
      `Interactive ${category.toLowerCase()} website preview crafted by MR Studio.`
  ).trim()
  const metric = String(raw.metric || 'Mobile-First Live Demo').trim()
  const thumbnail =
    typeof raw.thumbnail === 'string' && raw.thumbnail.trim()
      ? raw.thumbnail.trim()
      : typeof raw.image === 'string' && raw.image.trim()
        ? raw.image.trim()
        : ''
  const liveUrl = sanitizeHttpUrl(raw.liveUrl || raw.url || '')

  const highlights =
    Array.isArray(raw.highlights) && raw.highlights.length > 0
      ? raw.highlights
      : [
          'Responsive mobile-first layout tuned for Indian smartphone users',
          'Smooth 60fps transitions and clear call-to-action hierarchy',
          'Direct WhatsApp inquiry wiring for faster lead conversion',
        ]

  const mobileMock = raw.mobileMock || {
    brand: title,
    accent: '#F2A64A',
    surface: '#14243A',
    ink: '#F7F5EF',
    headline: title,
    sub: summary,
    cta: 'Build This Style',
    cards: [
      { label: metric, meta: category },
      { label: packageTag, meta: 'Ready to customize' },
    ],
  }

  return {
    id,
    title,
    category,
    badge,
    yearOrBadge: badge,
    packageTag,
    summary,
    metric,
    thumbnail,
    liveUrl,
    highlights,
    mobileMock,
    whatsappMessage:
      raw.whatsappMessage ||
      `Hi MR Studio! I saw "${title}" in your portfolio and want to build something in this style.`,
    source: raw.source || 'registry',
  }
}

/**
 * Serialize projects cleanly for export to public/projects.json.
 * Built-in Vite bundled data/asset paths are preserved only if external/public URLs,
 * preventing temporary hashed build paths from breaking future deploys.
 */
export function serializeProjectsForExport(projects = []) {
  return projects.map((project) => {
    const thumb = project.thumbnail || ''
    const isPortableThumb =
      thumb.startsWith('http://') ||
      thumb.startsWith('https://') ||
      (thumb.startsWith('/') && !thumb.startsWith('/assets/')) ||
      (thumb.startsWith('./') && !thumb.startsWith('./assets/'))
    return {
      id: project.id,
      title: project.title,
      category: project.category,
      badge: project.badge || project.yearOrBadge || '2026',
      packageTag: project.packageTag || 'Business Pro · ₹15,000',
      summary: project.summary || '',
      metric: project.metric || 'Mobile-First Live Demo',
      liveUrl: project.liveUrl || '',
      thumbnail: isPortableThumb ? thumb : '',
    }
  })
}

export function mergeProjects(baseList = [], extraList = []) {
  const byId = new Map()
  for (const item of baseList) {
    const norm = normalizeProject(item)
    if (norm) byId.set(norm.id, norm)
  }
  for (const item of extraList) {
    const norm = normalizeProject(item)
    if (!norm) continue
    const prev = byId.get(norm.id)
    byId.set(
      norm.id,
      prev ? { ...prev, ...norm, thumbnail: norm.thumbnail || prev.thumbnail } : norm
    )
  }
  return Array.from(byId.values())
}

export function getProjectCategories(projects) {
  const unique = []
  for (const project of projects) {
    if (project.category && !unique.includes(project.category)) {
      unique.push(project.category)
    }
  }
  return ['All', ...unique]
}

export function readLocalDraft() {
  if (typeof window === 'undefined') {
    return { enabled: false, projects: null }
  }
  try {
    const enabled = window.localStorage.getItem(DRAFT_ENABLED_KEY) === 'true'
    const raw = window.localStorage.getItem(DRAFT_PROJECTS_KEY)
    const parsed = raw ? JSON.parse(raw) : null
    return {
      enabled,
      projects: Array.isArray(parsed) ? parsed : null,
    }
  } catch {
    return { enabled: false, projects: null }
  }
}
