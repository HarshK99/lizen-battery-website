'use client'
import { useState, useEffect } from 'react'

interface TypewriterTextProps {
  phrases: string[]
  className?: string
}

export function TypewriterText({ phrases, className }: TypewriterTextProps) {
  const [displayed, setDisplayed]   = useState('')
  const [phraseIdx, setPhraseIdx]   = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [showCursor, setShowCursor] = useState(true)

  useEffect(() => {
    const id = setInterval(() => setShowCursor(v => !v), 500)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const current = phrases[phraseIdx]

    if (!isDeleting && displayed === current) {
      const pause = setTimeout(() => setIsDeleting(true), 2000)
      return () => clearTimeout(pause)
    }
    if (isDeleting && displayed === '') {
      setIsDeleting(false)
      setPhraseIdx(i => (i + 1) % phrases.length)
      return
    }

    const speed = isDeleting ? 40 : 80
    const id = setTimeout(() => {
      setDisplayed(isDeleting
        ? current.slice(0, displayed.length - 1)
        : current.slice(0, displayed.length + 1)
      )
    }, speed)
    return () => clearTimeout(id)
  }, [displayed, isDeleting, phraseIdx, phrases])

  return (
    <span className={className}>
      {displayed}
      <span className={`text-brand-green ${showCursor ? 'opacity-100' : 'opacity-0'} transition-opacity`}>|</span>
    </span>
  )
}
