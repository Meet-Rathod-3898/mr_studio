import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Check,
  ChevronDown,
  MessageCircle,
  Phone,
  Sparkles,
} from 'lucide-react'
import MagneticButton from '../components/MagneticButton'
import Reveal from '../components/Reveal'
import { PRICING_FAQS, PRICING_TIERS } from '../data/content'
import { SITE, buildWhatsAppUrl } from '../config/site'

export default function Pricing() {
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <div className="surface-sheen px-4 py-14 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <Reveal className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F2A64A]">
            Agency Pricing
          </p>
          <h1 className="mx-auto mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-[#F7F5EF] sm:text-5xl">
            Clear packages. Built to pay for themselves.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-[#B8C4D4]">
            Start fast on a free Netlify subdomain or go straight to your own
            custom <span className="text-[#F7F5EF]">.in / .com</span> domain.
            No hidden agency fees.
          </p>
        </Reveal>

        {/* 3-Tier Cards */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3 lg:items-stretch">
          {PRICING_TIERS.map((tier, index) => (
            <Reveal key={tier.id} delay={index * 0.08} className="flex">
              <div
                className={`relative flex w-full flex-col rounded-3xl p-7 transition duration-300 ${
                  tier.popular
                    ? 'border-2 border-[#F2A64A] bg-[#1D3352] shadow-[0_24px_60px_-20px_rgba(242,166,74,0.22)] lg:-translate-y-2'
                    : 'border border-white/10 card-depth'
                }`}
              >
                {tier.badge && (
                  <span className="mb-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#F2A64A] px-3 py-1 text-[11px] font-extrabold tracking-wider text-[#14243A]">
                    <Sparkles className="h-3 w-3" />
                    {tier.badge}
                  </span>
                )}

                <h2 className="text-xl font-extrabold text-[#F7F5EF]">
                  {tier.name}
                </h2>
                <p className="mt-2 text-sm text-[#B8C4D4]">{tier.subtitle}</p>

                <div className="mt-6 border-y border-white/10 py-5">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="text-4xl font-extrabold tracking-tight text-[#F7F5EF]">
                      {tier.price}
                    </span>
                    {tier.priceSuffix && (
                      <span className="rounded-full bg-[#14243A] px-2.5 py-0.5 text-xs font-semibold text-[#F2A64A]">
                        {tier.priceSuffix}
                      </span>
                    )}
                  </div>
                </div>

                <ul className="mt-6 flex-1 space-y-3 text-sm text-[#F7F5EF]/95">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F2A64A]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {tier.note && (
                  <p className="mt-6 rounded-2xl border border-white/10 bg-[#14243A]/75 px-4 py-3 text-xs leading-relaxed text-[#B8C4D4]">
                    {tier.note}
                  </p>
                )}

                <div className="mt-7">
                  <MagneticButton className="w-full">
                    <a
                      href={buildWhatsAppUrl(tier.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-bold transition ${
                        tier.popular
                          ? 'bg-[#F2A64A] text-[#14243A] hover:bg-[#FFB75E]'
                          : 'border border-[#F2A64A]/45 bg-[#14243A] text-[#F7F5EF] hover:bg-[#F2A64A] hover:text-[#14243A]'
                      }`}
                    >
                      <MessageCircle className="h-4 w-4" />
                      {tier.ctaLabel}
                    </a>
                  </MagneticButton>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Quick Call Reassurance Strip */}
        <Reveal delay={0.12} className="mt-10">
          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/10 bg-[#0F1C2E]/85 px-6 py-5 sm:flex-row sm:items-center">
            <p className="text-sm text-[#B8C4D4]">
              Unsure which plan fits your business? Call us directly for a
              2-minute recommendation.
            </p>
            <a
              href={SITE.phone.href}
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/15 bg-[#1D3352] px-5 py-2.5 text-xs font-bold text-[#F7F5EF] transition hover:border-[#F2A64A] hover:text-[#F2A64A]"
            >
              <Phone className="h-3.5 w-3.5 text-[#F2A64A]" />
              Call {SITE.phone.display}
            </a>
          </div>
        </Reveal>

        {/* Animated FAQ Accordion */}
        <section className="mx-auto mt-20 max-w-3xl">
          <Reveal className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F2A64A]">
              FAQ
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#F7F5EF]">
              Common questions
            </h2>
          </Reveal>

          <div className="mt-8 space-y-3">
            {PRICING_FAQS.map((faq, index) => {
              const isOpen = openFaq === index
              return (
                <Reveal key={faq.question} delay={index * 0.04}>
                  <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#1D3352]/80">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[#F7F5EF] transition hover:text-[#F2A64A] sm:px-6 sm:text-base"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#F2A64A] transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="faq-content"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="border-t border-white/8 px-5 py-4 text-sm leading-relaxed text-[#B8C4D4] sm:px-6">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </section>
      </div>
    </div>
  )
}
