---
name: nextjs-coding-standards
description: Coding structure, component architecture, and deployment standards for Next.js projects hosted on Hostinger shared hosting. Use this skill for EVERY task in any Next.js project — creating files, components, pages, configs, or deployment steps. Triggers whenever the user mentions Next.js, creating a component, project structure, building a section, or deploying to Hostinger. Never skip this skill even for small tasks.
---

# Next.js Coding Standards

Standards for building clean, maintainable, deployable Next.js projects.
Deployment target: **Hostinger Shared Hosting** (static export only — no Node.js server).

---

## 0. HOW TO USE THIS SKILL — READ FIRST

When the user says "set up the project" or "build the Hero section" or anything involving
creating files — do NOT ask clarifying questions about structure. The answers are already
in this skill and the lizen-energy-design skill. Execute directly.

**On every task:**
1. Read this skill fully
2. Read lizen-energy-design skill fully
3. Check what files already exist before creating anything
4. Follow folder structure in Section 2 exactly — never improvise locations
5. Run `npm run build` at the end of every task and fix all errors before finishing

**You are done only when:** files are created, imports work, build passes, no TypeScript errors.

---

## 00. PROJECT INIT — Run This On First Prompt

When the user says anything like "set up the project", "start the project", or "build the Hero",
and no project files exist yet — execute ALL of these steps automatically without being asked:

### Install dependencies first:
```bash
npm install framer-motion lucide-react clsx tailwind-merge
npm install -D @types/node
```

### Create these config files:

**`next.config.js`** (replace existing):
```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
}
module.exports = nextConfig
```

**`tailwind.config.js`** (replace existing):
```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          black:       '#050A0E',
          surface:     '#0C1419',
          surfaceHigh: '#111D24',
          border:      '#1A2E38',
          green:       '#39FF14',
          greenDim:    '#22C55E',
          blue:        '#00D4FF',
          text:        '#E8F4F8',
          textMuted:   '#6B8A96',
          textDim:     '#3D5A66',
        },
      },
      fontFamily: {
        display: ['var(--font-orbitron)', 'sans-serif'],
        sans:    ['var(--font-dm-sans)', 'sans-serif'],
        mono:    ['var(--font-jetbrains-mono)', 'monospace'],
      },
    },
  },
  plugins: [],
}
```

**`app/globals.css`** (replace existing):
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    background-color: #050A0E;
    color: #E8F4F8;
  }
}

@layer utilities {
  .battery-glow {
    background: radial-gradient(
      ellipse 60% 40% at 50% 60%,
      rgba(57, 255, 20, 0.25) 0%,
      rgba(0, 212, 255, 0.1) 40%,
      transparent 70%
    );
  }
  .text-glow {
    text-shadow: 0 0 20px rgba(57, 255, 20, 0.8);
  }
  .border-glow-green {
    box-shadow: 0 0 30px rgba(57, 255, 20, 0.1);
  }
}
```

**`app/layout.tsx`**:
```tsx
import type { Metadata } from 'next'
import { Nunito, JetBrains_Mono } from 'next/font/google'
import './globals.css'

// ← Change this one font to update ALL text on the site
const nunito = Nunito({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800', '900'],
  variable: '--font-nunito',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-jetbrains-mono',
})

export const metadata: Metadata = {
  title: 'LiZen Energy — Smart Power. Zero Compromise.',
  description: 'Next generation LiFePO₄ lithium battery technology. Longer life, faster charging, intelligent monitoring.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${nunito.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
```

**`lib/motion.ts`**:
```ts
export const fadeUp = {
  hidden:  { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export const staggerContainer = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.12 } },
}

export const glowPulse = {
  animate: {
    boxShadow: [
      '0 0 20px rgba(57,255,20,0.3)',
      '0 0 40px rgba(57,255,20,0.6)',
      '0 0 20px rgba(57,255,20,0.3)',
    ],
    transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
  },
}
```

**`lib/utils.ts`**:
```ts
import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

**`types/index.ts`**:
```ts
export interface ButtonProps {
  label: string
  variant?: 'primary' | 'secondary' | 'ghost'
  onClick?: () => void
  className?: string
}

export interface NavItem {
  label: string
  href: string
}

export interface FeatureCardProps {
  icon: React.ReactNode
  title: string
  description: string
  className?: string
}

export interface TestimonialData {
  quote: string
  name: string
  company: string
  avatarUrl?: string
}

export interface SpecStatProps {
  value: string
  label: string
  className?: string
}
```

**`constants/content.ts`**:
```ts
export const HERO_CONTENT = {
  typewriterPhrases: ['Smart Power.', 'Zero Compromise.', 'Powering The Future.'],
  subtitle: 'Experience the next generation of energy with LiFePO₄ technology — longer life, faster charging, and intelligent monitoring.',
  ctaPrimary: 'Get a Quote',
  ctaSecondary: 'Explore Features',
}

export const NAV_ITEMS = [
  { label: 'Products',  href: '#products' },
  { label: 'Features',  href: '#features' },
  { label: 'Specs',     href: '#specs' },
  { label: 'Contact',   href: '#contact' },
]

export const FEATURES = [
  { id: 'longevity', icon: 'Shield',  title: 'Long Last Technology',  description: '4000+ charge cycles. Built to outlast conventional batteries by years.' },
  { id: 'power',     icon: 'Zap',     title: 'Smart Lithium Power',   description: 'Intelligent BMS monitors every cell in real time for peak performance.' },
  { id: 'maintenance', icon: 'Wrench', title: 'Zero Maintenance',     description: 'No water topping, no corrosion checks. Install once, rely forever.' },
]

export const SPECS = [
  { value: '4000+', label: 'Cycle Life' },
  { value: '98%',   label: 'Efficiency' },
  { value: '0',     label: 'Maintenance Required' },
  { value: '24/7',  label: 'Smart Monitoring' },
]
```

**`components/ui/index.ts`** (barrel — update as new components are added):
```ts
export * from './Button'
export * from './SectionLabel'
export * from './TypewriterText'
export * from './FeatureCard'
export * from './GlowCard'
export * from './SpecStat'
```

### Create placeholder public folders:
```bash
mkdir -p public/images public/sounds
```

### After all files are created:
```bash
npm run build
```
Fix every error before finishing. Do not stop at "files created" — build must pass.

---

## 1. Core Rule — Everything Is a Component

**No exceptions.**

- Every button, card, input, icon wrapper, section, navbar, footer = its own file
- A page file (`app/page.tsx`) only imports and composes section components — zero JSX logic inside
- If you write the same JSX twice, extract it into a component immediately
- If a component exceeds ~80 lines, split it

**Wrong:**
```tsx
// app/page.tsx
export default function Home() {
  return (
    <main>
      <nav className="flex justify-between p-4">...</nav>  {/* ❌ inline navbar */}
      <button className="bg-green-500 px-4 py-2">Get Quote</button>  {/* ❌ inline button */}
    </main>
  )
}
```

**Right:**
```tsx
// app/page.tsx
import { Navbar } from '@/components/layout/Navbar'
import { Hero } from '@/components/sections/Hero'
import { Features } from '@/components/sections/Features'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Features />
    </main>
  )
}
```

---

## 2. Folder Structure

```
/
├── app/
│   ├── layout.tsx            ← root layout, fonts, metadata
│   ├── page.tsx              ← home page — composes sections only
│   └── globals.css           ← CSS variables, base styles, utilities
│
├── components/
│   ├── ui/                   ← primitive reusable components
│   │   ├── Button.tsx
│   │   ├── Badge.tsx
│   │   ├── SectionLabel.tsx
│   │   ├── FeatureCard.tsx
│   │   ├── GlowCard.tsx
│   │   ├── SpecStat.tsx
│   │   └── index.ts          ← barrel export (export * from './Button' etc.)
│   │
│   ├── sections/             ← full page sections
│   │   ├── Hero.tsx
│   │   ├── TrustBar.tsx
│   │   ├── Features.tsx
│   │   ├── ProductSpecs.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── Testimonials.tsx
│   │   ├── CTABanner.tsx
│   │   └── Footer.tsx
│   │
│   └── layout/               ← structural layout components
│       ├── Navbar.tsx
│       └── PageWrapper.tsx
│
├── lib/
│   ├── motion.ts             ← all Framer Motion variants
│   └── utils.ts              ← cn() helper, shared utilities
│
├── constants/
│   ├── content.ts            ← all text copy, headlines, card data
│   └── nav.ts                ← navigation links
│
├── types/
│   └── index.ts              ← shared TypeScript interfaces
│
├── public/
│   ├── images/               ← all static images
│   ├── sounds/               ← audio files
│   └── fonts/                ← local fonts if any
│
├── next.config.js            ← MUST have static export config (see Section 7)
├── tailwind.config.js        ← design tokens
└── tsconfig.json
```

**Rules:**
- `components/ui/` = things used in 2+ places. Single-use elements belong in their section file
- `components/sections/` = one file per page section, named exactly as the section
- Never nest components folders more than 2 levels deep
- Always create `index.ts` barrel exports in `ui/`

---

## 3. Component File Rules

**One component per file. Always.**

```tsx
// components/ui/Button.tsx

import { motion } from 'framer-motion'

interface ButtonProps {
  label: string
  variant?: 'primary' | 'secondary' | 'ghost'
  onClick?: () => void
  className?: string
}

export function Button({ label, variant = 'primary', onClick, className }: ButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      onClick={onClick}
      className={/* variant styles */}
    >
      {label}
    </motion.button>
  )
}
```

**Rules:**
- Filename = component name, PascalCase (`FeatureCard.tsx` not `feature-card.tsx`)
- Always export as named export, not default export (except `app/page.tsx` and `app/layout.tsx`)
- Every prop has a TypeScript type — no `any`, ever
- Optional props get default values
- `className` prop always accepted for extension flexibility

---

## 4. TypeScript Rules

```ts
// types/index.ts — define shared types here

export interface FeatureCardProps {
  icon: React.ReactNode
  title: string
  description: string
  className?: string
}

export interface NavItem {
  label: string
  href: string
}

export interface TestimonialData {
  quote: string
  name: string
  company: string
  avatarUrl?: string
}
```

**Rules:**
- No `any` — use `unknown` if type is truly unknown, then narrow it
- No implicit `any` — enable `strict: true` in `tsconfig.json`
- Shared types go in `types/index.ts`
- Component-specific types defined at top of their own file
- Arrays typed as `T[]` not `Array<T>`

---

## 5. Content & Copy Rules

**No hardcoded strings in JSX.**

All text content lives in `constants/content.ts`:

```ts
// constants/content.ts

export const HERO_CONTENT = {
  typewriterPhrases: ['Smart Power.', 'Zero Compromise.', 'Powering The Future.'],
  subtitle: 'Experience the next generation of energy with LiFePO₄ technology.',
  ctaPrimary: 'Get a Quote',
  ctaSecondary: 'Learn More',
}

export const FEATURES = [
  {
    id: 'longevity',
    icon: 'Shield',         // Lucide icon name as string
    title: 'Long Last Technology',
    description: '4000+ charge cycles. Built to last longer than conventional batteries.',
  },
  // ...
]

export const SPECS = [
  { value: '4000+', label: 'Cycle Life' },
  { value: '98%',   label: 'Efficiency' },
  { value: '0',     label: 'Maintenance' },
  { value: '24/7',  label: 'Monitoring' },
]
```

**Why:** Claude Code can update copy without touching component files. Clean separation.

---

## 6. Import Rules

**Always use path aliases, never relative `../../` imports.**

`tsconfig.json`:
```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

**Correct:**
```tsx
import { Button } from '@/components/ui'
import { fadeUp } from '@/lib/motion'
import { HERO_CONTENT } from '@/constants/content'
```

**Wrong:**
```tsx
import { Button } from '../../components/ui/Button'  // ❌
```

**Import order in every file:**
1. React / Next.js imports
2. Third-party libraries (framer-motion, lucide-react)
3. Internal components (`@/components/...`)
4. Internal lib/constants/types (`@/lib/...`, `@/constants/...`)
5. Styles (if any)

---

## 7. Hostinger Deployment Config

**Hostinger shared hosting has no Node.js. You MUST use static export.**

### `next.config.js` — required config:

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',        // generates /out folder with static HTML
  trailingSlash: true,     // /about → /about/ → fixes page reload on shared hosting
  images: {
    unoptimized: true,     // next/image optimization requires Node.js — disable it
  },
}

module.exports = nextConfig
```

**Why each option:**
- `output: 'export'` — builds static HTML/CSS/JS into `/out` folder
- `trailingSlash: true` — without this, refreshing `/about` returns 404 on shared hosting
- `images: { unoptimized: true }` — `next/image` optimization needs a server; this disables it but keeps the component usable

### Build & Deploy steps:

```bash
# 1. Build locally
npm run build
# This creates an /out folder

# 2. Open Hostinger File Manager or use FTP (FileZilla)
# 3. Navigate to public_html/
# 4. Upload ALL files and folders from inside /out/
#    (not the /out folder itself — its contents)
# 5. Done — site is live
```

### Features that DO NOT work on static export:

| Feature | Works? | Alternative |
|---|---|---|
| `next/image` auto-optimization | ❌ | Use `unoptimized: true` |
| API Routes (`app/api/`) | ❌ | Use external API or form service |
| Server Actions | ❌ | Use client-side fetch to external API |
| ISR / `revalidate` | ❌ | Rebuild and re-upload to update |
| Middleware | ❌ | Not supported |
| Dynamic routes without `generateStaticParams` | ❌ | Always define `generateStaticParams` |

### Contact form workaround (since API routes don't work):

Use **Web3Forms** (free) or **Formspree** — they accept POST from static sites:

```tsx
// No API route needed — post directly to Web3Forms
const handleSubmit = async (e) => {
  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    body: JSON.stringify({ access_key: 'YOUR_KEY', ...formData }),
    headers: { 'Content-Type': 'application/json' }
  })
}
```

---

## 8. Naming Conventions

| Thing | Convention | Example |
|---|---|---|
| Component files | PascalCase | `FeatureCard.tsx` |
| Page files | lowercase | `page.tsx` |
| Utility files | camelCase | `motion.ts`, `utils.ts` |
| Constants files | camelCase | `content.ts` |
| CSS class names | kebab-case | `battery-glow` |
| TypeScript interfaces | PascalCase + Props suffix for component props | `ButtonProps` |
| Constants values | UPPER_SNAKE_CASE | `HERO_CONTENT` |
| Functions/hooks | camelCase | `useScrolled`, `handleSubmit` |

---

## 9. Reuse Before Create

Before making a new component, always check:

1. Does `components/ui/` already have something similar?
2. Can an existing component accept a `variant` prop instead?
3. Can `className` prop on an existing component handle the style difference?

**Extend via props, not by duplicating files.**

```tsx
// One Button component handles all cases via variant prop
<Button variant="primary" label="Get Quote" />
<Button variant="secondary" label="Learn More" />
<Button variant="ghost" label="Back" />
```

---

## 10. Performance Rules for Static Sites

- All images: use `next/image` with `unoptimized: true` + always provide `width`, `height`, `alt`
- Images below the fold: add `loading="lazy"` explicitly
- Fonts: load via `next/font/google` in `layout.tsx` — never `<link>` in HTML
- No `useEffect` for data that can be in `constants/` — keep data static
- Framer Motion: use `viewport={{ once: true }}` on all scroll animations — never re-animate on scroll back
- Avoid large dependencies — check bundle size with `npm run build` output

---

## 11. Quick Checklist Before Asking Claude Code to Build Anything

Before every prompt, confirm:

- [ ] Am I asking for a new component or editing an existing one?
- [ ] Does a similar component already exist in `components/ui/`?
- [ ] Is the content/copy going into `constants/content.ts`?
- [ ] Does the component accept `className` for flexibility?
- [ ] Are all props typed in TypeScript?
- [ ] Will this work without a Node.js server (static export safe)?

---

## 12. Example Prompt Structure for Claude Code

Always structure prompts like this to get clean output:

```
Using the nextjs-coding-standards and lizen-energy-design skills:

Create the [ComponentName] component.
- Location: components/[ui|sections|layout]/ComponentName.tsx
- Content data from: constants/content.ts (add the data there too)
- Props: [list what props it needs]
- Behavior: [describe interactions]
- Reuse: [mention any existing components to use inside it]
```

Example:
```
Using the nextjs-coding-standards and lizen-energy-design skills:

Create the FeatureCard component.
- Location: components/ui/FeatureCard.tsx
- Content data from: constants/content.ts under FEATURES array
- Props: icon, title, description, className?
- Behavior: fadeUp on scroll, green border glow on hover
- Reuse: SectionLabel for the icon wrapper
```
