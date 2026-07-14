import Link from 'next/link'
import { TabNav } from './TabNav'

export function Header() {
  return (
    <header className="sticky top-0 z-[var(--kissd-z-chrome)] flex items-center justify-between border-b border-[var(--tool-line)] bg-[var(--color-kissd-black)] px-5 py-3">
      <Link href="/" aria-label="kissd — home" className="group inline-flex items-center">
        {/* Drawn red wordmark (canon primary). Global across the hub. */}
        <img
          src="/logo/kissd-logo-red.png"
          alt="kissd"
          className="h-[22px] w-auto opacity-95 transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100"
        />
      </Link>
      <TabNav />
    </header>
  )
}
