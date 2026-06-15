# Patterns

Recurring KISSD UI patterns. This repo defines the reusable rule; canonical production code may still live in **kissd-website** while implementations migrate.

| Pattern | Use when | Spec | Canonical reference |
|---|---|---|---|
| **Eyebrow row** | Section label + rule + index | [`eyebrow-row.md`](eyebrow-row.md) | `src/components/sections/AboutSection.tsx` |
| **Section header** | Reusable section intro | [`section-header.md`](section-header.md) | `src/components/shared/SectionHeader.tsx` |
| **Editorial spine** | Long-form brand section | [`editorial-spine.md`](editorial-spine.md) | `src/components/sections/AboutSection.tsx` |
| **Card hover** | Brand/display cards | [`card-hover.md`](card-hover.md) | `src/components/sections/AboutSection.tsx` |
| **Button fill sweep** | Brand/display CTA | [`button-fill-sweep.md`](button-fill-sweep.md) | `src/components/ui/MediaGallery.tsx` |
| **Tool card** | Internal apps/dashboards | [`tool-card.md`](tool-card.md) | generated `.tool-card` in `css/kissd.css` |
| **Tool form** | Forms, filters, operator inputs | [`tool-form.md`](tool-form.md) | generated `.tool-input` / `.tool-label` |
| **Stat card** | Numeric proof moment | [`stat-card.md`](stat-card.md) | `src/components/ui/StatCard.tsx` |
| **Action placement** | Copy buttons, chips, badges, metadata | [`action-placement.md`](action-placement.md) | docs swatches + generated `.tool-*` action rows |
| **Smart quotes** | CMS/user-authored copy | [`smart-quotes.md`](smart-quotes.md) | `src/lib/typography.ts` |

## Rule

If a pattern is missing, add a spec here before scattering one-off implementations across projects.
