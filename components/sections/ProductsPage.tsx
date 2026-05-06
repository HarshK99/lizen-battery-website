'use client'
import { motion } from 'framer-motion'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { PRODUCTS_CONTENT, PRODUCTS_PAGE_CONTENT, PRODUCT_SERIES } from '@/constants/content'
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
              {PRODUCTS_PAGE_CONTENT.description}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Series cards */}
      <section className="py-16 md:py-24 bg-brand-black border-t border-brand-border/40">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="flex flex-col gap-6"
          >
            {PRODUCT_SERIES.map(series => (
              <motion.div
                key={series.id}
                variants={fadeUp}
                className="bg-brand-surface border border-brand-border/60 rounded-2xl p-6 md:p-8 hover:border-brand-green/20 transition-colors duration-300"
              >
                <div className="flex flex-col md:flex-row md:items-start gap-6 md:gap-10">

                  {/* Left — info */}
                  <div className="flex-1 flex flex-col gap-4">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h2 className="font-display font-bold text-2xl text-brand-text">{series.name}</h2>
                      <span className="text-brand-green text-[10px] font-mono font-bold uppercase tracking-widest border border-brand-green/40 px-3 py-1 rounded-full">
                        {series.badge}
                      </span>
                    </div>
                    <p className="text-brand-text-dim text-xs uppercase tracking-widest">
                      Best for: <span className="text-brand-text-muted normal-case tracking-normal">{series.bestFor}</span>
                    </p>
                    <p className="text-brand-text-muted text-sm leading-relaxed max-w-lg">{series.overview}</p>
                  </div>

                  {/* Right — variants table */}
                  <div className="shrink-0 w-full md:w-auto md:min-w-[320px]">
                    <div className="rounded-xl overflow-hidden border border-brand-border/40">
                      {/* Table header */}
                      <div className="grid grid-cols-[1fr_auto] bg-brand-black/60 px-4 py-2 border-b border-brand-border/40">
                        <span className="text-brand-text-dim text-[10px] uppercase tracking-widest">Model / Capacity</span>
                        <span className="text-brand-text-dim text-[10px] uppercase tracking-widest">MRP</span>
                      </div>
                      {/* Rows */}
                      {series.variants.map((v, i) => (
                        <div
                          key={v.model}
                          className={`grid grid-cols-[1fr_auto] items-center px-4 py-3 gap-4 ${i < series.variants.length - 1 ? 'border-b border-brand-border/30' : ''}`}
                        >
                          <div>
                            <p className="text-brand-text text-sm font-medium">{v.capacity}</p>
                            <p className="text-brand-text-dim text-[10px] font-mono mt-0.5">{v.model}</p>
                          </div>
                          <span className="text-brand-green font-mono text-sm font-bold whitespace-nowrap">{v.mrp}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </motion.div>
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
