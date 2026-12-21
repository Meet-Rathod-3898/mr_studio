import { useRef } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowUpRight, ShieldCheck, Sparkles, Zap } from 'lucide-react'
import BrandLogo from './BrandLogo'
import { SITE } from '../config/site'

export default function HeroTiltCard() {
  const cardRef = useRef(null)
  const prefersReduced = useReducedMotion()

  const mx = useMotionValue(0)
  const my = useMotionValue(0)

  const smoothX = useSpring(mx, { stiffness: 180, damping: 20 })
  const smoothY = useSpring(my, { stiffness: 180, damping: 20 })

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [9, -9])
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10])
  const glareX = useTransform(smoothX, [-0.5, 0.5], ['15%', '85%'])
  const glareY = useTransform(smoothY, [-0.5, 0.5], ['15%', '85%'])
  const glareBg = useMotionTemplate`radial-gradient(280px circle at ${glareX} ${glareY}, rgba(242,166,74,0.16), transparent 65%)`

  const handleMove = (event) => {
    if (prefersReduced || !cardRef.current || event.pointerType === 'touch') return
    const rect = cardRef.current.getBoundingClientRect()
    mx.set((event.clientX - rect.left) / rect.width - 0.5)
    my.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  const handleLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <div style={{ perspective: 1100 }} className="w-full max-w-[440px] mx-auto lg:ml-auto">
      <motion.div
        ref={cardRef}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={
          prefersReduced
            ? undefined
            : { rotateX, rotateY, transformStyle: 'preserve-3d' }
        }
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#14243A] p-6 sm:p-8 shadow-[0_30px_80px_-28px_rgba(6,12,22,0.85)]"
      >
        {/* Soft pointer sheen */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: prefersReduced ? 'none' : glareBg,
          }}
        />

        {/* Top meta row */}
        <div className="relative flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2A64A]">
              Web Design & Apps
            </p>
            <p className="mt-0.5 text-xs text-[#B8C4D4]">Est. India · Direct Founder Build</p>
          </div>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-[#1D3352] text-[#F2A64A]">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>

        {/* Center Logo Showcase */}
        <div
          style={prefersReduced ? undefined : { transform: 'translateZ(26px)' }}
          className="relative my-8 flex flex-col items-center justify-center rounded-2xl border border-white/8 bg-[#142539] px-6 py-10"
        >
          <BrandLogo
            imgClassName="h-28 w-auto object-contain sm:h-32"
            fallbackClassName="h-28 w-36"
            alt="MR Studio geometric emblem"
          />
          <p className="mt-5 text-lg font-extrabold tracking-tight text-[#F7F5EF]">
            {SITE.name}
          </p>
          <p className="mt-1 text-center text-xs text-[#B8C4D4]">
            {SITE.tagline}
          </p>
        </div>

        {/* Compact Capability Strip */}
        <div className="relative grid grid-cols-3 gap-2.5 text-center">
          <div className="rounded-xl border border-white/8 bg-[#1D3352]/80 px-2.5 py-3">
            <Zap className="mx-auto mb-1 h-4 w-4 text-[#F2A64A]" />
            <p className="text-[11px] font-semibold text-[#F7F5EF]">2–7 Days</p>
            <p className="text-[10px] text-[#B8C4D4]">Fast launch</p>
          </div>
          <div className="rounded-xl border border-white/8 bg-[#1D3352]/80 px-2.5 py-3">
            <Sparkles className="mx-auto mb-1 h-4 w-4 text-[#F2A64A]" />
            <p className="text-[11px] font-semibold text-[#F7F5EF]">60fps UI</p>
            <p className="text-[10px] text-[#B8C4D4]">Mobile-first</p>
          </div>
          <div className="rounded-xl border border-white/8 bg-[#1D3352]/80 px-2.5 py-3">
            <ShieldCheck className="mx-auto mb-1 h-4 w-4 text-[#F2A64A]" />
            <p className="text-[11px] font-semibold text-[#F7F5EF]">SSL + WA</p>
            <p className="text-[10px] text-[#B8C4D4]">Ready to sell</p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
