# Patterns

Recurring KISSD UI patterns. The canonical implementation always lives in **kissd-website** — these docs describe the rule; the code is the spec.

| Pattern | Description | Canonical code |
|---|---|---|
| **Eyebrow row** | `LABEL — rule — 01` index row above a section. Eyebrow type style, accent color, `h-px` rule at /40. Full-width variant uses `flex-1` rule with a trailing number. | `src/components/sections/AboutSection.tsx` |
| **Section header** | Eyebrow + masked-rise title (y:110% in overflow-hidden) + optional arrow link with x-nudge hover. | `src/components/shared/SectionHeader.tsx` |
| **Editorial spine** | Everything in a section anchors to one left edge: eyebrow → headline → accent rule → deck paragraph → labeled divider → content. No floating right columns. | `src/components/sections/AboutSection.tsx` |
| **Accent-line syntax** | In CMS multi-line headlines, a line wrapped in `*asterisks*` renders in the section accent (magenta on About, red on AI Tools). Contact uses last-line-lime instead. | `src/components/sections/AboutSection.tsx`, `src/app/ai-tools/page.tsx`, `src/app/contact/page.tsx` |
| **Scroll reveal** | FadeUp / StaggerGroup / StaggerItem primitives. y:24, duration 0.5–0.8, stagger 0.07, viewport amount 0.25 once. | `src/components/shared/FadeUp.tsx` |
| **Card hover** | Border → accent/40 + fill overlay at /10 + top accent bar draw + content lift (-translate-y-1), all duration-500. | `src/components/sections/AboutSection.tsx` (capability cards) |
| **Underline hover** | `h-px` underline, `origin-left scale-x-0 → scale-x-100`, duration-500. Offset `-bottom-1`. | `src/components/shared/Footer.tsx` |
| **Button fill sweep** | Lime fill sweeps bottom-up behind label, duration-500, kissd ease. | `src/components/ui/MediaGallery.tsx` |
| **Logo marquee** | Duplicated list, x: 0→-50%, 38s linear, edge fade gradients, equal-size logo slots with per-logo optical scale. | `src/components/sections/ClientStrip.tsx` |
| **Dithering background** | Animated Bayer-dither canvas behind feature sections. Poster-energy sections only — never in tool mode. | `src/components/ui/DitheringBackground.tsx` |
| **Stat card** | Spring count-up (1.4s) + underline draw at 1.2s + grey eyebrow label. | `src/components/ui/StatCard.tsx` |
| **Phone frame** | Stylized 9:19.5 phone with dynamic island for vertical video. | `src/components/ui/Phone.tsx` |
| **Smart quotes** | All CMS-sourced copy passes through `smartQuotes()` at render — editors type straight quotes, the site renders typographer's marks. | `src/lib/typography.ts` |
