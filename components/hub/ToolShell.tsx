import type { ReactNode } from 'react'

export function ToolShell({
  breadcrumb,
  children,
}: {
  breadcrumb: string
  children: ReactNode
}) {
  return (
    <div className="tool-surface min-h-[calc(100vh-57px)]">
      <div className="border-b border-[var(--tool-line)] px-5 py-2 text-[11px] text-[var(--tool-faint)]">
        {breadcrumb}
      </div>
      {children}
    </div>
  )
}
