import Link from 'next/link'
import { TabNav } from './TabNav'

export function Header() {
  return (
    <header className="sticky top-0 z-[var(--kissd-z-chrome)] flex items-center justify-between border-b border-[var(--tool-line)] bg-[var(--color-kissd-black)] px-5 py-3">
      <Link
        href="/"
        className="text-[17px] tracking-[0.01em] text-[var(--color-kissd-offwhite)]"
      >
        kissd
      </Link>
      <TabNav />
    </header>
  )
}
