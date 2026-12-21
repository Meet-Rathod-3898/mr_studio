import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  Check,
  Clock,
  Code2,
  Globe,
  Layers,
  MessageCircle,
  ShoppingBag,
  Zap,
} from 'lucide-react'
import Reveal from '../components/Reveal'
import { SERVICE_CATEGORIES, SERVICES } from '../data/content'
import { buildWhatsAppUrl } from '../config/site'

const ICON_MAP = {
  Zap,
  Layers,
  Code2,
  MessageCircle,
  ShoppingBag,
  Globe,
}

export default function Services() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered =
    activeCategory === 'All'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory)

  return (
    <div className="surface-sheen px-4 py-14 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        {/* Page Header */}
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F2A64A]">
            What We Build
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-[#F7F5EF] sm:text-5xl">
            Services engineered to grow local & digital businesses
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#B8C4D4]">
            From lightning-fast landing pages to full-stack React applications
            with WhatsApp automation — every build is mobile-first, animated at
            60fps, and shipped cleanly.
          </p>
        </Reveal>

        {/* Filterable Category Pills */}
        <Reveal delay={0.08} className="mt-10">
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter services by category"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isActive = category === activeCategory
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'text-[#14243A]'
                      : 'border border-white/12 bg-[#1D3352]/70 text-[#F7F5EF] hover:border-[#F2A64A]/50'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="service-category-pill"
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

        {/* Services Grid */}
        <motion.div
          layout
          className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((service) => {
              const Icon = ICON_MAP[service.icon] || Zap
              return (
                <motion.article
                  key={service.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="flex h-full flex-col rounded-3xl border border-white/10 card-depth p-6 transition hover:border-[#F2A64A]/45"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#14243A] text-[#F2A64A]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#14243A]/80 px-3 py-1 text-[11px] font-semibold text-[#F7F5EF]">
                      <Clock className="h-3 w-3 text-[#F2A64A]" />
                      {service.turnaround}
                    </span>
                  </div>

                  <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#F2A64A]">
                    {service.category} · {service.startingAt}
                  </p>
                  <h2 className="mt-1.5 text-xl font-extrabold leading-snug text-[#F7F5EF]">
                    {service.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#B8C4D4]">
                    {service.description}
                  </p>

                  <ul className="mt-5 flex-1 space-y-2 border-t border-white/10 pt-4 text-sm text-[#F7F5EF]/90">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F2A64A]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={buildWhatsAppUrl(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F2A64A] px-5 py-3 text-sm font-bold text-[#14243A] transition hover:bg-[#FFB75E]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Inquire on WhatsApp
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  )
}
