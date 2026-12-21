import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, MessageCircle, Phone, X } from 'lucide-react'
import BrandLogo from './BrandLogo'
import { NAV_LINKS, SITE, buildWhatsAppUrl } from '../config/site'

export default function Navbar() {
  const { pathname } = useLocation()
  const [openForPath, setOpenForPath] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const menuOpen = openForPath === pathname

  const setMenuOpen = (val) => {
    const next = typeof val === 'function' ? val(menuOpen) : val
    setOpenForPath(next ? pathname : null)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const waUrl = buildWhatsAppUrl(
    'Hi MR Studio! I visited your website and want to discuss a project.'
  )

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/10 bg-[#14243A]/92 backdrop-blur-xl shadow-lg shadow-black/20'
            : 'border-b border-white/6 bg-[#14243A]/75 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3.5 sm:h-[72px] sm:gap-3 sm:px-6">
          {/* Brand */}
          <Link
            to="/"
            className="flex min-w-0 shrink-0 items-center gap-2 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2A64A] sm:gap-3"
            aria-label={`${SITE.name} Home`}
          >
            <BrandLogo
              imgClassName="h-8 w-auto shrink-0 rounded-lg object-contain sm:h-10"
              fallbackClassName="h-8 w-10"
            />
            <div className="min-w-0 leading-none">
              <span className="block whitespace-nowrap text-[15px] font-extrabold tracking-tight text-[#F7F5EF] sm:text-lg">
                {SITE.name}
              </span>
              <span className="hidden text-[10px] font-medium tracking-wider text-[#B8C4D4] sm:block">
                WEB AGENCY
              </span>
            </div>
          </Link>

          {/* Desktop Navigation with layoutId active pill */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 rounded-full border border-white/10 bg-[#1D3352]/70 p-1 lg:flex"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                item.to === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.to)

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#14243A]'
                      : 'text-[#B8C4D4] hover:text-[#F7F5EF]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-0 rounded-full bg-[#F2A64A]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              )
            })}
          </nav>

          {/* Desktop Right CTAs */}
          <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
            <a
              href={SITE.phone.href}
              className="inline-flex whitespace-nowrap items-center gap-1.5 rounded-full border border-white/12 px-3.5 py-2 text-xs font-semibold text-[#F7F5EF] transition hover:border-[#F2A64A]/60 hover:text-[#F2A64A]"
            >
              <Phone className="h-3.5 w-3.5 shrink-0" />
              {SITE.phone.short}
            </a>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex whitespace-nowrap items-center gap-1.5 rounded-full bg-[#F2A64A] px-4 py-2 text-xs font-bold text-[#14243A] transition hover:bg-[#FFB75E]"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" />
              WhatsApp
            </a>
          </div>

          {/* Mobile / Tablet Compact Actions (zero clipping at 390px) */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 lg:hidden">
            <a
              href={SITE.phone.href}
              aria-label={`Call ${SITE.phone.display}`}
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-[#1D3352]/85 px-2.5 text-xs font-semibold text-[#F7F5EF] transition hover:border-[#F2A64A]/60 sm:h-10 sm:px-3"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#F2A64A]" />
              <span className="hidden whitespace-nowrap sm:inline">
                {SITE.phone.short}
              </span>
            </a>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp ${SITE.whatsapp.display}`}
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl bg-[#F2A64A] px-2.5 text-xs font-bold text-[#14243A] transition hover:bg-[#FFB75E] sm:h-10 sm:px-3.5"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span className="hidden whitespace-nowrap sm:inline">WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/12 bg-[#1D3352]/85 text-[#F7F5EF] transition hover:border-[#F2A64A] sm:h-10 sm:w-10"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Animated Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-50 bg-[#0A1320]/70 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              key="drawer-panel"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed top-0 right-0 bottom-0 z-[60] flex w-[82vw] max-w-xs flex-col border-l border-white/10 bg-[#14243A] p-6 shadow-2xl lg:hidden"
              aria-label="Mobile navigation"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div className="flex items-center gap-2.5">
                  <BrandLogo
                    imgClassName="h-8 w-auto rounded-md object-contain"
                    fallbackClassName="h-8 w-10"
                  />
                  <span className="text-base font-extrabold text-[#F7F5EF]">
                    {SITE.name}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 text-[#F7F5EF]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col gap-1.5">
                {NAV_LINKS.map((item, idx) => {
                  const isActive =
                    item.to === '/'
                      ? pathname === '/'
                      : pathname.startsWith(item.to)

                  return (
                    <motion.div
                      key={item.to}
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * idx }}
                    >
                      <Link
                        to={item.to}
                        onClick={() => setMenuOpen(false)}
                        className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-semibold transition ${
                          isActive
                            ? 'bg-[#F2A64A] text-[#14243A]'
                            : 'text-[#F7F5EF] hover:bg-[#1D3352]'
                        }`}
                      >
                        {item.label}
                        <span className="text-xs opacity-60">0{idx + 1}</span>
                      </Link>
                    </motion.div>
                  )
                })}
              </nav>

              <div className="mt-auto space-y-2.5 border-t border-white/10 pt-5">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F2A64A] px-4 py-3 text-sm font-bold text-[#14243A] transition hover:bg-[#FFB75E]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
                <a
                  href={SITE.phone.href}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/12 bg-[#1D3352] px-4 py-3 text-sm font-semibold text-[#F7F5EF]"
                >
                  <Phone className="h-4 w-4" />
                  Call {SITE.phone.display}
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
