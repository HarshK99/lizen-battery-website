import { Navbar } from '@/components/layout/Navbar'
import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { Products } from '@/components/sections/Products'
import { Comparison } from '@/components/sections/Comparison'
import { Footer } from '@/components/sections/Footer'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Products />
      <Comparison />
      <Footer />
    </main>
  )
}
