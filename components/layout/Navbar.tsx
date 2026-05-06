'use client'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import { PRODUCT_CATEGORIES } from '@/constants/content'

const NAV_LINKS_BEFORE = [
  { label: 'About', href: '/about' },
]

const NAV_LINKS_AFTER = [
  { label: 'Why Lithium', href: '/#why-lithium' },
  { label: 'Contact',     href: '/contact' },
]

export function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setMenuOpen(false)

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled || menuOpen
        ? 'bg-brand-black/90 backdrop-blur-md border-b border-brand-border'
        : 'bg-transparent'
    }`}>
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="/" aria-label="LiZen Energy home" onClick={close}>
          <Image
            src="/images/logo.png"
            alt="LiZen Energy"
            width={200}
            height={60}
            className="h-14 w-auto object-contain"
            priority
          />
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS_BEFORE.map(item => (
            <li key={item.href}>
              <a href={item.href} className="text-brand-text-muted hover:text-brand-text text-sm transition-colors">
                {item.label}
              </a>
            </li>
          ))}

          {/* Products with dropdown */}
          <li className="relative group">
            <a
              href="/products"
              className="flex items-center gap-1 text-brand-text-muted hover:text-brand-text text-sm transition-colors"
            >
              Products
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="group-hover:rotate-180 transition-transform duration-200">
                <path d="M6 9l6 6 6-6"/>
              </svg>
            </a>
            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <div className="bg-brand-surface/95 backdrop-blur-md border border-brand-border rounded-2xl p-3 w-64 shadow-xl shadow-black/40">
                <div className="grid grid-cols-1 gap-0.5">
                  {PRODUCT_CATEGORIES.map(cat => (
                    <a
                      key={cat.slug}
                      href={`/products/${cat.slug}`}
                      className="flex flex-col gap-0.5 px-3 py-2.5 rounded-xl hover:bg-brand-surfaceHigh transition-colors group/item"
                    >
                      <span className="text-brand-text text-xs font-medium group-hover/item:text-brand-green transition-colors">{cat.name}</span>
                      <span className="text-brand-text-dim text-[10px] leading-tight line-clamp-1">{cat.tagline}</span>
                    </a>
                  ))}
                  <div className="border-t border-brand-border/40 mt-1 pt-1">
                    <a
                      href="/products"
                      className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-brand-surfaceHigh transition-colors group/all"
                    >
                      <span className="text-brand-green text-xs font-mono">View All Products</span>
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-brand-green group-hover/all:translate-x-0.5 transition-transform">
                        <path d="M5 12h14M12 5l7 7-7 7"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </li>

          {NAV_LINKS_AFTER.map(item => (
            <li key={item.href}>
              <a href={item.href} className="text-brand-text-muted hover:text-brand-text text-sm transition-colors">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a href="/contact" className="hidden md:block">
            <button className="px-5 py-2 text-xs rounded-full border border-brand-green text-brand-green hover:bg-brand-green hover:text-brand-black transition-all duration-200 font-medium cursor-pointer">
              Get Quote
            </button>
          </a>

          {/* Hamburger — mobile only */}
          <button
            onClick={() => setMenuOpen(m => !m)}
            className="md:hidden flex flex-col justify-center gap-[5px] w-9 h-9 p-2"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            <span className={`block h-0.5 bg-brand-text rounded transition-all duration-200 ${menuOpen ? 'rotate-45 translate-y-[7px] w-5' : 'w-5'}`} />
            <span className={`block h-0.5 bg-brand-text rounded transition-all duration-200 ${menuOpen ? 'opacity-0 w-5' : 'w-5'}`} />
            <span className={`block h-0.5 bg-brand-text rounded transition-all duration-200 ${menuOpen ? '-rotate-45 -translate-y-[7px] w-5' : 'w-5'}`} />
          </button>
        </div>
      </nav>

      {/* Mobile menu panel */}
      {menuOpen && (
        <div className="md:hidden border-t border-brand-border/60 bg-brand-black/95 backdrop-blur-md">
          <div className="px-6 py-5 flex flex-col gap-1">
            {NAV_LINKS_BEFORE.map(item => (
              <a
                key={item.href}
                href={item.href}
                onClick={close}
                className="px-3 py-3 text-brand-text-muted hover:text-brand-text text-sm transition-colors rounded-xl hover:bg-brand-surface"
              >
                {item.label}
              </a>
            ))}

            {/* Products sub-section */}
            <div className="flex flex-col gap-0.5">
              <p className="text-brand-text-dim text-[10px] uppercase tracking-widest px-3 pt-3 pb-1 font-mono">Products</p>
              {PRODUCT_CATEGORIES.map(cat => (
                <a
                  key={cat.slug}
                  href={`/products/${cat.slug}`}
                  onClick={close}
                  className="px-3 py-2.5 rounded-xl hover:bg-brand-surface transition-colors flex items-center justify-between group"
                >
                  <span className="text-brand-text-muted text-sm group-hover:text-brand-text transition-colors">{cat.name}</span>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-brand-text-dim">
                    <path d="M9 18l6-6-6-6"/>
                  </svg>
                </a>
              ))}
              <a
                href="/products"
                onClick={close}
                className="px-3 py-2.5 rounded-xl hover:bg-brand-surface transition-colors text-brand-green text-xs font-mono flex items-center gap-1.5"
              >
                View All Products →
              </a>
            </div>

            {NAV_LINKS_AFTER.map(item => (
              <a
                key={item.href}
                href={item.href}
                onClick={close}
                className="px-3 py-3 text-brand-text-muted hover:text-brand-text text-sm transition-colors rounded-xl hover:bg-brand-surface"
              >
                {item.label}
              </a>
            ))}

            <a
              href="/contact"
              onClick={close}
              className="mt-3 px-6 py-3 rounded-full border border-brand-green text-brand-green text-sm font-medium text-center hover:bg-brand-green hover:text-brand-black transition-all duration-200"
            >
              Get Quote
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
