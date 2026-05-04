'use client'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import type { ButtonProps } from '@/types'

const variants = {
  primary:   'border border-brand-green text-brand-green hover:bg-brand-green hover:text-brand-black',
  secondary: 'text-brand-text-muted hover:text-brand-blue hover:underline',
  ghost:     'text-brand-text-dim hover:text-brand-text-muted',
}

export function Button({ label, variant = 'primary', onClick, className }: ButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      className={cn(
        'px-8 py-3 rounded-full font-sans text-sm font-medium transition-all duration-200 cursor-pointer',
        variants[variant],
        className
      )}
    >
      {label}
    </motion.button>
  )
}
