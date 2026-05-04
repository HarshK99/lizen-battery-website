import type { Metadata } from 'next'
import { Navbar } from '@/components/layout/Navbar'
import { ProductsPage } from '@/components/sections/ProductsPage'
import { Footer } from '@/components/sections/Footer'

export const metadata: Metadata = {
  title: 'Products — LiZen Energy',
  description: 'Explore LiZen lithium battery solutions — Pro, Industrial and Compact ranges built with LiFePO₄ technology.',
}

export default function Products() {
  return (
    <main>
      <Navbar />
      <ProductsPage />
      <Footer />
    </main>
  )
}
