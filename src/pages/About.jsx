import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  Rocket,
  ShieldCheck,
  Smartphone,
} from 'lucide-react'
import { InstagramIcon } from '../components/BrandIcons'
import BrandLogo from '../components/BrandLogo'
import Reveal from '../components/Reveal'
import { ABOUT_VALUES, PROCESS_STEPS } from '../data/content'
import { SITE, buildWhatsAppUrl } from '../config/site'

const ICON_MAP = {
  Rocket,
  Smartphone,
  ShieldCheck,
}

export default function About() {
  return (
    <div className="surface-sheen px-4 py-14 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        {/* Founder Story Hero */}
        <section className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F2A64A]">
              About {SITE.name}
            </p>
            <h1 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight text-[#F7F5EF] sm:text-5xl">
              Fast, modern websites without the agency bloat.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#B8C4D4]">
              Too many Indian small businesses, coaching institutes, clinics,
              and new founders end up paying too much for slow, outdated
              templates — or waiting weeks for a freelancer who stops replying.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#B8C4D4]">
              We started <strong className="text-[#F7F5EF]">{SITE.name}</strong>{' '}
              to change that. Every site is crafted directly with the builder:
              crisp modern design, 60fps animations that feel alive on mobile,
              clear INR pricing, and direct WhatsApp workflows engineered to
              bring in real inquiries.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl(
                  'Hi MR Studio! I read your About page and would love to work together on a website.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#F2A64A] px-6 py-3.5 text-sm font-bold text-[#14243A] transition hover:bg-[#FFB75E]"
              >
                <MessageCircle className="h-4 w-4" />
                Chat Directly on WhatsApp
              </a>
              <Link
                to="/pricing"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#1D3352]/70 px-6 py-3.5 text-sm font-semibold text-[#F7F5EF] transition hover:border-[#F2A64A] hover:text-[#F2A64A]"
              >
                See Pricing
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="rounded-3xl border border-white/10 card-depth p-8 text-center">
              <div className="mx-auto flex h-36 w-full max-w-[260px] items-center justify-center rounded-2xl border border-white/8 bg-[#142539] p-6">
                <BrandLogo
                  imgClassName="h-24 w-auto object-contain"
                  fallbackClassName="h-24 w-28"
                />
              </div>
              <p className="mt-5 text-xl font-extrabold text-[#F7F5EF]">
                {SITE.name}
              </p>
              <p className="mt-1 text-sm text-[#F2A64A]">{SITE.tagline}</p>
              <p className="mt-3 text-xs leading-relaxed text-[#B8C4D4]">
                {SITE.location}
              </p>
            </div>
          </Reveal>
        </section>

        {/* Core Values */}
        <section className="mt-20 grid gap-5 md:grid-cols-3">
          {ABOUT_VALUES.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || Rocket
            return (
              <Reveal key={item.title} delay={idx * 0.08}>
                <div className="h-full rounded-3xl border border-white/10 bg-[#1D3352]/75 p-6">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#14243A] text-[#F2A64A]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h2 className="mt-4 text-lg font-extrabold text-[#F7F5EF]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#B8C4D4]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </section>

        {/* 3-Step Launch Timeline */}
        <section className="mt-24">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F2A64A]">
              How It Works
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#F7F5EF] sm:text-4xl">
              Your 3-step launch timeline
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {PROCESS_STEPS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.1}>
                <div className="relative flex h-full flex-col rounded-3xl border border-white/10 card-depth p-7">
                  <span className="text-4xl font-extrabold tracking-tight text-[#F2A64A]">
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-xl font-extrabold text-[#F7F5EF]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#B8C4D4]">
                    {item.description}
                  </p>
                  {idx < PROCESS_STEPS.length - 1 && (
                    <ArrowRight
                      aria-hidden="true"
                      className="mt-6 hidden h-5 w-5 text-[#F2A64A]/60 md:block"
                    />
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Instagram Social Spotlight Card */}
        <Reveal delay={0.12} className="mt-20">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#F2A64A]/35 bg-[#1D3352] p-7 sm:flex-row sm:items-center sm:p-10">
            <div className="flex items-start gap-4">
              <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#14243A] text-[#F2A64A]">
                <InstagramIcon className="h-7 w-7" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F2A64A]">
                  Follow Our Builds
                </p>
                <h2 className="mt-1 text-2xl font-extrabold text-[#F7F5EF]">
                  {SITE.instagram.handle} on Instagram
                </h2>
                <p className="mt-1.5 max-w-lg text-sm text-[#B8C4D4]">
                  Reels of live website launches, UI transitions, before-and-after
                  redesigns, and quick web tips for Indian business owners.
                </p>
              </div>
            </div>

            <a
              href={SITE.instagram.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#F2A64A] px-6 py-3.5 text-sm font-bold text-[#14243A] transition hover:bg-[#FFB75E]"
            >
              Follow {SITE.instagram.handle}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </div>
  )
}
