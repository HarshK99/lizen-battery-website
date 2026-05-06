'use client'
import { motion } from 'framer-motion'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { ABOUT_CONTENT } from '@/constants/content'
import { fadeUp, staggerContainer } from '@/lib/motion'

export function AboutPage() {
  const { vision, mission, beliefs, stats } = ABOUT_CONTENT

  return (
    <>
      {/* Page hero */}
      <section className="pt-40 pb-24 bg-brand-black">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >
            <motion.div variants={fadeUp} className="flex flex-col gap-6">
              <SectionLabel text="About Us" />
              <h1 className="font-display font-bold text-5xl md:text-6xl text-brand-text leading-tight">
                {ABOUT_CONTENT.heading}<br />
                <span className="text-brand-green">{ABOUT_CONTENT.headingAccent}</span>
              </h1>
              <p className="text-brand-text-muted text-base md:text-lg leading-relaxed">
                {ABOUT_CONTENT.body}
              </p>
              <p className="text-brand-text-muted text-base md:text-lg leading-relaxed">
                {ABOUT_CONTENT.body2}
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats
      <section className="py-16 bg-brand-surface border-y border-brand-border/40">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map(stat => (
              <motion.div
                key={stat.label}
                variants={fadeUp}
                className="pl-6 py-4 border-l-2 border-brand-green"
              >
                <p className="font-mono text-4xl font-bold text-brand-green">{stat.value}</p>
                <p className="text-xs text-brand-text-muted uppercase tracking-widest mt-2">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section> */}

      {/* Vision & Mission */}
      <section className="py-10 md:py-10 bg-brand-black border-b border-brand-border/40">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {/* Vision */}
            <motion.div
              variants={fadeUp}
              className="flex flex-col gap-5 bg-brand-surface border border-brand-border/60 rounded-2xl p-8 md:p-10"
            >
              <div className="w-10 h-10 rounded-full bg-brand-green/10 border border-brand-green/30 flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-green">
                  <circle cx="12" cy="12" r="3"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
                </svg>
              </div>
              <SectionLabel text={vision.heading} />
              <p className="text-brand-text text-base leading-relaxed">{vision.body}</p>
              <p className="text-brand-text-muted text-base leading-relaxed">{vision.body2}</p>
            </motion.div>

            {/* Mission */}
            <motion.div
              variants={fadeUp}
              className="flex flex-col gap-5 bg-brand-surface border border-brand-green/20 rounded-2xl p-8 md:p-10 shadow-[0_0_60px_rgba(57,255,20,0.04)]"
            >
              <div className="w-10 h-10 rounded-full bg-brand-green/10 border border-brand-green/30 flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-green">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
              </div>
              <SectionLabel text={mission.heading} />
              <p className="text-brand-text text-base leading-relaxed">{mission.body}</p>
              <p className="text-brand-text-muted text-base leading-relaxed">{mission.body2}</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* What We Believe
      <section className="py-24 md:py-32 bg-brand-surface">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="flex flex-col gap-12"
          >
            <motion.div variants={fadeUp} className="flex flex-col gap-4">
              <SectionLabel text="What We Believe" />
              <h2 className="font-display font-bold text-4xl md:text-5xl text-brand-text">
                Our Core Principles
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {beliefs.map((belief, i) => (
                <motion.div
                  key={belief}
                  variants={fadeUp}
                  className="flex items-center gap-4 bg-brand-black border border-brand-border/60 rounded-xl px-6 py-5 hover:border-brand-green/30 transition-colors duration-200"
                >
                  <span className="font-mono text-brand-green text-sm font-bold shrink-0">
                    0{i + 1}
                  </span>
                  <p className="text-brand-text text-base font-medium">{belief}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section> */}
    </>
  )
}
