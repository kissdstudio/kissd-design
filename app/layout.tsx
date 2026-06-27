import type { Metadata } from 'next'
import './globals.css'
import { Header } from '@/components/hub/Header'

export const metadata: Metadata = {
  title: 'kissd — design hub',
  description: 'The KISSD design system and tools.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[var(--tool-bg)] text-[var(--tool-ink)]">
        <Header />
        {children}
      </body>
    </html>
  )
}
