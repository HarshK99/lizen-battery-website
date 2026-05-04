import Image from 'next/image'
import { COMPANY_INFO, FOOTER_NAV } from '@/constants/content'

export function Footer() {
  return (
    <footer id="contact" className="bg-brand-black border-t border-brand-border">
      <div className="max-w-7xl mx-auto px-6 py-16">

        {/* Top grid — logo + nav columns + contact */}
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_2fr] gap-12">

          {/* Brand */}
          <div className="flex flex-col gap-5">
            <Image
              src="/images/logo.png"
              alt="LiZen Energy"
              width={160}
              height={48}
              className="h-10 w-auto object-contain"
            />
            <p className="text-brand-text-dim text-sm leading-relaxed max-w-xs">
              LiFePO₄ lithium battery technology built for reliability, safety, and intelligent power management.
            </p>
            <p className="text-brand-green text-xs font-mono tracking-widest">
              {COMPANY_INFO.tagline}
            </p>
          </div>

          {/* Products links */}
          <div className="flex flex-col gap-4">
            <p className="text-brand-green text-xs uppercase tracking-widest font-mono">Products</p>
            <ul className="flex flex-col gap-3">
              {FOOTER_NAV.products.map(link => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-brand-text-muted hover:text-brand-text text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company links */}
          <div className="flex flex-col gap-4">
            <p className="text-brand-green text-xs uppercase tracking-widest font-mono">Company</p>
            <ul className="flex flex-col gap-3">
              {FOOTER_NAV.company.map(link => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-brand-text-muted hover:text-brand-text text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4">
            <p className="text-brand-green text-xs uppercase tracking-widest font-mono">Contact</p>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <svg className="text-brand-green shrink-0 mt-0.5" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
                <span className="text-brand-text-muted text-sm leading-relaxed">
                  {COMPANY_INFO.address}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="text-brand-green shrink-0" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                </svg>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-brand-text-muted hover:text-brand-text text-sm transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <svg className="text-brand-green shrink-0" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.56 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="text-brand-text-muted hover:text-brand-text text-sm transition-colors"
                >
                  {COMPANY_INFO.phone}
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.googleReview}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-brand-green text-xs font-mono tracking-wide border border-brand-green/30 hover:border-brand-green px-4 py-2 rounded-full transition-colors hover:bg-brand-green/5"
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                  </svg>
                  Leave a Google Review
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-brand-border/40 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-brand-text-dim text-xs">
            © {new Date().getFullYear()} LiZen Energy. Made in India. All rights reserved.
          </p>
          <p className="text-brand-text-dim text-xs">
            HSR Layout, Bengaluru
          </p>
        </div>
      </div>
    </footer>
  )
}
