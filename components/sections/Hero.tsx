'use client'
import { useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { TypewriterText } from '@/components/ui/TypewriterText'
import { Button } from '@/components/ui/Button'
import { HERO_CONTENT } from '@/constants/content'
import { fadeUp } from '@/lib/motion'

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const textOpacity       = useTransform(scrollYProgress, [0, 0.32], [1, 0])
  const textY             = useTransform(scrollYProgress, [0, 0.32], [0, -30])
  const batteryY          = useTransform(scrollYProgress, [0, 0.48, 1], [0, -400, -950])
  const glowOpacity       = useTransform(scrollYProgress, [0, 0.35, 0.85], [0.6, 1, 0])
  const scrollHintOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0])

  return (
    <section ref={heroRef} className="relative h-[220vh]">
      <div className="sticky top-0 h-screen bg-brand-black overflow-hidden flex flex-col items-center justify-center px-6">

        {/* Background energy lines */}
        <svg
          className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
          aria-hidden
        >
          <path
            d="M 0 400 Q 200 300 400 450 T 800 380"
            stroke="#39FF14" strokeWidth="1.5" fill="none" strokeDasharray="8 6"
            style={{ animation: 'dash 6s linear infinite' }}
          />
          <path
            d="M 600 200 Q 750 350 900 250 T 1200 300"
            stroke="#00D4FF" strokeWidth="1" fill="none" strokeDasharray="6 8"
            style={{ animation: 'dash 8s linear infinite reverse' }}
          />
        </svg>

        {/* Text group — fades out on scroll */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          style={{ opacity: textOpacity, y: textY }}
          className="relative z-10 flex flex-col items-center text-center max-w-4xl"
        >
          <TypewriterText
            phrases={HERO_CONTENT.typewriterPhrases}
            className="font-display font-black text-5xl md:text-7xl text-brand-text text-glow"
          />
          <p className="mt-6 text-brand-text-muted text-lg md:text-xl max-w-2xl leading-relaxed font-sans">
            {HERO_CONTENT.subtitle}
          </p>
          <div className="mt-8 flex items-center gap-4 flex-wrap justify-center">
            <Button label={HERO_CONTENT.ctaPrimary} variant="primary" />
            <Button label={HERO_CONTENT.ctaSecondary} variant="secondary" />
          </div>
        </motion.div>

        {/* Hero image — absolute so it doesn't push text; rises up on scroll */}
        <motion.div
          style={{ y: batteryY }}
          className="absolute bottom-[-120px] left-1/2 -translate-x-1/2 z-20 will-change-transform"
        >
          <motion.div
            style={{ opacity: glowOpacity }}
            className="absolute inset-0 scale-150 battery-glow pointer-events-none"
          />
          <Image
            src="/images/hero_image_lizen.png"
            alt="LiZen Energy Battery"
            width={800}
            height={600}
            className="relative z-10 w-full max-w-[520px] h-auto object-contain drop-shadow-[0_0_40px_rgba(57,255,20,0.25)]"
            priority
          />
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ opacity: scrollHintOpacity }}
          className="absolute bottom-8 text-brand-text-dim text-xs tracking-widest flex flex-col items-center gap-2"
        >
          <span>SCROLL</span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M8 3v10M3 9l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </motion.div>
      </div>
    </section>
  )
}
