---
name: lizen-energy-design
description: Design system and component guide for the LiZen Energy lithium battery brand website. Use this skill for EVERY task on this project — hero section, feature cards, specs, testimonials, footer, or any UI component. Triggers whenever the user mentions LiZen, battery landing page, energy website, or asks to build any section or component for this project. Do NOT skip this skill even for small components.
---

# LiZen Energy — Design System & Component Guide

A dark, electric, tech-forward landing page for a lithium battery brand.
Reference brand: LiZen Energy (logo: green bolt through "Z", tagline: "Powering The Future").

---

## 0. HOW TO USE THIS SKILL — READ FIRST

Every decision about colors, fonts, spacing, animation, and component appearance
is already made in this file. Do NOT ask the user about design choices.
Do NOT invent colors or fonts not listed here. Execute directly from this spec.

**When building any component:**
- Colors → Section 2 only. No other colors.
- Fonts → Section 3 only. No other fonts.
- Animation → Section 4 presets only. Import from `@/lib/motion`
- Card pattern → Sections 6A–6D. Match exactly.
- Section layout → Section 7 rules. Always.

---

## 00. HERO SECTION — Execute This When "Build Hero" Is Asked

When asked to build the Hero section, create these files in this order.
All design decisions are already made — just implement them:

### `components/ui/TypewriterText.tsx`
```tsx
'use client'
import { useState, useEffect, useRef } from 'react'

interface TypewriterTextProps {
  phrases: string[]
  className?: string
}

export function TypewriterText({ phrases, className }: TypewriterTextProps) {
  const [displayed, setDisplayed]   = useState('')
  const [phraseIdx, setPhraseIdx]   = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [muted, setMuted]           = useState(false)
  const cursorRef = useRef(true)
  const [showCursor, setShowCursor] = useState(true)

  // Cursor blink
  useEffect(() => {
    const id = setInterval(() => setShowCursor(v => !v), 500)
    return () => clearInterval(id)
  }, [])

  // Typewriter logic
  useEffect(() => {
    const current = phrases[phraseIdx]
    const playSound = () => {
      if (muted) return
      const audio = new Audio('/sounds/zap.mp3')
      audio.volume = 0.06
      audio.play().catch(() => {})
    }

    if (!isDeleting && displayed === current) {
      const pause = setTimeout(() => setIsDeleting(true), 2000)
      return () => clearTimeout(pause)
    }
    if (isDeleting && displayed === '') {
      setIsDeleting(false)
      setPhraseIdx(i => (i + 1) % phrases.length)
      return
    }

    const speed = isDeleting ? 40 : 80
    const id = setTimeout(() => {
      setDisplayed(isDeleting ? current.slice(0, displayed.length - 1) : current.slice(0, displayed.length + 1))
      if (!isDeleting) playSound()
    }, speed)
    return () => clearTimeout(id)
  }, [displayed, isDeleting, phraseIdx, phrases, muted])

  return (
    <div className="relative">
      <span className={className}>
        {displayed}
        <span className={`text-brand-green ${showCursor ? 'opacity-100' : 'opacity-0'} transition-opacity`}>|</span>
      </span>
      <button
        onClick={() => setMuted(m => !m)}
        className="absolute -top-6 right-0 text-brand-textDim hover:text-brand-textMuted text-xs transition-colors"
        aria-label={muted ? 'Unmute sound' : 'Mute sound'}
      >
        {muted ? '🔇' : '🔊'}
      </button>
    </div>
  )
}
```

### `components/ui/Button.tsx`
```tsx
'use client'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import type { ButtonProps } from '@/types'

const variants = {
  primary:   'border border-brand-green text-brand-green hover:bg-brand-green hover:text-brand-black',
  secondary: 'text-brand-textMuted hover:text-brand-blue hover:underline',
  ghost:     'text-brand-textDim hover:text-brand-textMuted',
}

export function Button({ label, variant = 'primary', onClick, className }: ButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      className={cn(
        'px-8 py-3 rounded-full font-sans text-sm font-medium transition-all duration-200 cursor-pointer',
        variants[variant],
        className
      )}
    >
      {label}
    </motion.button>
  )
}
```

### `components/ui/SectionLabel.tsx`
```tsx
import { cn } from '@/lib/utils'

interface SectionLabelProps { text: string; className?: string }

export function SectionLabel({ text, className }: SectionLabelProps) {
  return (
    <span className={cn('text-xs uppercase tracking-[0.3em] text-brand-green', className)}>
      {text}
    </span>
  )
}
```

### `components/layout/Navbar.tsx`
```tsx
'use client'
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/Button'
import { NAV_ITEMS } from '@/constants/content'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-brand-black/80 backdrop-blur-md border-b border-brand-border' : 'bg-transparent'
    }`}>
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <span className="font-display font-black text-xl text-brand-text tracking-wider">
          Li<span className="text-brand-green">⚡</span>Zen
          <span className="text-brand-textDim text-xs font-sans font-normal ml-1 tracking-widest">ENERGY</span>
        </span>
        <ul className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map(item => (
            <li key={item.href}>
              <a href={item.href} className="text-brand-textMuted hover:text-brand-text text-sm transition-colors">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <Button label="Get Quote" variant="primary" className="px-5 py-2 text-xs" />
      </nav>
    </header>
  )
}
```

### `components/sections/Hero.tsx`
```tsx
'use client'
import { motion } from 'framer-motion'
import { TypewriterText } from '@/components/ui/TypewriterText'
import { Button } from '@/components/ui/Button'
import { HERO_CONTENT } from '@/constants/content'
import { fadeUp } from '@/lib/motion'

export function Hero() {
  return (
    <section className="relative min-h-screen bg-brand-black flex flex-col items-center justify-center overflow-hidden px-6 pt-24">

      {/* Background energy lines SVG */}
      <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" aria-hidden>
        <path d="M 0 400 Q 200 300 400 450 T 800 380" stroke="#39FF14" strokeWidth="1.5" fill="none"
          strokeDasharray="8 6" className="animate-[dash_6s_linear_infinite]" />
        <path d="M 600 200 Q 750 350 900 250 T 1200 300" stroke="#00D4FF" strokeWidth="1" fill="none"
          strokeDasharray="6 8" className="animate-[dash_8s_linear_infinite_reverse]" />
      </svg>

      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col items-center text-center max-w-4xl"
      >
        {/* Typewriter headline */}
        <TypewriterText
          phrases={HERO_CONTENT.typewriterPhrases}
          className="font-display font-black text-5xl md:text-7xl text-brand-text text-glow"
        />

        {/* Subtitle */}
        <p className="mt-6 text-brand-textMuted text-lg md:text-xl max-w-2xl leading-relaxed font-sans">
          {HERO_CONTENT.subtitle}
        </p>

        {/* CTA buttons */}
        <div className="mt-8 flex items-center gap-4 flex-wrap justify-center">
          <Button label={HERO_CONTENT.ctaPrimary} variant="primary" />
          <Button label={HERO_CONTENT.ctaSecondary} variant="secondary" />
        </div>

        {/* Battery placeholder with glow */}
        <div className="relative mt-16">
          <div className="absolute inset-0 scale-150 battery-glow pointer-events-none" />
          <div className="relative z-10 w-[500px] max-w-full h-[280px] bg-brand-surface/40 border border-brand-border rounded-3xl flex items-center justify-center">
            <span className="font-mono text-brand-textDim text-sm tracking-widest">[ Battery Image ]</span>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="mt-12 text-brand-textDim text-xs tracking-widest flex flex-col items-center gap-2"
        >
          <span>SCROLL</span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M8 3v10M3 9l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </motion.div>
      </motion.div>
    </section>
  )
}
```

### `app/page.tsx`
```tsx
import { Navbar } from '@/components/layout/Navbar'
import { Hero } from '@/components/sections/Hero'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
    </main>
  )
}
```

### Add to `app/globals.css` — energy line animation:
```css
@keyframes dash {
  to { stroke-dashoffset: -100; }
}
```

### Then run:
```bash
npm run build
```
Fix all errors. Do not stop until build passes.

---

## 1. Design Philosophy

**Aesthetic direction:** Dark industrial-tech with neon energy. Think: a battery charging at midnight. Controlled power. Clean edges with electric glow.

**Tone:** Confident. Premium. Scientific but approachable. Not playful — serious tech that also looks beautiful.

**One thing users remember:** The glowing battery hero with energy lines radiating outward, like the product itself is alive.

---

## 2. Color Tokens

Define these in `tailwind.config.js` under `theme.extend.colors`:

```js
colors: {
  brand: {
    black:      '#050A0E',   // page background — near black with blue tint
    surface:    '#0C1419',   // card backgrounds
    surfaceHigh:'#111D24',   // elevated card / hover state
    border:     '#1A2E38',   // subtle borders
    green:      '#39FF14',   // primary neon green (brand accent)
    greenDim:   '#22C55E',   // softer green for body text accents
    greenGlow:  'rgba(57,255,20,0.15)',  // glow overlay
    blue:       '#00D4FF',   // secondary electric blue
    blueGlow:   'rgba(0,212,255,0.12)', // blue glow overlay
    text:       '#E8F4F8',   // primary text (near white, cool tint)
    textMuted:  '#6B8A96',   // secondary text
    textDim:    '#3D5A66',   // disabled / placeholder
  }
}
```

**Usage rules:**
- Background: always `brand.black`
- Cards: `brand.surface` with `brand.border` border
- Primary CTA: `brand.green` text or border, never full green fill on large areas
- Accents: alternate green and blue — never use both at same weight in one component
- White text: never pure `#FFFFFF` — use `brand.text`

---

## 3. Typography

Loaded via `next/font/google` in `layout.tsx`. **To change the font site-wide, update only `layout.tsx`** — both `--font-display` and `--font-sans` reference the same `--font-nunito` CSS variable.

```ts
// Fonts
display: 'Nunito'         // headings — rounded geometric, similar to Gilroy. Google Font.
body:    'Nunito'          // body text — same family, consistent and modern
mono:    'JetBrains Mono'  // specs, numbers, technical data
```

**Scale rules:**
- Hero H1: `text-6xl md:text-8xl font-black` (Nunito 900)
- Section H2: `text-4xl md:text-5xl font-bold` (Nunito 700)
- Card title: `text-xl font-semibold` (Nunito 600)
- Body: `text-base leading-relaxed` (Nunito 400)
- Specs/numbers: `font-mono` (JetBrains Mono) — always use for numbers like "4000 cycles", "98%"
- Letter spacing on display: `tracking-wider` or `tracking-widest`

---

## 4. Animation Library

Use **Framer Motion** for all animations:

```bash
npm install framer-motion
```

**Standard motion presets — reuse these across all components:**

```ts
// Fade up on scroll (use for section entrances)
export const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
}

// Stagger children (use for card grids)
export const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } }
}

// Glow pulse (use on accent elements)
export const glowPulse = {
  animate: {
    boxShadow: [
      '0 0 20px rgba(57,255,20,0.3)',
      '0 0 40px rgba(57,255,20,0.6)',
      '0 0 20px rgba(57,255,20,0.3)',
    ],
    transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' }
  }
}
```

**Rules:**
- All sections use `fadeUp` with `viewport={{ once: true, margin: '-100px' }}`
- Card grids always use `staggerContainer` + `fadeUp` on each card
- No animation runs on first paint — always scroll-triggered
- Max animation duration: 0.8s. Never use bounce easing.

---

## 5. Hero Section

**Layout:** Full viewport height. Black background. Battery image centered. Text above.

**Structure:**
```
[Navbar]
[Hero]
  ├── Typewriter headline (top center)
  ├── Subtitle (below headline)
  ├── CTA buttons (below subtitle)
  ├── Battery image (center, large)
  │     └── Radial glow behind image
  └── Energy line SVG animation (behind battery)
```

**Typewriter component rules:**
- Library: build with `useEffect` + `useState` — no external typewriter lib needed
- Text cycles through: `["Smart Power.", "Zero Compromise.", "Powering The Future."]`
- Speed: 80ms per character, 2000ms pause at end, 40ms backspace
- Cursor: blinking `|` in `brand.green`
- Sound: play a short `zap.mp3` (≤100KB) on each character render
  - Use `new Audio('/sounds/zap.mp3')` — keep volume at `0.08`
  - Only play if user hasn't interacted to mute (add mute toggle)

**Battery glow:**
```css
/* Behind the battery image */
.battery-glow {
  background: radial-gradient(
    ellipse 60% 40% at 50% 60%,
    rgba(57,255,20,0.25) 0%,
    rgba(0,212,255,0.10) 40%,
    transparent 70%
  );
}
```

**Energy lines:** Animated SVG paths in green and blue, `opacity-30`, `stroke-dasharray` animation to simulate electricity flowing.

**CTA Buttons:**
- Primary: outlined green — `border border-brand-green text-brand-green` + hover fills green with black text
- Secondary: ghost — `text-brand-textMuted` + hover underline in blue

---

## 6. Card Components

### 6A. Feature Card (3-column grid)

Used in: Features / Why LiZen section.

```
┌─────────────────────────┐
│  [Icon — neon green]    │
│                         │
│  Card Title             │
│  Body text describing   │
│  the feature in 2 lines │
└─────────────────────────┘
```

**Styling:**
- Background: `bg-brand-surface`
- Border: `border border-brand-border`
- Border radius: `rounded-2xl`
- Padding: `p-8`
- Hover: border transitions to `border-brand-green` + subtle `shadow-[0_0_30px_rgba(57,255,20,0.1)]`
- Icon: 48×48px, rendered in green — use Lucide React icons
- Transition: `transition-all duration-300`

**Motion:** `fadeUp` with stagger from `staggerContainer`

---

### 6B. Spec Card (used in Product Specs section)

Large number / stat with label. 4-column grid on desktop.

```
┌───────────────┐
│   4000+       │  ← JetBrains Mono, text-5xl, brand.green
│   Cycle Life  │  ← DM Sans, textMuted
└───────────────┘
```

**Styling:**
- Background: transparent with `border-l-2 border-brand-green`
- Padding: `pl-6 py-4`
- Number: `font-mono text-5xl font-bold text-brand-green`
- Label: `text-sm text-brand-textMuted uppercase tracking-widest mt-1`
- No box — pure left-border style for clean data feel

---

### 6C. Glassmorphism Card (used for testimonials / highlight callouts)

```
┌─────────────────────────────────┐  ← frosted glass look
│  "Best battery we've ever       │
│   used. 2 years, zero issues."  │
│                                 │
│  [Avatar]  Name · Company       │
└─────────────────────────────────┘
```

**Styling:**
```css
background: rgba(12, 20, 25, 0.6);
backdrop-filter: blur(16px);
border: 1px solid rgba(57, 255, 20, 0.15);
border-radius: 1.5rem;
```

Tailwind equivalent:
```
bg-brand-surface/60 backdrop-blur-xl border border-brand-green/15 rounded-3xl p-8
```

- Quote text: `text-brand-text text-lg leading-relaxed`
- Attribution: `text-brand-textMuted text-sm`
- Avatar: 40px circle with green ring `ring-1 ring-brand-green/40`

---

### 6D. Bento Grid Card (optional — for a features highlight block)

Asymmetric grid where one card is 2× wide. Used to break visual monotony.

```
┌─────────────────┬────────┐
│                 │        │
│  Wide card      │ Card 2 │
│  (col-span-2)   │        │
│                 ├────────┤
│                 │ Card 3 │
└─────────────────┴────────┘
```

**Tailwind grid:**
```
grid grid-cols-3 gap-4
[wide card]: col-span-2
```

- Wide card can include a small animated chart or battery diagram
- Same card styling as 6A but with `min-h-[200px]`

---

## 7. Section Structure & Layout Rules

**Every section:**
- `py-24 md:py-32` vertical padding
- `max-w-7xl mx-auto px-6` container
- Section label above H2: `text-xs uppercase tracking-[0.3em] text-brand-green mb-4` (e.g., "WHY LIZEN")
- H2: Orbitron, `text-4xl md:text-5xl font-bold text-brand-text`
- Section divider: never use `<hr>` — use a faint `border-t border-brand-border/40`

**Sections in order:**
1. `Hero` — full viewport
2. `TrustBar` — logo strip / "Trusted by X customers" — `py-8 border-y border-brand-border`
3. `Features` — 3-col feature cards
4. `ProductSpecs` — spec cards + battery diagram or image
5. `HowItWorks` — 3-step timeline, horizontal on desktop
6. `WhyLiZen` — bento grid or glassmorphism callout
7. `Testimonials` — glassmorphism cards, 2-col
8. `CTA Banner` — full-width green glow band, big headline + button
9. `Footer` — dark, minimal, logo + links + contact

---

## 8. How It Works — Timeline Component

Horizontal 3-step flow on desktop, vertical on mobile.

```
[Step 1] ——————— [Step 2] ——————— [Step 3]
Install           Monitor           Rely
```

**Styling:**
- Step number: `font-mono text-brand-green text-xs` circle with `border border-brand-green`
- Connector line: `border-t border-dashed border-brand-border` — animate with `stroke-dashoffset` on scroll
- Step title: `font-semibold text-brand-text`
- Step body: `text-brand-textMuted text-sm`

---

## 9. CTA Banner

Full width section with glow background.

```css
background: linear-gradient(
  135deg,
  rgba(57,255,20,0.08) 0%,
  rgba(0,212,255,0.05) 100%
);
border-top: 1px solid rgba(57,255,20,0.2);
border-bottom: 1px solid rgba(57,255,20,0.2);
```

- Headline: Orbitron, large, centered
- Subtext: DM Sans, `text-brand-textMuted`
- Button: filled green — `bg-brand-green text-brand-black font-bold px-10 py-4 rounded-full`
  - Hover: scale up slightly `hover:scale-105`, stronger glow shadow
  - This is the ONLY place a full green fill button is used

---

## 10. Navbar

Sticky, transparent on top → blurs on scroll.

```
[LiZen Logo]          [Products] [Features] [About] [Contact]    [Get Quote →]
```

**Styling:**
- Default: `bg-transparent`
- On scroll: `bg-brand-black/80 backdrop-blur-md border-b border-brand-border`
- Transition: `transition-all duration-300`
- Logo: SVG, render at 32px height
- Nav links: `text-brand-textMuted hover:text-brand-text text-sm`
- CTA: outlined green button, small — `border border-brand-green text-brand-green px-4 py-2 rounded-full text-sm`

---

## 11. Footer

```
[LiZen Logo + tagline]    [Links col]    [Links col]    [Contact]

© 2024 LiZen Energy. Made in India.          [Phone] [Email]
```

**Styling:**
- Background: `bg-brand-black border-t border-brand-border`
- Padding: `py-16`
- Logo tagline: `text-brand-textDim text-xs`
- Link headers: `text-brand-green text-xs uppercase tracking-widest`
- Links: `text-brand-textMuted hover:text-brand-text text-sm`
- Bottom bar: `border-t border-brand-border/40 mt-12 pt-8 text-brand-textDim text-xs`

---

## 12. Utility Patterns

**Neon text glow (use sparingly — only on key words):**
```css
text-shadow: 0 0 20px rgba(57,255,20,0.8);
```
Tailwind plugin or inline style. Apply to: hero H1 accent word, stat numbers.

**Section entrance — always use this wrapper:**
```tsx
<motion.div
  variants={fadeUp}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, margin: '-80px' }}
>
```

**Image with glow:**
```tsx
<div className="relative">
  <div className="absolute inset-0 battery-glow" />
  <Image src="/battery.png" ... className="relative z-10" />
</div>
```

**No-scroll-jank rule:** All `backdrop-blur` elements must have `will-change: transform` or be wrapped in a separate stacking context.

---

## 13. Files to Create on Project Init

```
/public
  /sounds/zap.mp3          ← short electric zap, <100KB
  /images/battery.png      ← transparent bg product image
  /images/logo.svg         ← brand logo SVG

/src
  /components
    /ui
      TypewriterText.tsx   ← typewriter + sound component
      GlowCard.tsx         ← reusable glassmorphism card
      FeatureCard.tsx      ← standard feature card (6A)
      SpecStat.tsx         ← spec left-border card (6B)
      SectionLabel.tsx     ← small green uppercase label
    /sections
      Hero.tsx
      TrustBar.tsx
      Features.tsx
      ProductSpecs.tsx
      HowItWorks.tsx
      Testimonials.tsx
      CTABanner.tsx
      Footer.tsx
  /lib
    /motion.ts             ← all motion variants (fadeUp, stagger, etc.)
  /styles
    globals.css            ← CSS variables, battery-glow class, text-shadow utilities
```

---

## 14. What Goes in Skill vs Prompt

| Decision | Here (Skill) | In Prompt |
|---|---|---|
| Color palette | ✅ | |
| Font choices | ✅ | |
| Card component patterns | ✅ | |
| Animation library + presets | ✅ | |
| Section order | ✅ | |
| Glow effects CSS | ✅ | |
| Typewriter behavior | ✅ | |
| Sound on keystroke | ✅ | |
| Actual headline copy | | ✅ |
| Specific product model details | | ✅ |
| Page-specific layout tweaks | | ✅ |
| Number of cards in a grid | | ✅ |
| Real images/assets provided | | ✅ |
