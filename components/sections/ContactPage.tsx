'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { CONTACT_CONTENT, COMPANY_INFO } from '@/constants/content'
import { fadeUp, staggerContainer } from '@/lib/motion'

const REQUIREMENT_OPTIONS = [
  'Home Power Backup',
  'Commercial Power Backup',
  'Solar Energy Storage',
  'Industrial Use',
  'Dealership / Partnership',
  'Other',
]

const inputClass = 'w-full bg-brand-black border border-brand-border/60 rounded-xl px-4 py-3 text-brand-text text-sm placeholder:text-brand-text-dim focus:outline-none focus:border-brand-green/60 transition-colors duration-200'

export function ContactPage() {
  const [form, setForm] = useState({
    name: '', phone: '', email: '', city: '', requirement: '', message: '',
  })
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          // Replace with your Web3Forms access key from https://web3forms.com
          access_key: 'YOUR_WEB3FORMS_ACCESS_KEY',
          subject: `LiZen Enquiry — ${form.requirement || 'General'}`,
          ...form,
        }),
      })
      const data = await res.json()
      setStatus(data.success ? 'success' : 'error')
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      {/* Page hero */}
      <section className="pt-40 pb-20 bg-brand-black">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-2xl flex flex-col gap-6"
          >
            <motion.div variants={fadeUp}>
              <SectionLabel text="Contact Us" />
            </motion.div>
            <motion.h1
              variants={fadeUp}
              className="font-display font-bold text-5xl md:text-6xl text-brand-text leading-tight"
            >
              {CONTACT_CONTENT.heading}{' '}
              <span className="text-brand-green">{CONTACT_CONTENT.headingAccent}</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-brand-text-muted text-base md:text-lg leading-relaxed">
              {CONTACT_CONTENT.subtext}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Main content — form + details */}
      <section className="py-16 md:py-24 bg-brand-black border-t border-brand-border/40">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="grid grid-cols-1 lg:grid-cols-[1fr_440px] gap-12 lg:gap-16 items-start"
          >

            {/* Contact form */}
            <motion.div variants={fadeUp}>
              {status === 'success' ? (
                <div className="flex flex-col gap-4 items-start bg-brand-surface border border-brand-green/30 rounded-2xl p-10">
                  <span className="w-12 h-12 rounded-full bg-brand-green/10 border border-brand-green/30 flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-green">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  </span>
                  <h3 className="font-display font-bold text-2xl text-brand-text">Message Sent</h3>
                  <p className="text-brand-text-muted text-sm leading-relaxed">
                    Thank you for reaching out. Our team will get back to you shortly.
                  </p>
                  <button
                    onClick={() => { setStatus('idle'); setForm({ name: '', phone: '', email: '', city: '', requirement: '', message: '' }) }}
                    className="mt-2 text-brand-green text-sm font-medium hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-brand-text-dim text-xs uppercase tracking-widest">Name</label>
                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Your full name"
                        className={inputClass}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-brand-text-dim text-xs uppercase tracking-widest">Phone Number</label>
                      <input
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange}
                        required
                        placeholder="+91 XXXXX XXXXX"
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-brand-text-dim text-xs uppercase tracking-widest">Email Address</label>
                      <input
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="you@example.com"
                        className={inputClass}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-brand-text-dim text-xs uppercase tracking-widest">City</label>
                      <input
                        name="city"
                        value={form.city}
                        onChange={handleChange}
                        placeholder="Your city"
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-brand-text-dim text-xs uppercase tracking-widest">Requirement</label>
                    <select
                      name="requirement"
                      value={form.requirement}
                      onChange={handleChange}
                      className={`${inputClass} appearance-none`}
                    >
                      <option value="">Select your requirement</option>
                      {REQUIREMENT_OPTIONS.map(opt => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-brand-text-dim text-xs uppercase tracking-widest">Message</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Tell us about your power backup needs..."
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  {status === 'error' && (
                    <p className="text-red-400 text-sm">Something went wrong. Please try again or email us directly.</p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="mt-2 self-start px-8 py-3 rounded-full border border-brand-green text-brand-green text-sm font-medium hover:bg-brand-green hover:text-brand-black transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {status === 'sending' ? 'Sending…' : CONTACT_CONTENT.submitLabel}
                  </button>
                </form>
              )}
            </motion.div>

            {/* Contact details */}
            <motion.div
              variants={fadeUp}
              className="flex flex-col gap-6 bg-brand-surface border border-brand-border/60 rounded-2xl p-8"
            >
              <SectionLabel text="Get In Touch" />
              <div className="flex flex-col gap-5">
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-10 h-10 rounded-full bg-brand-green/10 border border-brand-green/20 flex items-center justify-center shrink-0 group-hover:border-brand-green/50 transition-colors">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-green">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.56 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-brand-text-dim text-xs uppercase tracking-widest mb-0.5">Phone</p>
                    <p className="text-brand-text text-sm group-hover:text-brand-green transition-colors">{COMPANY_INFO.phone}</p>
                  </div>
                </a>

                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-10 h-10 rounded-full bg-brand-green/10 border border-brand-green/20 flex items-center justify-center shrink-0 group-hover:border-brand-green/50 transition-colors">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-green">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-brand-text-dim text-xs uppercase tracking-widest mb-0.5">Email</p>
                    <p className="text-brand-text text-sm group-hover:text-brand-green transition-colors">{COMPANY_INFO.email}</p>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-brand-green/10 border border-brand-green/20 flex items-center justify-center shrink-0">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-green">
                      <circle cx="12" cy="10" r="3"/><path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 13 8 13s8-7.75 8-13a8 8 0 0 0-8-8z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-brand-text-dim text-xs uppercase tracking-widest mb-0.5">Address</p>
                    <p className="text-brand-text-muted text-sm leading-relaxed">{COMPANY_INFO.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-brand-green/10 border border-brand-green/20 flex items-center justify-center shrink-0">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-green">
                      <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-brand-text-dim text-xs uppercase tracking-widest mb-0.5">Website</p>
                    <p className="text-brand-text text-sm">{COMPANY_INFO.website}</p>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-brand-border/40">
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
              </div>
            </motion.div>

          </motion.div>
        </div>
      </section>
    </>
  )
}
