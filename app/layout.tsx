import type { Metadata } from 'next'
import { Prompt, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const nunito = Prompt({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800', '900'],
  variable: '--font-nunito',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-jetbrains-mono',
})

export const metadata: Metadata = {
  title: 'LiZen Energy — Smart Power. Zero Compromise.',
  description: 'Next generation LiFePO₄ lithium battery technology. Longer life, faster charging, intelligent monitoring.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${nunito.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
