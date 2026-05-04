import type { Variants } from 'framer-motion'

export const fadeUp: Variants = {
  hidden:  { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export const staggerContainer: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.12 } },
}

export const glowPulse = {
  animate: {
    boxShadow: [
      '0 0 20px rgba(57,255,20,0.3)',
      '0 0 40px rgba(57,255,20,0.6)',
      '0 0 20px rgba(57,255,20,0.3)',
    ],
    transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' as const },
  },
}
