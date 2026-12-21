import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  MessageCircle,
  Phone,
} from 'lucide-react'
import HeroTiltCard from '../components/HeroTiltCard'
import MagneticButton from '../components/MagneticButton'
import MarqueeStrip from '../components/MarqueeStrip'
import ProjectThumbnail from '../components/ProjectThumbnail'
import Reveal from '../components/Reveal'
import WorkModal from '../components/WorkModal'
import { BUSINESS_TYPES, PRICING_TIERS } from '../data/content'
import { useProjects } from '../hooks/useProjects'
import { SITE, buildWhatsAppUrl } from '../config/site'

export default function Home() {
  const prefersReduced = useReducedMotion()
  const { projects } = useProjects()
  const [selectedBusiness, setSelectedBusiness] = useState(BUSINESS_TYPES[0].id)
  const [activeProject, setActiveProject] = useState(null)

  const currentBiz =
    BUSINESS_TYPES.find((item) => item.id === selectedBusiness) ||
    BUSINESS_TYPES[0]

  const finalWaUrl = buildWhatsAppUrl(
    'Hi MR Studio! I want to book a website slot for my business.'
  )

  return (
    <div className="surface-sheen">
      {/* 1. Kinetic Editorial Hero */}
      <section className="relative overflow-hidden px-4 pt-12 pb-16 sm:px-6 sm:pt-20 sm:pb-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="text-xs font-bold uppercase tracking-[0.2em] text-[#F2A64A]"
            >
              {SITE.name} · {SITE.tagline}
            </motion.p>

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 text-4xl font-extrabold leading-[1.06] tracking-[-0.035em] text-[#F7F5EF] sm:text-5xl lg:text-[62px]"
            >
              Websites built to turn clicks into real customers.
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-[#B8C4D4] sm:text-lg"
            >
              We design sharp, animated, mobile-first websites and custom web
              apps for coaching institutes, clinics, cafes, retail stores, and
              growing founders — wired straight to WhatsApp.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <MagneticButton>
                <Link
                  to="/pricing"
                  className="inline-flex items-center gap-2 rounded-full bg-[#F2A64A] px-6 py-3.5 text-sm font-bold text-[#14243A] shadow-lg shadow-[#F2A64A]/20 transition hover:bg-[#FFB75E]"
                >
                  See Pricing
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </MagneticButton>

              <a
                href={SITE.phone.href}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#1D3352]/70 px-6 py-3.5 text-sm font-semibold text-[#F7F5EF] transition hover:border-[#F2A64A]/60 hover:text-[#F2A64A]"
              >
                <Phone className="h-4 w-4 text-[#F2A64A]" />
                Call {SITE.phone.short}
              </a>
            </motion.div>

            {/* Grounded quick stats */}
            <motion.dl
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.34 }}
              className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-6"
            >
              <div>
                <dt className="text-xs text-[#B8C4D4]">Starts at</dt>
                <dd className="mt-0.5 text-xl font-extrabold text-[#F7F5EF] sm:text-2xl">
                  ₹3,500
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#B8C4D4]">Launch speed</dt>
                <dd className="mt-0.5 text-xl font-extrabold text-[#F7F5EF] sm:text-2xl">
                  2–7 Days
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#B8C4D4]">Direct line</dt>
                <dd className="mt-0.5 text-xl font-extrabold text-[#F2A64A] sm:text-2xl">
                  WhatsApp
                </dd>
              </div>
            </motion.dl>
          </div>

          <div className="lg:col-span-5">
            <HeroTiltCard />
          </div>
        </div>
      </section>

      {/* 2. Infinite Scrolling Marquee Strip */}
      <MarqueeStrip />

      {/* 3. Interactive "Pick Your Business Type" Selector */}
      <section className="px-4 py-20 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F2A64A]">
                Tailored Strategy
              </p>
              <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#F7F5EF] sm:text-4xl">
                Pick your business type
              </h2>
              <p className="mt-3 text-base text-[#B8C4D4]">
                See how we structure your website for conversions and launch a
                pre-filled WhatsApp brief in one tap.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="mt-8">
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Business type selector"
            >
              {BUSINESS_TYPES.map((type) => {
                const active = type.id === selectedBusiness
                return (
                  <button
                    key={type.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedBusiness(type.id)}
                    className={`relative rounded-full px-4 py-2.5 text-sm font-semibold transition-colors sm:px-5 ${
                      active
                        ? 'text-[#14243A]'
                        : 'border border-white/12 bg-[#1D3352]/65 text-[#F7F5EF] hover:border-[#F2A64A]/50'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="business-type-pill"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#F2A64A]"
                      />
                    )}
                    <span className="relative z-10">{type.label}</span>
                  </button>
                )
              })}
            </div>

            <div className="mt-6 overflow-hidden rounded-3xl border border-white/10 card-depth p-6 sm:p-9">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentBiz.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="grid items-center gap-6 md:grid-cols-12"
                >
                  <div className="md:col-span-8">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F2A64A]">
                      Recommended: {currentBiz.suggestedPlan}
                    </p>
                    <h3 className="mt-2 text-2xl font-extrabold text-[#F7F5EF] sm:text-3xl">
                      {currentBiz.headline}
                    </h3>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#B8C4D4] sm:text-base">
                      {currentBiz.summary}
                    </p>
                  </div>

                  <div className="flex flex-col gap-3 md:col-span-4 md:items-end">
                    <MagneticButton>
                      <a
                        href={buildWhatsAppUrl(currentBiz.message)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F2A64A] px-6 py-3.5 text-sm font-bold text-[#14243A] transition hover:bg-[#FFB75E] md:w-auto"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Start on WhatsApp
                      </a>
                    </MagneticButton>
                    <Link
                      to="/work"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#B8C4D4] transition hover:text-[#F7F5EF]"
                    >
                      View portfolio examples
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Bento Preview of Featured Work */}
      <section className="px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F2A64A]">
                Selected Work
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#F7F5EF] sm:text-4xl">
                Built to look sharp & convert fast
              </h2>
            </div>
            <Link
              to="/work"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F2A64A] transition hover:text-[#FFB75E]"
            >
              Explore all work
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-12">
            {projects.slice(0, 3).map((project, index) => {
              const spanClass =
                index === 0 ? 'md:col-span-7' : index === 1 ? 'md:col-span-5' : 'md:col-span-12'
              return (
                <Reveal
                  key={project.id}
                  delay={index * 0.08}
                  className={spanClass}
                >
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="group flex h-full w-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#1D3352] text-left transition duration-300 hover:-translate-y-1 hover:border-[#F2A64A]/45"
                  >
                    <div className="overflow-hidden bg-[#0F1C2E]">
                      <ProjectThumbnail
                        project={project}
                        className={index === 2 ? 'aspect-[21/9]' : 'aspect-video'}
                      />
                    </div>
                    <div className="flex flex-1 items-start justify-between gap-4 p-5 sm:p-6">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#F2A64A]">
                          {project.category} · {project.yearOrBadge} · {project.packageTag}
                        </p>
                        <h3 className="mt-1.5 text-xl font-extrabold text-[#F7F5EF]">
                          {project.title}
                        </h3>
                        <p className="mt-1 text-sm text-[#B8C4D4]">
                          {project.summary}
                        </p>
                      </div>
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/12 bg-[#14243A] text-[#F7F5EF] transition group-hover:border-[#F2A64A] group-hover:bg-[#F2A64A] group-hover:text-[#14243A]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </button>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* 5. 3-Tier Pricing Preview */}
      <section className="px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F2A64A]">
                Transparent Pricing
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#F7F5EF] sm:text-4xl">
                Simple plans in INR. Zero surprises.
              </h2>
            </div>
            <Link
              to="/pricing"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F2A64A] transition hover:text-[#FFB75E]"
            >
              Full pricing & FAQ
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {PRICING_TIERS.map((tier, index) => (
              <Reveal key={tier.id} delay={index * 0.08}>
                <div
                  className={`flex h-full flex-col rounded-3xl p-6 sm:p-7 transition duration-300 hover:-translate-y-1 ${
                    tier.popular
                      ? 'border-2 border-[#F2A64A] bg-[#1D3352] shadow-2xl shadow-[#F2A64A]/10'
                      : 'border border-white/10 bg-[#1D3352]/80'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-lg font-extrabold text-[#F7F5EF]">
                      {tier.name}
                    </h3>
                    {tier.badge && (
                      <span className="shrink-0 rounded-full bg-[#F2A64A] px-2.5 py-1 text-[10px] font-extrabold tracking-wider text-[#14243A]">
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  <p className="mt-4 text-3xl font-extrabold tracking-tight text-[#F7F5EF]">
                    {tier.price}
                    {tier.priceSuffix && (
                      <span className="ml-2 text-xs font-medium text-[#B8C4D4]">
                        {tier.priceSuffix}
                      </span>
                    )}
                  </p>
                  <p className="mt-2 text-sm text-[#B8C4D4]">{tier.subtitle}</p>

                  <ul className="mt-6 flex-1 space-y-2.5 border-t border-white/10 pt-5 text-sm text-[#F7F5EF]/90">
                    {tier.features.slice(0, 4).map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F2A64A]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/pricing"
                    className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition ${
                      tier.popular
                        ? 'bg-[#F2A64A] text-[#14243A] hover:bg-[#FFB75E]'
                        : 'border border-white/15 bg-[#14243A]/70 text-[#F7F5EF] hover:border-[#F2A64A] hover:text-[#F2A64A]'
                    }`}
                  >
                    Compare & Book
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Final High-Converting WhatsApp Booking Banner */}
      <section className="px-4 pt-4 pb-24 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-[#F2A64A]/35 bg-[#1D3352] px-6 py-12 text-center sm:px-12 sm:py-16">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F2A64A]">
                Ready to Launch?
              </p>
              <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-extrabold tracking-tight text-[#F7F5EF] sm:text-4xl">
                Let’s build a website your customers actually trust.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#B8C4D4] sm:text-base">
                No long agency calls or hidden fees. Message us on WhatsApp with
                your business name and get a clear build timeline today.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <MagneticButton>
                  <a
                    href={finalWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#F2A64A] px-7 py-3.5 text-sm font-bold text-[#14243A] transition hover:bg-[#FFB75E]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Book on WhatsApp ({SITE.whatsapp.short})
                  </a>
                </MagneticButton>
                <a
                  href={SITE.phone.href}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#14243A]/70 px-6 py-3.5 text-sm font-semibold text-[#F7F5EF] transition hover:border-[#F2A64A]/60 hover:text-[#F2A64A]"
                >
                  <Phone className="h-4 w-4 text-[#F2A64A]" />
                  Call {SITE.phone.display}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <WorkModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </div>
  )
}
