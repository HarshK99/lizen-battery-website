import type { Metadata } from 'next'
import { Prompt } from 'next/font/google'
import './globals.css'

const prompt = Prompt({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800', '900'],
  variable: '--font-nunito',
})

export const metadata: Metadata = {
  title: 'LiZen Energy — Smart Power. Zero Compromise.',
  description: 'Next generation LiFePO₄ lithium battery technology. Longer life, faster charging, intelligent monitoring.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={prompt.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
