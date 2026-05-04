import type { Metadata } from 'next'
import { Navbar } from '@/components/layout/Navbar'
import { ContactPage } from '@/components/sections/ContactPage'
import { Footer } from '@/components/sections/Footer'

export const metadata: Metadata = {
  title: 'Contact Us — LiZen Energy',
  description: 'Get in touch with the LiZen Energy team for product enquiries, dealership opportunities and lithium battery solutions.',
}

export default function Contact() {
  return (
    <main>
      <Navbar />
      <ContactPage />
      <Footer />
    </main>
  )
}
