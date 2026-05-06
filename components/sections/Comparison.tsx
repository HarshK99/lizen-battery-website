'use client'
import { motion } from 'motion/react'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { COMPARISON, WHY_LITHIUM_CONTENT } from '@/constants/content'
import { fadeUp, staggerContainer } from '@/lib/motion'

export function Comparison() {
  const wl = WHY_LITHIUM_CONTENT

  return (
    <section id="why-lithium" className="py-20 md:py-28 bg-brand-black border-t border-brand-border/40">
      <div className="max-w-5xl mx-auto px-6">

        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="flex flex-col gap-4 mb-10"
        >
          <motion.div variants={fadeUp}>
            <SectionLabel text="Why Lithium" />
          </motion.div>
          <motion.h2 variants={fadeUp} className="font-display font-bold text-4xl md:text-5xl text-brand-text">
            {wl.heading}{' '}
            <span className="text-brand-green">{wl.headingAccent}</span>
          </motion.h2>
        </motion.div>

        {/* ── MOBILE layout ── */}
        <div className="md:hidden flex flex-col gap-1">
          {/* Column headers */}
          <div className="grid grid-cols-2 gap-2 mb-3">
            <div className="bg-brand-surface border border-brand-border/50 rounded-xl px-3 py-2.5 text-center">
              <p className="text-brand-text-muted text-xs font-medium">{wl.conventional}</p>
              <p className="text-brand-text-dim text-[9px] uppercase tracking-widest mt-0.5">{wl.conventionalSub}</p>
            </div>
            <div className="bg-brand-green/5 border border-brand-green/25 rounded-xl px-3 py-2.5 text-center">
              <p className="text-brand-green text-xs font-medium">{wl.lizen}</p>
              <p className="text-[9px] uppercase tracking-widest mt-0.5 text-brand-green/70">{wl.lizenSub}</p>
            </div>
          </div>

          {COMPARISON.map(item => (
            <div key={item.metric} className="flex flex-col gap-1.5 py-3 border-t border-brand-border/30 first:border-t-0">
              <p className="text-brand-text-dim text-[10px] uppercase tracking-widest">{item.metric}</p>
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-brand-surface/40 border border-brand-border/40 rounded-xl px-3 py-2.5 flex items-start gap-2">
                  <span className="text-red-400/70 text-sm shrink-0 mt-0.5">✗</span>
                  <span className="text-brand-text-muted text-xs leading-snug">{item.conventional}</span>
                </div>
                <div className="bg-brand-green/5 border border-brand-green/20 rounded-xl px-3 py-2.5 flex items-start gap-2">
                  <span className="text-brand-green text-sm shrink-0 mt-0.5">✓</span>
                  <span className="text-brand-text text-xs font-medium leading-snug">{item.lithium}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── DESKTOP layout ── */}
        <div className="hidden md:block">
          {/* Column headers */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="grid grid-cols-[1fr_1fr_1fr] mb-0"
          >
            <div className="px-4 py-3" />
            <div className="px-4 py-3 bg-brand-surface border border-brand-border/50 border-b-0 rounded-tl-xl text-center">
              <p className="text-brand-text-muted text-xs font-medium">{wl.conventional}</p>
              <p className="text-brand-text-dim text-[10px] uppercase tracking-widest mt-0.5">{wl.conventionalSub}</p>
            </div>
            <div className="px-4 py-3 bg-brand-green/5 border border-brand-green/25 border-b-0 rounded-tr-xl text-center">
              <p className="text-brand-green text-xs font-medium">{wl.lizen}</p>
              <p className="text-brand-green-dim text-[10px] uppercase tracking-widest mt-0.5">{wl.lizenSub}</p>
            </div>
          </motion.div>

          {/* Rows */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            {COMPARISON.map((item, i) => {
              const isLast = i === COMPARISON.length - 1
              return (
                <motion.div
                  key={item.metric}
                  variants={fadeUp}
                  className="grid grid-cols-[1fr_1fr_1fr]"
                >
                  <div className={`px-4 py-3 border border-brand-border/30 border-r-0 bg-brand-black flex items-center ${isLast ? 'rounded-bl-xl' : ''}`}>
                    <span className="text-brand-text-dim text-xs uppercase tracking-wider">{item.metric}</span>
                  </div>
                  <div className="px-4 py-3 border border-brand-border/40 bg-brand-surface/40 flex items-center gap-2">
                    <span className="text-red-400/60 text-sm shrink-0">✗</span>
                    <span className="text-brand-text-muted text-sm">{item.conventional}</span>
                  </div>
                  <div className={`px-4 py-3 border border-brand-green/20 bg-brand-green/5 flex items-center gap-2 ${isLast ? 'rounded-br-xl' : ''}`}>
                    <span className="text-brand-green text-sm shrink-0">✓</span>
                    <span className="text-brand-text text-sm font-medium">{item.lithium}</span>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>

        {/* Bottom pills */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="mt-8 flex flex-wrap gap-3"
        >
          {wl.differences.map(d => (
            <div
              key={d}
              className="flex items-center gap-2 bg-brand-surface border border-brand-border/40 rounded-full px-4 py-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-brand-green shrink-0" />
              <span className="text-brand-text-muted text-sm">{d}</span>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
