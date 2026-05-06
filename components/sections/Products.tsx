'use client'
import { motion } from 'motion/react'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { ProductCategoryCard } from '@/components/ui/ProductCategoryCard'
import { PRODUCT_CATEGORIES } from '@/constants/content'
import { staggerContainer } from '@/lib/motion'

const ICONS: Record<string, React.ReactNode> = {
  'ups-batteries': (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><line x1="12" y1="12" x2="12" y2="16"/><line x1="10" y1="14" x2="14" y2="14"/>
    </svg>
  ),
  'ev-batteries': (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v9a2 2 0 0 1-2 2h-2"/><circle cx="9" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>
    </svg>
  ),
  'solar-batteries': (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>
    </svg>
  ),
  'smart-wall-inverter': (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/><path d="M12 8v4M10 10h4"/>
    </svg>
  ),
  'industrial-batteries': (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M2 20h20M4 20V10l4-6h8l4 6v10"/><path d="M10 20v-5a2 2 0 0 1 4 0v5"/>
    </svg>
  ),
  'home-inverter-batteries': (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  ),
}

export function Products() {
  return (
    <section id="products" className="py-24 md:py-32 bg-brand-black border-t border-brand-border/40">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {/* Section header */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <div className="flex flex-col gap-4">
              <SectionLabel text="Our Products" />
              <h2 className="font-display font-bold text-4xl md:text-5xl text-brand-text">
                Power Solutions for<br />Every Application
              </h2>
            </div>
            <a
              href="/products"
              className="self-start md:self-auto shrink-0 text-brand-green text-sm font-mono tracking-wide border border-brand-green/30 hover:border-brand-green px-5 py-2.5 rounded-full transition-colors flex items-center gap-2"
            >
              View All Products
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          </div>

          {/* 3×2 category grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PRODUCT_CATEGORIES.map(cat => (
              <ProductCategoryCard
                key={cat.slug}
                slug={cat.slug}
                name={cat.name}
                tagline={cat.tagline}
                features={cat.features}
                icon={ICONS[cat.slug]}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
