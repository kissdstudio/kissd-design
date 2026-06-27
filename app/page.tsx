import Link from 'next/link'

const CARDS = [
  { href: '/system', title: 'Design system', body: 'Colors, type, spacing, motion, patterns — the source of truth.' },
  { href: '/tools/separator', title: 'Separator studio', body: 'Flat brand-color section separators with a ghosted base photo.' },
]

export default function HomePage() {
  return (
    <main className="tool-surface min-h-[calc(100vh-57px)] px-6 py-12 md:px-10">
      <div className="mx-auto max-w-3xl">
        <h1 className="tool-heading">kissd design hub</h1>
        <p className="tool-body tool-muted mt-3 max-w-xl">
          The design system and the tools built on it. One source of truth, one place to work.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {CARDS.map((c) => (
            <Link key={c.href} href={c.href} className="tool-card block transition-colors hover:border-[var(--tool-accent)]">
              <h2 className="tool-subheading">{c.title}</h2>
              <p className="tool-body tool-muted mt-2">{c.body}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}
