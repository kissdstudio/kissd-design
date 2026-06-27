'use client'

import type { ReactNode } from 'react'

export function Section({
  title,
  children,
  hint,
}: {
  title: string
  children: ReactNode
  hint?: string
}) {
  return (
    <section className="border-t border-[var(--tool-line)] px-5 py-4">
      <div className="mb-3 flex items-baseline justify-between">
        <h3 className="tool-label">{title}</h3>
        {hint ? <span className="text-[11px] text-[var(--tool-faint)]">{hint}</span> : null}
      </div>
      {children}
    </section>
  )
}

export function Chip({
  active,
  onClick,
  children,
  title,
}: {
  active: boolean
  onClick: () => void
  children: ReactNode
  title?: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      aria-pressed={active}
      className="tool-chip flex-1"
    >
      {children}
    </button>
  )
}

export function LabeledSlider({
  label,
  value,
  display,
  min,
  max,
  step,
  onChange,
  disabled,
}: {
  label: string
  value: number
  display: string
  min: number
  max: number
  step: number
  onChange: (v: number) => void
  disabled?: boolean
}) {
  const id = 'slider-' + label.toLowerCase().replace(/\s+/g, '-')
  return (
    <div className={`flex flex-col gap-1 ${disabled ? 'opacity-40' : ''}`}>
      <div className="flex items-baseline justify-between text-xs">
        <label htmlFor={id} className="text-[var(--tool-muted)]">{label}</label>
        <span className="text-[11px] tabular-nums text-[var(--tool-faint)]">{display}</span>
      </div>
      <input
        id={id}
        className="tool-range"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(parseFloat(e.target.value))}
      />
    </div>
  )
}

export function Toggle({
  label,
  checked,
  onChange,
  hint,
}: {
  label: string
  checked: boolean
  onChange: (v: boolean) => void
  hint?: string
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      role="switch"
      aria-checked={checked}
      className="flex w-full items-center justify-between gap-3 text-left"
    >
      <span className="flex flex-col">
        <span className="text-xs text-[var(--tool-ink)]">{label}</span>
        {hint ? <span className="text-[11px] text-[var(--tool-faint)]">{hint}</span> : null}
      </span>
      <span
        className={`relative h-4 w-7 shrink-0 rounded-full transition-colors ${
          checked ? 'bg-[var(--tool-accent)]' : 'bg-white/15'
        }`}
      >
        <span
          className={`absolute top-0.5 h-3 w-3 rounded-full bg-[var(--tool-bg)] transition-all ${
            checked ? 'left-3.5' : 'left-0.5'
          }`}
        />
      </span>
    </button>
  )
}
