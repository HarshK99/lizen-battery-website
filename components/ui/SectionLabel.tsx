import { cn } from '@/lib/utils'

interface SectionLabelProps {
  text: string
  className?: string
}

export function SectionLabel({ text, className }: SectionLabelProps) {
  return (
    <span className={cn('text-xs uppercase tracking-[0.3em] text-brand-green', className)}>
      {text}
    </span>
  )
}
