import { motion } from 'motion/react'
import { fadeUp } from '@/lib/motion'

interface ProductCategoryCardProps {
  slug: string
  name: string
  tagline: string
  features: string[]
  icon: React.ReactNode
}

export function ProductCategoryCard({ slug, name, tagline, features, icon }: ProductCategoryCardProps) {
  return (
    <motion.a
      href={`/products/${slug}`}
      variants={fadeUp}
      className="group flex flex-col gap-4 bg-brand-surface border border-brand-border rounded-2xl p-6 hover:border-brand-green/30 hover:shadow-[0_0_30px_rgba(57,255,20,0.06)] transition-all duration-300"
    >
      <div className="w-11 h-11 rounded-xl bg-brand-black border border-brand-border flex items-center justify-center text-brand-green group-hover:border-brand-green/40 transition-colors">
        {icon}
      </div>

      <div className="flex flex-col gap-1">
        <h3 className="font-display font-semibold text-base text-brand-text group-hover:text-brand-green transition-colors">
          {name}
        </h3>
        <p className="text-brand-text-muted text-sm leading-relaxed">{tagline}</p>
      </div>

      <ul className="flex flex-col gap-1.5 mt-auto">
        {features.slice(0, 3).map(f => (
          <li key={f} className="flex items-start gap-2 text-brand-text-dim text-xs">
            <span className="text-brand-green mt-0.5 shrink-0">›</span>
            {f}
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-1 text-brand-green text-xs font-mono tracking-wide mt-1">
        <span>Explore</span>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="group-hover:translate-x-0.5 transition-transform">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      </div>
    </motion.a>
  )
}
