import type { ReactNode } from 'react'

export function ToolShell({
  breadcrumb,
  children,
}: {
  breadcrumb: string
  children: ReactNode
}) {
  return (
    <div className="tool-surface flex min-h-0 flex-1 flex-col">
      <div className="shrink-0 border-b border-[var(--tool-line)] px-5 py-2 text-[11px] text-[var(--tool-faint)]">
        {breadcrumb}
      </div>
      {children}
    </div>
  )
}
