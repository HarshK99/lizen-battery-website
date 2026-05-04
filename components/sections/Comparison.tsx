'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { COMPARISON } from '@/constants/content'
import { fadeUp, staggerContainer } from '@/lib/motion'

export function Comparison() {
  return (
    <section id="why-lithium" className="py-24 md:py-32 bg-brand-black border-t border-brand-border/40">
      <div className="max-w-6xl mx-auto px-6">

        {/* Section header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="flex flex-col gap-4 mb-16"
        >
          <SectionLabel text="Why Lithium" />
          <h2 className="font-display font-bold text-4xl md:text-5xl text-brand-text">
            The Difference Is Clear
          </h2>
          <p className="text-brand-text-muted text-base max-w-xl leading-relaxed">
            Side by side, the numbers tell the whole story. LiFePO₄ lithium isn't an upgrade — it's a different category.
          </p>
        </motion.div>

        {/* Comparison layout */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 md:grid-cols-[1fr_72px_1fr] md:items-center gap-6 md:gap-0"
        >

          {/* ── Conventional Battery card ── */}
          <motion.div
            variants={fadeUp}
            className="bg-brand-surface border border-brand-border rounded-2xl overflow-hidden"
          >
            {/* Image */}
            <div className="relative h-48 bg-brand-black/60 border-b border-brand-border overflow-hidden">
              <Image
                src="/images/battery-conventional.png"
                alt="Conventional Lead-Acid Battery"
                fill
                className="object-cover opacity-60"
              />
            </div>

            {/* Card title */}
            <div className="px-8 py-5 border-b border-brand-border/50">
              <h3 className="font-display font-bold text-lg text-brand-text-muted">
                Conventional Battery
              </h3>
              <p className="text-brand-text-dim text-xs mt-0.5 tracking-wide">Lead-Acid / VRLA</p>
            </div>

            {/* Metric rows */}
            <ul className="divide-y divide-brand-border/30">
              {COMPARISON.map(item => (
                <li key={item.metric} className="flex items-start gap-3 px-8 py-4">
                  <span className="text-red-400/50 text-base leading-none mt-0.5 shrink-0">✗</span>
                  <div>
                    <p className="text-brand-text-dim text-[10px] uppercase tracking-widest mb-0.5">
                      {item.metric}
                    </p>
                    <p className="text-brand-text-muted text-sm">{item.conventional}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* ── VS divider ── */}
          <motion.div
            variants={fadeUp}
            className="flex md:flex-col items-center justify-center gap-3"
          >
            <div className="h-px w-16 md:hidden bg-brand-border/40" />
            <span className="font-display font-black text-brand-text-dim text-sm tracking-[0.25em]">VS</span>
            <div className="h-px w-16 md:hidden bg-brand-border/40" />
          </motion.div>

          {/* ── LiZen Lithium card ── */}
          <motion.div
            variants={fadeUp}
            className="relative bg-brand-surface border border-brand-green/40 rounded-2xl overflow-hidden shadow-[0_0_60px_rgba(57,255,20,0.08)]"
          >
            {/* BEST CHOICE badge */}
            <span className="absolute top-4 right-4 z-10 bg-brand-green text-brand-black text-[10px] font-mono font-bold px-3 py-1 rounded-full tracking-widest">
              BEST CHOICE
            </span>

            {/* Image — glowing */}
            <div className="relative h-48 bg-brand-black/60 border-b border-brand-green/20 overflow-hidden">
              <div className="absolute inset-0 battery-glow opacity-50 z-10 pointer-events-none" />
              <Image
                src="/images/battery-lithium.png"
                alt="LiZen Lithium LiFePO4 Battery"
                fill
                className="object-cover"
              />
            </div>

            {/* Card title */}
            <div className="px-8 py-5 border-b border-brand-green/20">
              <h3 className="font-display font-bold text-lg text-brand-green">
                LiZen Lithium
              </h3>
              <p className="text-brand-green-dim text-xs mt-0.5 tracking-wide">LiFePO₄ Technology</p>
            </div>

            {/* Metric rows */}
            <ul className="divide-y divide-brand-green/10">
              {COMPARISON.map(item => (
                <li key={item.metric} className="flex items-start gap-3 px-8 py-4">
                  <span className="text-brand-green text-base leading-none mt-0.5 shrink-0">✓</span>
                  <div>
                    <p className="text-brand-text-dim text-[10px] uppercase tracking-widest mb-0.5">
                      {item.metric}
                    </p>
                    <p className="text-brand-text text-sm font-medium">{item.lithium}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

        </motion.div>
      </div>
    </section>
  )
}
