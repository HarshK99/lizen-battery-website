'use client'
import { useState } from 'react'
import Image from 'next/image'

interface ProductCarouselProps {
  images: string[]
  name: string
}

export function ProductCarousel({ images, name }: ProductCarouselProps) {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent(i => (i - 1 + images.length) % images.length)
  const next = () => setCurrent(i => (i + 1) % images.length)

  return (
    <div className="flex flex-col gap-3">
      {/* Main image */}
      <div className="relative aspect-[8/5] w-full rounded-2xl overflow-hidden border border-brand-border bg-brand-surface group">
        <Image
          src={images[current]}
          alt={`${name} — image ${current + 1}`}
          fill
          className="object-contain p-4"
          unoptimized
        />

        {/* Arrows — only shown when multiple images */}
        {images.length > 1 && (
          <>
            <button
              onClick={prev}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-brand-black/70 border border-brand-border flex items-center justify-center text-brand-text-muted hover:text-brand-text hover:border-brand-green/40 transition-all opacity-0 group-hover:opacity-100"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M15 18l-6-6 6-6"/>
              </svg>
            </button>
            <button
              onClick={next}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-brand-black/70 border border-brand-border flex items-center justify-center text-brand-text-muted hover:text-brand-text hover:border-brand-green/40 transition-all opacity-0 group-hover:opacity-100"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M9 18l6-6-6-6"/>
              </svg>
            </button>
          </>
        )}
      </div>

      {/* Dot indicators */}
      {images.length > 1 && (
        <div className="flex items-center justify-center gap-2">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              aria-label={`Go to image ${i + 1}`}
              className={`rounded-full transition-all duration-200 ${
                i === current
                  ? 'w-5 h-1.5 bg-brand-green'
                  : 'w-1.5 h-1.5 bg-brand-border hover:bg-brand-text-dim'
              }`}
            />
          ))}
        </div>
      )}

      {/* Thumbnail strip */}
      {images.length > 1 && (
        <div className="flex gap-2">
          {images.map((src, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`relative flex-1 aspect-[8/5] rounded-lg overflow-hidden border transition-all duration-200 ${
                i === current ? 'border-brand-green' : 'border-brand-border hover:border-brand-border/80'
              }`}
            >
              <Image
                src={src}
                alt={`${name} thumbnail ${i + 1}`}
                fill
                className="object-contain p-1"
                unoptimized
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
