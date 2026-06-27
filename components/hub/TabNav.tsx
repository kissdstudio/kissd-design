'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const TABS = [
  { href: '/', label: 'Overview', match: (p: string) => p === '/' },
  { href: '/system', label: 'Design system', match: (p: string) => p.startsWith('/system') },
  { href: '/tools', label: 'Tools', match: (p: string) => p.startsWith('/tools') },
]

export function TabNav() {
  const pathname = usePathname()
  return (
    <nav className="flex gap-5 text-[13px]" aria-label="Hub sections">
      {TABS.map((t) => {
        const active = t.match(pathname)
        return (
          <Link
            key={t.href}
            href={t.href}
            aria-current={active ? 'page' : undefined}
            className={
              active
                ? 'border-b-2 border-[var(--tool-accent)] pb-1 text-[var(--color-kissd-offwhite)]'
                : 'border-b-2 border-transparent pb-1 text-[var(--tool-faint)] transition-colors hover:text-[var(--tool-muted)]'
            }
          >
            {t.label}
          </Link>
        )
      })}
    </nav>
  )
}
