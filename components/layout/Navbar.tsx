'use client'
import { useState, useEffect } from 'react'
import Image from 'next/image'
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
        <a href="/" aria-label="LiZen Energy home">
          <Image
            src="/images/logo.png"
            alt="LiZen Energy"
            width={200}
            height={60}
            className="h-9 w-auto object-contain"
            priority
          />
        </a>
        <ul className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map(item => (
            <li key={item.href}>
              <a href={item.href} className="text-brand-text-muted hover:text-brand-text text-sm transition-colors">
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
