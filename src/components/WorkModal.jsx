import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Image as ImageIcon,
  Loader2,
  MessageCircle,
  Monitor,
  Smartphone,
  X,
} from 'lucide-react'
import { buildWhatsAppUrl } from '../config/site'
import ProjectThumbnail from './ProjectThumbnail'

function getHostLabel(url) {
  if (!url) return ''
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

export default function WorkModal({ project, onClose }) {
  const [modalState, setModalState] = useState({
    projectId: null,
    viewMode: 'desktop',
    iframeStatus: 'loading', // 'loading' | 'loaded' | 'error'
    showFallback: false,
  })

  const isSameProject = project && modalState.projectId === project.id
  const viewMode = isSameProject ? modalState.viewMode : 'desktop'
  const iframeStatus = isSameProject ? modalState.iframeStatus : 'loading'
  const showFallback = isSameProject ? modalState.showFallback : false

  const updateModalState = (patch) => {
    if (!project) return
    setModalState((prev) => {
      const base =
        prev.projectId === project.id
          ? prev
          : {
              projectId: project.id,
              viewMode: 'desktop',
              iframeStatus: 'loading',
              showFallback: false,
            }
      return { ...base, ...patch }
    })
  }

  useEffect(() => {
    if (!project) return
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [project, onClose])

  // Graceful timeout notice when an external site blocks framing silently (X-Frame-Options / CSP)
  useEffect(() => {
    if (!project || !project.liveUrl || showFallback || iframeStatus === 'loaded') {
      return
    }
    const timer = window.setTimeout(() => {
      setModalState((prev) =>
        prev.projectId === project.id && prev.iframeStatus === 'loading'
          ? { ...prev, iframeStatus: 'timeout' }
          : prev
      )
    }, 6000)
    return () => window.clearTimeout(timer)
  }, [project, showFallback, iframeStatus])

  const hasLiveUrl = Boolean(project?.liveUrl)
  const buildStyleMessage = project
    ? project.whatsappMessage ||
      `Hi MR Studio! I saw "${project.title}" in your portfolio and want to build something in this style.`
    : ''

  const renderFallbackCard = (compact = false) => (
    <div
      className={`flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#14243A] text-center ${
        compact ? 'px-4 py-8' : 'px-6 py-12'
      }`}
    >
      <div className="mb-4 w-full max-w-sm overflow-hidden rounded-xl border border-white/10">
        <ProjectThumbnail project={project} className="aspect-video" />
      </div>
      <div className="inline-flex items-center gap-1.5 rounded-full border border-[#F2A64A]/35 bg-[#F2A64A]/10 px-3 py-1 text-[11px] font-semibold text-[#F2A64A]">
        <AlertCircle className="h-3.5 w-3.5" />
        Embedded preview unavailable
      </div>
      <p className="mt-3 max-w-md text-xs leading-relaxed text-[#B8C4D4] sm:text-sm">
        Some live websites block embedded frames (<code>X-Frame-Options</code> / CSP) for
        security. Open the demo directly in a new tab to explore the full site.
      </p>
      {hasLiveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#F2A64A] px-5 py-2.5 text-xs font-bold text-[#14243A] transition hover:bg-[#FFB75E] sm:text-sm"
        >
          Open in New Tab
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      )}
    </div>
  )

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="work-modal-title"
        >
          <motion.div
            key="work-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#08101C]/82 backdrop-blur-md"
          />

          <motion.div
            key="work-dialog"
            initial={{ opacity: 0, scale: 0.94, y: 22 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/12 bg-[#14243A] shadow-2xl shadow-black/60"
          >
            {/* Header */}
            <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#14243A]/95 px-5 py-4 backdrop-blur-md sm:px-7">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#F2A64A]">
                  {project.category} · {project.yearOrBadge} · {project.packageTag}
                </p>
                <h2
                  id="work-modal-title"
                  className="truncate text-lg font-extrabold text-[#F7F5EF] sm:text-xl"
                >
                  {project.title}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Desktop / Mobile toggle */}
                <div
                  className="inline-flex rounded-full border border-white/12 bg-[#1D3352] p-1"
                  role="group"
                  aria-label="Preview viewport toggle"
                >
                  <button
                    type="button"
                    onClick={() => updateModalState({ viewMode: 'desktop' })}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                      viewMode === 'desktop'
                        ? 'bg-[#F2A64A] text-[#14243A]'
                        : 'text-[#B8C4D4] hover:text-[#F7F5EF]'
                    }`}
                  >
                    <Monitor className="h-3.5 w-3.5" />
                    Desktop
                  </button>
                  <button
                    type="button"
                    onClick={() => updateModalState({ viewMode: 'mobile' })}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                      viewMode === 'mobile'
                        ? 'bg-[#F2A64A] text-[#14243A]'
                        : 'text-[#B8C4D4] hover:text-[#F7F5EF]'
                    }`}
                  >
                    <Smartphone className="h-3.5 w-3.5" />
                    Mobile
                  </button>
                </div>

                {hasLiveUrl && (
                  <button
                    type="button"
                    onClick={() =>
                      updateModalState({
                        showFallback: !showFallback,
                        iframeStatus: 'loading',
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#1D3352] px-3 py-1.5 text-xs font-semibold text-[#F7F5EF] transition hover:border-[#F2A64A] hover:text-[#F2A64A]"
                    title="Toggle between live iframe and fallback preview"
                  >
                    <ImageIcon className="h-3.5 w-3.5" />
                    {showFallback ? 'Try Live Frame' : 'Fallback'}
                  </button>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-[#1D3352] text-[#F7F5EF] transition hover:border-[#F2A64A] hover:text-[#F2A64A]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Interactive Preview Stage */}
            <div className="bg-[#0F1C2E] px-4 py-6 sm:px-7 sm:py-8">
              <AnimatePresence mode="wait">
                {viewMode === 'desktop' ? (
                  <motion.div
                    key="desktop-stage"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24 }}
                    className="overflow-hidden rounded-2xl border border-white/12 bg-[#14243A] shadow-2xl"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#1D3352]/90 px-4 py-2.5">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-white/25" />
                        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-white/25" />
                        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-white/25" />
                        <span className="ml-2 truncate rounded-md bg-[#14243A]/80 px-3 py-0.5 text-[11px] text-[#B8C4D4]">
                          {hasLiveUrl ? project.liveUrl : `https://${project.id}.in`}
                        </span>
                      </div>

                      {hasLiveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center gap-1 text-[11px] font-bold text-[#F2A64A] hover:text-[#FFB75E]"
                        >
                          Open in New Tab
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>

                    {hasLiveUrl ? (
                      showFallback || iframeStatus === 'error' ? (
                        renderFallbackCard(false)
                      ) : (
                        <div className="relative h-[420px] w-full bg-[#14243A] sm:h-[460px]">
                          {iframeStatus === 'loading' && (
                            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#14243A]/95 px-6 text-center">
                              <Loader2 className="h-6 w-6 animate-spin text-[#F2A64A]" />
                              <p className="mt-3 text-xs font-medium text-[#B8C4D4]">
                                Loading live preview for {getHostLabel(project.liveUrl)}...
                              </p>
                            </div>
                          )}
                          {iframeStatus === 'timeout' && (
                            <div className="absolute right-3 bottom-3 left-3 z-20 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#F2A64A]/40 bg-[#14243A]/95 px-4 py-3 text-xs backdrop-blur-md">
                              <span className="text-[#F7F5EF]">
                                Taking a while? This site may block embedded previews.
                              </span>
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => updateModalState({ showFallback: true })}
                                  className="rounded-lg border border-white/15 px-2.5 py-1 font-semibold text-[#B8C4D4] hover:text-[#F7F5EF]"
                                >
                                  Fallback Card
                                </button>
                                <a
                                  href={project.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 rounded-lg bg-[#F2A64A] px-3 py-1 font-bold text-[#14243A] hover:bg-[#FFB75E]"
                                >
                                  Open in New Tab
                                  <ExternalLink className="h-3 w-3" />
                                </a>
                              </div>
                            </div>
                          )}
                          <iframe
                            src={project.liveUrl}
                            title={`${project.title} live desktop preview`}
                            onLoad={() => updateModalState({ iframeStatus: 'loaded' })}
                            onError={() => updateModalState({ iframeStatus: 'error' })}
                            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="h-full w-full border-0 bg-white"
                          />
                        </div>
                      )
                    ) : (
                      <ProjectThumbnail project={project} className="aspect-video" />
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    key="mobile-stage"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.24 }}
                    className="mx-auto w-[305px] rounded-[2.2rem] border-[6px] border-[#263E60] bg-[#14243A] p-2 shadow-2xl shadow-black/60"
                  >
                    <div className="mx-auto mb-2 h-1.5 w-16 rounded-full bg-white/20" />
                    {hasLiveUrl ? (
                      showFallback || iframeStatus === 'error' ? (
                        renderFallbackCard(true)
                      ) : (
                        <div className="relative h-[500px] overflow-hidden rounded-[1.5rem] bg-white">
                          {iframeStatus === 'loading' && (
                            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#14243A] px-4 text-center">
                              <Loader2 className="h-5 w-5 animate-spin text-[#F2A64A]" />
                              <p className="mt-2 text-[11px] text-[#B8C4D4]">
                                Loading mobile view...
                              </p>
                            </div>
                          )}
                          {iframeStatus === 'timeout' && (
                            <div className="absolute right-2 bottom-2 left-2 z-20 rounded-xl border border-[#F2A64A]/40 bg-[#14243A]/95 p-3 text-center text-[11px]">
                              <p className="text-[#F7F5EF]">
                                Site may block framing.
                              </p>
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-2 inline-flex items-center gap-1 rounded-lg bg-[#F2A64A] px-3 py-1 font-bold text-[#14243A]"
                              >
                                Open in New Tab
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            </div>
                          )}
                          <iframe
                            src={project.liveUrl}
                            title={`${project.title} live mobile preview`}
                            onLoad={() => updateModalState({ iframeStatus: 'loaded' })}
                            onError={() => updateModalState({ iframeStatus: 'error' })}
                            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="h-full w-full border-0 bg-white"
                          />
                        </div>
                      )
                    ) : (
                      <div
                        className="overflow-hidden rounded-[1.5rem] p-4"
                        style={{
                          backgroundColor: project.mobileMock.surface,
                          color: project.mobileMock.ink,
                        }}
                      >
                        <div className="flex items-center justify-between border-b border-black/10 pb-2.5">
                          <span className="text-xs font-extrabold tracking-tight">
                            {project.mobileMock.brand}
                          </span>
                          <span
                            className="rounded-full px-2 py-0.5 text-[9px] font-bold"
                            style={{
                              backgroundColor: '#F2A64A',
                              color: '#14243A',
                            }}
                          >
                            {project.yearOrBadge}
                          </span>
                        </div>

                        <div className="my-3 overflow-hidden rounded-xl border border-black/10">
                          <ProjectThumbnail project={project} className="h-32" />
                        </div>

                        <p className="text-base font-extrabold leading-tight tracking-tight">
                          {project.mobileMock.headline}
                        </p>
                        <p className="mt-1 text-[11px] leading-relaxed opacity-75">
                          {project.mobileMock.sub}
                        </p>

                        <div className="mt-3 space-y-2">
                          {project.mobileMock.cards.map((card) => (
                            <div
                              key={card.label}
                              className="rounded-xl border border-black/10 bg-black/5 px-3 py-2"
                            >
                              <p className="text-[11px] font-bold">{card.label}</p>
                              <p className="text-[10px] opacity-70">{card.meta}</p>
                            </div>
                          ))}
                        </div>

                        <div
                          className="mt-3 flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold"
                          style={{
                            backgroundColor: '#F2A64A',
                            color: '#14243A',
                          }}
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          {project.mobileMock.cta}
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Details & CTA */}
            <div className="grid gap-6 p-5 sm:p-7 md:grid-cols-12">
              <div className="md:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-[#F2A64A]">
                    Project Overview
                  </h3>
                  <span className="rounded-full border border-white/10 bg-[#1D3352] px-2.5 py-0.5 text-[11px] font-semibold text-[#F7F5EF]">
                    {project.metric}
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#B8C4D4]">
                  {project.summary}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#F7F5EF]/90"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F2A64A]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#1D3352]/80 p-5 md:col-span-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8C4D4]">
                    Want similar results?
                  </p>
                  <p className="mt-2 text-lg font-extrabold text-[#F7F5EF]">
                    Build something tailored for your brand.
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#B8C4D4]">
                    Message us on WhatsApp with &ldquo;{project.title}&rdquo; as
                    your style reference for a clear timeline &amp; INR quote.
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-2.5">
                  {hasLiveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#14243A] px-4 py-2.5 text-xs font-bold text-[#F7F5EF] transition hover:border-[#F2A64A] hover:text-[#F2A64A]"
                    >
                      Open in New Tab
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <a
                    href={buildWhatsAppUrl(buildStyleMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F2A64A] px-4 py-3 text-sm font-bold text-[#14243A] transition hover:bg-[#FFB75E]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Build This Style on WhatsApp
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
