import Link from 'next/link'
import { ToolShell } from '@/components/hub/ToolShell'

const TOOLS = [
  { href: '/tools/separator', title: 'Separator studio', body: 'Flat brand-color section separators with a ghosted base photo + grain.' },
]

export default function ToolsPage() {
  return (
    <ToolShell breadcrumb="Tools">
      <main className="px-6 py-10 md:px-10">
        <div className="mx-auto max-w-3xl">
          <h1 className="tool-heading">Tools</h1>
          <p className="tool-body tool-muted mt-2">KISSD design tools. More on the way.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {TOOLS.map((t) => (
              <Link key={t.href} href={t.href} className="tool-card block transition-colors hover:border-[var(--tool-accent)]">
                <h2 className="tool-subheading">{t.title}</h2>
                <p className="tool-body tool-muted mt-2">{t.body}</p>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </ToolShell>
  )
}
