import { Link } from 'react-router-dom'
import { Mail, MessageCircle, Phone } from 'lucide-react'
import { InstagramIcon } from './BrandIcons'
import BrandLogo from './BrandLogo'
import { NAV_LINKS, SITE, buildWhatsAppUrl } from '../config/site'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  const waUrl = buildWhatsAppUrl(
    'Hi MR Studio! I would like to start a website project.'
  )

  return (
    <footer className="border-t border-white/10 bg-[#0F1C2E]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <BrandLogo
                imgClassName="h-10 w-auto rounded-lg object-contain"
                fallbackClassName="h-10 w-12"
              />
              <div>
                <p className="text-lg font-extrabold tracking-tight text-[#F7F5EF]">
                  {SITE.name}
                </p>
                <p className="text-xs text-[#B8C4D4]">{SITE.tagline}</p>
              </div>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#B8C4D4]">
              Fast, mobile-first websites and custom full-stack web apps built
              for ambitious local businesses, clinics, institutes, and founders
              across India.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F2A64A] px-4 py-2 text-xs font-bold text-[#14243A] transition hover:bg-[#FFB75E]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Start on WhatsApp
              </a>
              <a
                href={SITE.instagram.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#1D3352]/70 px-4 py-2 text-xs font-semibold text-[#F7F5EF] transition hover:border-[#F2A64A]/60 hover:text-[#F2A64A]"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
                {SITE.instagram.handle}
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#F2A64A]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-[#B8C4D4] transition hover:text-[#F7F5EF]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#F2A64A]">
              Direct Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={SITE.phone.href}
                  className="inline-flex items-center gap-2.5 text-[#B8C4D4] transition hover:text-[#F7F5EF]"
                >
                  <Phone className="h-4 w-4 text-[#F2A64A]" />
                  <span>{SITE.phone.display}</span>
                </a>
              </li>
              <li>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#B8C4D4] transition hover:text-[#F7F5EF]"
                >
                  <MessageCircle className="h-4 w-4 text-[#F2A64A]" />
                  <span>WhatsApp: {SITE.whatsapp.display}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE.email.href}
                  className="inline-flex items-center gap-2.5 break-all text-[#B8C4D4] transition hover:text-[#F7F5EF]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#F2A64A]" />
                  <span>{SITE.email.display}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE.instagram.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#B8C4D4] transition hover:text-[#F7F5EF]"
                >
                  <InstagramIcon className="h-4 w-4 text-[#F2A64A]" />
                  <span>{SITE.instagram.handle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#B8C4D4] sm:flex-row sm:items-center">
          <p>
            © {CURRENT_YEAR} {SITE.name}. All rights reserved.
          </p>
          <p>{SITE.location}</p>
        </div>
      </div>
    </footer>
  )
}
