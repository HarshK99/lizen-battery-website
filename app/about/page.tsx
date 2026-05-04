import type { Metadata } from 'next'
import { Navbar } from '@/components/layout/Navbar'
import { AboutPage } from '@/components/sections/AboutPage'
import { Footer } from '@/components/sections/Footer'

export const metadata: Metadata = {
  title: 'About Us — LiZen Energy',
  description: 'Learn about Lizen Energy — our vision, mission and commitment to smarter, cleaner power backup solutions.',
}

export default function About() {
  return (
    <main>
      <Navbar />
      <AboutPage />
      <Footer />
    </main>
  )
}
