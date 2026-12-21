import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import BrandLogo from './BrandLogo'
import { SITE } from '../config/site'

const STORAGE_KEY = 'mr_studio_intro_seen_v1'

export default function IntroCurtain() {
  const prefersReduced = useReducedMotion()
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    try {
      return !window.sessionStorage.getItem(STORAGE_KEY)
    } catch {
      return false
    }
  })

  const dismiss = () => {
    setVisible(false)
    try {
      window.sessionStorage.setItem(STORAGE_KEY, '1')
    } catch {
      // ignore storage errors
    }
  }

  useEffect(() => {
    if (!visible || prefersReduced) return
    const timer = window.setTimeout(dismiss, 1100)
    return () => window.clearTimeout(timer)
  }, [visible, prefersReduced])

  if (prefersReduced) return null

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro-curtain"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -18 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#14243A] px-6"
          role="dialog"
          aria-label="MR Studio intro"
        >
          <button
            type="button"
            onClick={dismiss}
            className="absolute top-6 right-6 rounded-full border border-white/15 bg-[#1D3352]/80 px-4 py-1.5 text-xs font-medium tracking-wide text-[#F7F5EF] transition hover:border-[#F2A64A] hover:text-[#F2A64A]"
          >
            Skip
          </button>

          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center text-center"
          >
            <div className="mb-5 rounded-2xl border border-[#F2A64A]/25 bg-[#14243A] p-4 shadow-2xl shadow-black/40">
              <BrandLogo
                imgClassName="h-20 w-auto object-contain rounded-xl"
                fallbackClassName="h-20 w-24"
              />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.45 }}
              className="text-xl font-extrabold tracking-tight text-[#F7F5EF] sm:text-2xl"
            >
              {SITE.name}
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.32, duration: 0.4 }}
              className="mt-1.5 text-xs font-medium tracking-wide text-[#B8C4D4] sm:text-sm"
            >
              {SITE.tagline}
            </motion.p>

            <motion.div
              className="mt-6 h-[2px] w-36 overflow-hidden rounded-full bg-white/10"
              aria-hidden="true"
            >
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: '0% 50%' }}
                className="h-full w-full bg-[#F2A64A]"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
