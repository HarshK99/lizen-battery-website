'use client'
import { motion } from 'framer-motion'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { ProductCard } from '@/components/ui/ProductCard'
import { PRODUCTS, PRODUCTS_CONTENT } from '@/constants/content'
import { fadeUp, staggerContainer } from '@/lib/motion'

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
          <motion.div variants={fadeUp} className="flex flex-col gap-4 mb-16">
            <SectionLabel text="Our Products" />
            <h2 className="font-display font-bold text-4xl md:text-5xl text-brand-text">
              {PRODUCTS_CONTENT.heading}
            </h2>
            <p className="text-brand-text-muted text-base max-w-xl leading-relaxed">
              {PRODUCTS_CONTENT.subtext}
            </p>
          </motion.div>

          {/* Product cards grid */}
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
  )
}
