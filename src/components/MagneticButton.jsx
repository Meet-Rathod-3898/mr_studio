import { useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

export default function MagneticButton({
  children,
  className = '',
  strength = 0.22,
  ...props
}) {
  const ref = useRef(null)
  const prefersReduced = useReducedMotion()
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, { stiffness: 260, damping: 18, mass: 0.4 })
  const y = useSpring(rawY, { stiffness: 260, damping: 18, mass: 0.4 })

  const handleMove = (event) => {
    if (prefersReduced || !ref.current) return
    if (event.pointerType === 'touch') return
    const rect = ref.current.getBoundingClientRect()
    const offsetX = event.clientX - (rect.left + rect.width / 2)
    const offsetY = event.clientY - (rect.top + rect.height / 2)
    rawX.set(offsetX * strength)
    rawY.set(offsetY * strength)
  }

  const handleLeave = () => {
    rawX.set(0)
    rawY.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ x, y }}
      className={`inline-flex ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  )
}
