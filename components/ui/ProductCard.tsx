'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { fadeUp } from '@/lib/motion'

interface ProductCardProps {
  name: string
  tagline: string
  capacity: string
  highlights: string[]
  image: string
  className?: string
}

export function ProductCard({ name, tagline, capacity, highlights, image, className }: ProductCardProps) {
  return (
    <motion.div
      variants={fadeUp}
      className={cn(
        'group bg-brand-surface border border-brand-border rounded-2xl overflow-hidden',
        'hover:border-brand-green transition-all duration-300',
        'hover:shadow-[0_0_30px_rgba(57,255,20,0.08)]',
        className
      )}
    >
      {/* Product image */}
      <div className="relative w-full h-52 bg-brand-surface-high overflow-hidden border-b border-brand-border">
        <div className="absolute inset-0 battery-glow opacity-0 group-hover:opacity-40 transition-opacity duration-300" />
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Card body */}
      <div className="p-8">
        <div className="flex items-start justify-between mb-3">
          <h3 className="font-display font-bold text-xl text-brand-text group-hover:text-brand-green transition-colors duration-300">
            {name}
          </h3>
          <span className="font-mono text-brand-green text-lg font-bold shrink-0 ml-4">
            {capacity}
          </span>
        </div>
        <p className="text-brand-text-muted text-sm leading-relaxed mb-6">{tagline}</p>
        <ul className="space-y-2">
          {highlights.map(h => (
            <li key={h} className="text-brand-text-dim text-xs flex items-start gap-2">
              <span className="text-brand-green mt-0.5 shrink-0">—</span>
              {h}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}
