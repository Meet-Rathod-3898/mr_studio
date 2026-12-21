import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  ExternalLink,
  MessageCircle,
  MonitorSmartphone,
} from 'lucide-react'
import ProjectThumbnail from '../components/ProjectThumbnail'
import Reveal from '../components/Reveal'
import WorkModal from '../components/WorkModal'
import { buildWhatsAppUrl } from '../config/site'
import { useProjects } from '../hooks/useProjects'

export default function Work() {
  const { projects, categories, hasQueryDemos, isLocalDraftActive } = useProjects()
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)

  const resolvedCategory = categories.includes(activeCategory)
    ? activeCategory
    : 'All'

  const filteredProjects =
    resolvedCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === resolvedCategory)

  return (
    <div className="surface-sheen px-4 py-14 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F2A64A]">
            Portfolio Showcase
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-[#F7F5EF] sm:text-5xl">
            Real websites crafted for growth
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#B8C4D4]">
            Click <span className="font-semibold text-[#F7F5EF]">Preview</span>{' '}
            on any card to toggle{' '}
            <span className="font-semibold text-[#F7F5EF]">Desktop</span> and{' '}
            <span className="font-semibold text-[#F7F5EF]">Mobile</span> views,
            or launch live client demos directly.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {hasQueryDemos && (
              <p className="inline-flex items-center gap-2 rounded-full border border-[#F2A64A]/35 bg-[#F2A64A]/10 px-3.5 py-1 text-xs font-semibold text-[#F2A64A]">
                Showing live client demo links from URL query
              </p>
            )}
            {isLocalDraftActive && (
              <p className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/12 px-3.5 py-1 text-xs font-semibold text-[#FFB75E]">
                Local Draft Only — Previewing unsaved /admin changes
              </p>
            )}
          </div>
        </Reveal>

        {/* Auto-Generated Category Filter Tabs */}
        <Reveal delay={0.08} className="mt-10">
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter portfolio by category"
          >
            {categories.map((category) => {
              const active = category === resolvedCategory
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                    active
                      ? 'text-[#14243A]'
                      : 'border border-white/12 bg-[#1D3352]/70 text-[#F7F5EF] hover:border-[#F2A64A]/50'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="work-category-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#F2A64A]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* Portfolio Grid */}
        <motion.div
          layout
          className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 card-depth transition hover:-translate-y-1 hover:border-[#F2A64A]/45"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Preview ${project.title}`}
                  className="relative overflow-hidden bg-[#0F1C2E] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2A64A]"
                >
                  <ProjectThumbnail project={project} className="aspect-video" />
                  <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-[#14243A]/92 px-3 py-1 text-[11px] font-semibold text-[#F7F5EF] backdrop-blur-sm transition group-hover:bg-[#F2A64A] group-hover:text-[#14243A]">
                    <MonitorSmartphone className="h-3.5 w-3.5" />
                    Preview
                  </span>
                </button>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#F2A64A]">
                      {project.category} · {project.yearOrBadge}
                    </p>
                    {project.source !== 'registry' && (
                      <span className="rounded-full bg-[#14243A] px-2 py-0.5 text-[10px] font-semibold text-[#B8C4D4]">
                        {project.source === 'query'
                          ? 'Link Demo'
                          : project.source === 'draft'
                            ? 'Draft'
                            : 'Live Feed'}
                      </span>
                    )}
                  </div>

                  <h2 className="mt-1.5 text-xl font-extrabold text-[#F7F5EF]">
                    {project.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#B8C4D4]">
                    {project.summary}
                  </p>

                  <p className="mt-3 text-xs font-semibold text-[#F7F5EF]/80">
                    {project.metric}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <span className="text-xs font-medium text-[#B8C4D4]">
                      {project.packageTag}
                    </span>

                    <div className="flex items-center gap-3">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#F2A64A] transition hover:text-[#FFB75E]"
                        >
                          Open Demo
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#F2A64A] transition hover:text-[#FFB75E]"
                        >
                          Open Demo
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom prompt */}
        <Reveal delay={0.12} className="mt-16">
          <div className="flex flex-col items-start justify-between gap-5 rounded-3xl border border-white/10 bg-[#1D3352]/80 p-7 sm:flex-row sm:items-center sm:p-9">
            <div>
              <h2 className="text-2xl font-extrabold text-[#F7F5EF]">
                Want your business featured here next?
              </h2>
              <p className="mt-1.5 text-sm text-[#B8C4D4]">
                Tell us your niche on WhatsApp and we will share a tailored layout plan.
              </p>
            </div>
            <a
              href={buildWhatsAppUrl(
                'Hi MR Studio! I checked your Work page and want to discuss a website for my business.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#F2A64A] px-6 py-3.5 text-sm font-bold text-[#14243A] transition hover:bg-[#FFB75E]"
            >
              <MessageCircle className="h-4 w-4" />
              Start Your Project
            </a>
          </div>
        </Reveal>
      </div>

      <WorkModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  )
}
