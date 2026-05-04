'use client'
import { motion } from 'framer-motion'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { ProductCard } from '@/components/ui/ProductCard'
import { PRODUCTS, PRODUCTS_CONTENT, PRODUCTS_PAGE_CONTENT, FEATURES } from '@/constants/content'
import { fadeUp, staggerContainer } from '@/lib/motion'

export function ProductsPage() {
  return (
    <>
      {/* Page hero */}
      <section className="pt-40 pb-20 bg-brand-black">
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
              {PRODUCTS_CONTENT.subtext}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Description banner */}
      <section className="py-16 bg-brand-surface border-y border-brand-border/40">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="flex flex-col md:flex-row gap-8 md:gap-16 md:items-center"
          >
            <motion.div variants={fadeUp} className="flex-1">
              <p className="text-brand-green font-mono text-sm font-bold tracking-wider mb-3">
                {PRODUCTS_PAGE_CONTENT.descriptionLabel}
              </p>
              <p className="text-brand-text text-base md:text-lg leading-relaxed">
                {PRODUCTS_PAGE_CONTENT.description}
              </p>
            </motion.div>
            <motion.div variants={fadeUp} className="flex flex-col gap-3 shrink-0">
              {FEATURES.map(f => (
                <div key={f.id} className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-green shrink-0" />
                  <span className="text-brand-text-muted text-sm">{f.title}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Product cards */}
      <section className="py-24 md:py-32 bg-brand-black">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            <motion.div variants={fadeUp} className="flex flex-col gap-4 mb-16">
              <SectionLabel text="Choose Your Battery" />
              <h2 className="font-display font-bold text-4xl md:text-5xl text-brand-text">
                Find the Right Fit
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PRODUCTS.map(product => (
                <ProductCard
                  key={product.id}
                  name={product.name}
                  tagline={product.tagline}
                  capacity={product.capacity}
                  highlights={product.highlights}
                  image={product.image}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
