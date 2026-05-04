export interface ButtonProps {
  label: string
  variant?: 'primary' | 'secondary' | 'ghost'
  onClick?: () => void
  className?: string
}

export interface NavItem {
  label: string
  href: string
}

export interface FeatureCardProps {
  icon: React.ReactNode
  title: string
  description: string
  className?: string
}

export interface TestimonialData {
  quote: string
  name: string
  company: string
  avatarUrl?: string
}

export interface SpecStatProps {
  value: string
  label: string
  className?: string
}
