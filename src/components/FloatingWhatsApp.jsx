import { motion, useReducedMotion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { buildWhatsAppUrl } from '../config/site'

export default function FloatingWhatsApp() {
  const prefersReduced = useReducedMotion()
  const waUrl = buildWhatsAppUrl(
    'Hi MR Studio! I want to inquire about building a website for my business.'
  )

  return (
    <div className="fixed right-5 bottom-5 z-40 sm:right-6 sm:bottom-6">
      {!prefersReduced && (
        <motion.span
          aria-hidden="true"
          animate={{ scale: [1, 1.38], opacity: [0.45, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
          className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]"
        />
      )}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with MR Studio on WhatsApp"
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-[#0D2114] shadow-xl shadow-black/40 transition hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2A64A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#14243A]"
      >
        <MessageCircle className="h-6 w-6 fill-current" />
      </a>
    </div>
  )
}
