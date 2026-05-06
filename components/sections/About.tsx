'use client'
import { motion } from 'framer-motion'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { BRAND_INTRO } from '@/constants/content'
import { fadeUp, staggerContainer } from '@/lib/motion'

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-brand-black border-t border-brand-border/40">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="max-w-3xl"
        >
          <motion.div variants={fadeUp} className="flex flex-col gap-6">
            <SectionLabel text="About Lizen Energy" />
            <h2 className="font-display font-bold text-4xl md:text-5xl text-brand-text leading-tight">
              {BRAND_INTRO.heading}<br />
              <span className="text-brand-green">{BRAND_INTRO.headingAccent}</span>
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed">
              {BRAND_INTRO.body}
            </p>
            <p className="text-brand-text-muted text-base leading-relaxed">
              {BRAND_INTRO.body2}
            </p>
            <a
              href="/about"
              className="inline-flex items-center gap-2 text-brand-green text-sm font-medium w-fit hover:gap-3 transition-all duration-200"
            >
              Learn more about us
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
