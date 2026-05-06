'use client'
import { motion } from 'motion/react'
import Image from 'next/image'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { PRODUCT_CATEGORIES, PRODUCTS_CONTENT, PRODUCTS_PAGE_CONTENT } from '@/constants/content'
import { fadeUp, staggerContainer } from '@/lib/motion'

export function ProductsPage() {
  return (
    <>
      {/* Page hero */}
      <section className="pt-40 pb-16 bg-brand-black">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-3xl flex flex-col gap-6"
          >
            <motion.div variants={fadeUp}>
              <SectionLabel text="Our Products" />
            </motion.div>
            <motion.h1
              variants={fadeUp}
              className="font-display font-bold text-5xl md:text-6xl text-brand-text leading-tight"
            >
              {PRODUCTS_CONTENT.heading}
            </motion.h1>
            <motion.p variants={fadeUp} className="text-brand-text-muted text-base md:text-lg leading-relaxed">
              {PRODUCTS_PAGE_CONTENT.description}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Category cards */}
      <section className="py-12 md:py-20 bg-brand-black border-t border-brand-border/40">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            className="flex flex-col gap-5"
          >
            {PRODUCT_CATEGORIES.map(cat => (
              <motion.a
                key={cat.slug}
                href={`/products/${cat.slug}`}
                variants={fadeUp}
                className="group grid grid-cols-1 md:grid-cols-[280px_1fr] gap-0 bg-brand-surface border border-brand-border/60 rounded-2xl overflow-hidden hover:border-brand-green/25 transition-colors duration-300"
              >
                {/* Thumbnail */}
                <div className="relative aspect-[4/3] md:aspect-auto bg-brand-black border-b md:border-b-0 md:border-r border-brand-border/40">
                  <Image
                    src={cat.images[0]}
                    alt={cat.name}
                    fill
                    className="object-contain p-6"
                    unoptimized
                  />
                </div>

                {/* Text */}
                <div className="flex flex-col justify-between gap-6 p-6 md:p-8">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h2 className="font-display font-bold text-xl text-brand-text group-hover:text-brand-green transition-colors">{cat.name}</h2>
                    </div>
                    <p className="text-brand-text-muted text-sm leading-relaxed max-w-xl">{cat.description}</p>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                    {/* Feature chips */}
                    <div className="flex flex-wrap gap-2">
                      {cat.features.slice(0, 3).map(f => (
                        <span key={f} className="text-[10px] font-mono text-brand-text-dim border border-brand-border/60 px-3 py-1 rounded-full">
                          {f}
                        </span>
                      ))}
                    </div>
                    <span className="shrink-0 flex items-center gap-1.5 text-brand-green text-xs font-mono tracking-wide">
                      View Details
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="group-hover:translate-x-0.5 transition-transform">
                        <path d="M5 12h14M12 5l7 7-7 7"/>
                      </svg>
                    </span>
                  </div>
                </div>
              </motion.a>
            ))}
          </motion.div>

          {/* Enquiry CTA */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-brand-surface border border-brand-green/20 rounded-2xl px-8 py-6"
          >
            <div className="flex-1">
              <p className="text-brand-text font-medium text-base">Need help choosing the right battery?</p>
              <p className="text-brand-text-muted text-sm mt-1">Our team will help you find the perfect fit for your power needs.</p>
            </div>
            <a
              href="/contact"
              className="shrink-0 px-6 py-3 rounded-full border border-brand-green text-brand-green text-sm font-medium hover:bg-brand-green hover:text-brand-black transition-all duration-200"
            >
              Get a Quote
            </a>
          </motion.div>
        </div>
      </section>
    </>
  )
}
