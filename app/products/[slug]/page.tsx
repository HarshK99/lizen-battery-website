import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/sections/Footer'
import { ProductCarousel } from '@/components/ui/ProductCarousel'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { PRODUCT_CATEGORIES } from '@/constants/content'

export function generateStaticParams() {
  return PRODUCT_CATEGORIES.map(cat => ({ slug: cat.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const cat = PRODUCT_CATEGORIES.find(c => c.slug === slug)
  if (!cat) return {}
  return {
    title: `${cat.name} — LiZen Energy`,
    description: cat.description,
  }
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const cat = PRODUCT_CATEGORIES.find(c => c.slug === slug)
  if (!cat) notFound()

  return (
    <main>
      <Navbar />

      {/* Page hero */}
      <section className="pt-36 pb-10 bg-brand-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-2 text-brand-text-dim text-xs font-mono mb-6">
            <a href="/products" className="hover:text-brand-text transition-colors">Products</a>
            <span>/</span>
            <span className="text-brand-text-muted">{cat.name}</span>
          </div>
          <SectionLabel text="Product Detail" />
        </div>
      </section>

      {/* Product detail */}
      <section className="py-12 bg-brand-black border-t border-brand-border/40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

            {/* Left — carousel */}
            <div className="lg:sticky lg:top-28">
              <ProductCarousel images={cat.images} name={cat.name} />
            </div>

            {/* Right — content */}
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-3">
                <h1 className="font-display font-bold text-4xl md:text-5xl text-brand-text leading-tight">
                  {cat.name}
                </h1>
                <p className="text-brand-green text-sm font-mono tracking-wide">{cat.tagline}</p>
              </div>

              <p className="text-brand-text-muted text-base leading-relaxed">{cat.description}</p>

              {cat.body.map((para, i) => (
                <p key={i} className="text-brand-text-muted text-sm leading-relaxed">{para}</p>
              ))}

              {/* Features */}
              <div className="flex flex-col gap-4">
                <p className="text-brand-green text-xs uppercase tracking-widest font-mono">Key Features</p>
                <ul className="flex flex-col gap-3">
                  {cat.features.map(f => (
                    <li key={f} className="flex items-start gap-3">
                      <span className="mt-1 w-1.5 h-1.5 rounded-full bg-brand-green shrink-0" />
                      <span className="text-brand-text-muted text-sm">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-brand-surface border border-brand-green/20 rounded-2xl px-6 py-5">
                <div className="flex-1">
                  <p className="text-brand-text font-medium text-sm">Interested in this product?</p>
                  <p className="text-brand-text-muted text-xs mt-0.5">Our team will help you find the right configuration.</p>
                </div>
                <a
                  href="/contact"
                  className="shrink-0 px-5 py-2.5 rounded-full border border-brand-green text-brand-green text-sm font-medium hover:bg-brand-green hover:text-brand-black transition-all duration-200"
                >
                  Get a Quote
                </a>
              </div>
            </div>
          </div>

          {/* Other categories */}
          <div className="mt-20 pt-12 border-t border-brand-border/40">
            <p className="text-brand-text-dim text-xs uppercase tracking-widest font-mono mb-8">Other Products</p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              {PRODUCT_CATEGORIES.filter(c => c.slug !== slug).map(c => (
                <a
                  key={c.slug}
                  href={`/products/${c.slug}`}
                  className="flex flex-col gap-1 bg-brand-surface border border-brand-border rounded-xl p-4 hover:border-brand-green/30 transition-colors group"
                >
                  <p className="text-brand-text text-xs font-medium group-hover:text-brand-green transition-colors">{c.name}</p>
                  <p className="text-brand-text-dim text-[10px] leading-relaxed line-clamp-2">{c.tagline}</p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
