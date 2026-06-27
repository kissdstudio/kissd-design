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
      <body className="flex min-h-screen flex-col bg-[var(--tool-bg)] text-[var(--tool-ink)]">
        <Header />
        <div className="flex min-h-0 flex-1 flex-col">{children}</div>
      </body>
    </html>
  )
}
