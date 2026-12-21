import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react'
import { InstagramIcon } from '../components/BrandIcons'
import MagneticButton from '../components/MagneticButton'
import Reveal from '../components/Reveal'
import { SITE, buildWhatsAppUrl } from '../config/site'

const PACKAGES = [
  'Starter (₹3,500)',
  'Business Pro (₹15,000)',
  'Custom Full-Stack (₹25,000+)',
]

const CONTACT_CARDS = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    value: SITE.whatsapp.copyValue,
    display: SITE.whatsapp.display,
    href: buildWhatsAppUrl('Hi MR Studio! I want to inquire about a website.'),
    icon: MessageCircle,
    external: true,
  },
  {
    id: 'phone',
    label: 'Direct Call',
    value: SITE.phone.copyValue,
    display: SITE.phone.display,
    href: SITE.phone.href,
    icon: Phone,
    external: false,
  },
  {
    id: 'email',
    label: 'Email',
    value: SITE.email.copyValue,
    display: SITE.email.display,
    href: SITE.email.href,
    icon: Mail,
    external: false,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    value: SITE.instagram.copyValue,
    display: SITE.instagram.handle,
    href: SITE.instagram.href,
    icon: InstagramIcon,
    external: true,
  },
]

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    packageName: PACKAGES[1],
    businessType: '',
    notes: '',
  })
  const [copiedId, setCopiedId] = useState(null)
  const [lastUrl, setLastUrl] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const message = [
      'Hi MR Studio! I would like to start a website project.',
      '',
      `Name: ${form.name.trim() || 'Not provided'}`,
      `Phone/WhatsApp: ${form.phone.trim() || 'Not provided'}`,
      `Package: ${form.packageName}`,
      `Business Type: ${form.businessType.trim() || 'Not specified'}`,
      `Project Notes: ${form.notes.trim() || 'Looking for guidance on scope & launch.'}`,
    ].join('\n')

    const url = buildWhatsAppUrl(message)
    setLastUrl(url)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const handleCopy = async (card) => {
    try {
      await navigator.clipboard.writeText(card.value)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = card.value
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }
    setCopiedId(card.id)
    window.setTimeout(() => setCopiedId(null), 1800)
  }

  return (
    <div className="surface-sheen px-4 py-14 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F2A64A]">
            Contact {SITE.name}
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-[#F7F5EF] sm:text-5xl">
            Let’s get your project moving today
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#B8C4D4]">
            Fill out the quick brief below — submitting formats everything into
            a clean WhatsApp message straight to us. Or copy any contact card
            on the right.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Interactive WhatsApp Lead Form */}
          <Reveal className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-white/10 card-depth p-6 sm:p-8"
            >
              <h2 className="text-xl font-extrabold text-[#F7F5EF]">
                Project Brief → WhatsApp
              </h2>
              <p className="mt-1 text-xs text-[#B8C4D4]">
                Opens WhatsApp ({SITE.whatsapp.short}) in a new tab with your
                details pre-filled.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold text-[#F7F5EF]"
                  >
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="e.g. Rohan Patel"
                    className="w-full rounded-xl border border-white/12 bg-[#14243A] px-4 py-3 text-sm text-[#F7F5EF] placeholder-[#B8C4D4]/50 outline-none transition focus:border-[#F2A64A]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="mb-1.5 block text-xs font-semibold text-[#F7F5EF]"
                  >
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="e.g. 9876543210"
                    className="w-full rounded-xl border border-white/12 bg-[#14243A] px-4 py-3 text-sm text-[#F7F5EF] placeholder-[#B8C4D4]/50 outline-none transition focus:border-[#F2A64A]"
                  />
                </div>
              </div>

              <div className="mt-4">
                <span className="mb-2 block text-xs font-semibold text-[#F7F5EF]">
                  Select Package
                </span>
                <div className="grid gap-2 sm:grid-cols-3">
                  {PACKAGES.map((pkg) => {
                    const selected = form.packageName === pkg
                    return (
                      <button
                        key={pkg}
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({ ...prev, packageName: pkg }))
                        }
                        className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                          selected
                            ? 'border-[#F2A64A] bg-[#F2A64A] text-[#14243A]'
                            : 'border-white/12 bg-[#14243A] text-[#B8C4D4] hover:border-[#F2A64A]/50 hover:text-[#F7F5EF]'
                        }`}
                      >
                        {pkg}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-business"
                  className="mb-1.5 block text-xs font-semibold text-[#F7F5EF]"
                >
                  Business Type
                </label>
                <input
                  id="contact-business"
                  name="businessType"
                  type="text"
                  value={form.businessType}
                  onChange={handleChange}
                  placeholder="e.g. Coaching Institute, Dental Clinic, Footwear Store, Cafe"
                  className="w-full rounded-xl border border-white/12 bg-[#14243A] px-4 py-3 text-sm text-[#F7F5EF] placeholder-[#B8C4D4]/50 outline-none transition focus:border-[#F2A64A]"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-notes"
                  className="mb-1.5 block text-xs font-semibold text-[#F7F5EF]"
                >
                  Project Notes
                </label>
                <textarea
                  id="contact-notes"
                  name="notes"
                  rows={4}
                  value={form.notes}
                  onChange={handleChange}
                  placeholder="Tell us about your pages, features, timeline, or reference sites..."
                  className="w-full resize-none rounded-xl border border-white/12 bg-[#14243A] px-4 py-3 text-sm text-[#F7F5EF] placeholder-[#B8C4D4]/50 outline-none transition focus:border-[#F2A64A]"
                />
              </div>

              <div className="mt-6">
                <MagneticButton className="w-full">
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F2A64A] px-6 py-3.5 text-sm font-bold text-[#14243A] transition hover:bg-[#FFB75E]"
                  >
                    <Send className="h-4 w-4" />
                    Send Brief on WhatsApp
                  </button>
                </MagneticButton>
              </div>

              <AnimatePresence>
                {lastUrl && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-4 rounded-2xl border border-[#F2A64A]/35 bg-[#14243A] p-4 text-xs text-[#F7F5EF]"
                  >
                    <p className="font-semibold text-[#F2A64A]">
                      WhatsApp brief ready!
                    </p>
                    <p className="mt-1 text-[#B8C4D4]">
                      If a new tab didn’t open automatically, tap below:
                    </p>
                    <a
                      href={lastUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 font-bold text-[#F2A64A] underline underline-offset-4"
                    >
                      Open pre-filled WhatsApp chat
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </Reveal>

          {/* Direct Contact Cards with One-Click Copy */}
          <div className="space-y-4 lg:col-span-6">
            {CONTACT_CARDS.map((card, idx) => {
              const Icon = card.icon
              const copied = copiedId === card.id
              return (
                <Reveal key={card.id} delay={idx * 0.07}>
                  <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#1D3352]/85 p-5 transition hover:border-[#F2A64A]/40">
                    <a
                      href={card.href}
                      target={card.external ? '_blank' : undefined}
                      rel={card.external ? 'noopener noreferrer' : undefined}
                      className="flex min-w-0 flex-1 items-center gap-3.5"
                    >
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#14243A] text-[#F2A64A]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#B8C4D4]">
                          {card.label}
                        </p>
                        <p
                          className={`font-bold text-[#F7F5EF] ${
                            card.id === 'email'
                              ? 'break-all text-xs sm:text-[13px]'
                              : 'truncate text-sm sm:text-base'
                          }`}
                        >
                          {card.display}
                        </p>
                      </div>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopy(card)}
                      aria-label={`Copy ${card.label}`}
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                        copied
                          ? 'border-[#25D366]/60 bg-[#25D366]/15 text-[#7CF0A4]'
                          : 'border-white/12 bg-[#14243A] text-[#F7F5EF] hover:border-[#F2A64A] hover:text-[#F2A64A]'
                      }`}
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </Reveal>
              )
            })}

            <Reveal delay={0.3}>
              <div className="rounded-2xl border border-white/10 bg-[#0F1C2E]/85 p-5 text-sm leading-relaxed text-[#B8C4D4]">
                <p className="font-bold text-[#F7F5EF]">Quick Response Hours</p>
                <p className="mt-1">
                  We reply fastest on WhatsApp between 9:00 AM – 9:00 PM IST.
                  Drop a message anytime and we will get back to you promptly.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  )
}
