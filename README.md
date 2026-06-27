# kissd-design

**The KISSD design source of truth.** GitHub stores the truth; everything else is a projection.

## The Constitution

1. **What is canonical.** The token files in `tokens/` and the rules in this repo. The live website ([kissdstudio/kissd-website](https://github.com/kissdstudio/kissd-website)) is the reference implementation — when this repo and the site disagree, that’s a bug in one of them, and Dylan decides which.
2. **Type follows the website.** Where the 2025 brand book PDF and the site diverged on typography (line-heights, weights, tracking), the site won (decision: Dylan, June 2026). The book’s tighter poster values survive only in `tokens/modes/poster.json`.
3. **Color, icons, and pairings follow the brand book.** Six colors, exact hexes, approved/forbidden pairings — encoded in `tokens/semantic.json` and machine-checkable.
4. **Who changes it.** Anyone proposes via PR. Dylan has final taste authority. Agents never freestyle KISSD from memory when this repo exists.
5. **Two temperatures.** *Poster mode* performs (campaigns, deck covers, social). *Tool mode* stays calm (dashboards, internal apps, docs, operator surfaces). Without this split, everything KISSD becomes a giant orange poster. See `tokens/modes/`.
6. **Surface decides type.** Brand/display surfaces may use uppercase light display type. Tool/system surfaces default to sentence case and clearer regular-weight UI text.
7. **Actions have zones.** Pill buttons/chips do not sit inline with headings, prose, or token text. Place them in corners, side rails, or dedicated action rows.
8. **What KISSD never becomes.** AI-SaaS gradient sludge. Brutalist crowding. Light-grey-on-white minimalism. Magenta on lime.

## Layout

```
tokens/                  the canon (core.json, semantic.json, modes/)
css/kissd.css            GENERATED — CSS variables + .type-* + .tool-* classes
tailwind/preset.ts       GENERATED — Tailwind preset
app/                     Next.js hub (design system guide + tools)
app/system/guide-markup.ts  guide copy/HTML source
patterns/                self-contained recurring pattern specs
docs/superpowers/        internal agent specs (not shipped in package)
scripts/                 build + validation scripts
AGENTS.md                how agents consume this repo
package.json             private @kissd/design export contract
```

## Workflow

1. Edit `tokens/*.json` (or `app/system/guide-markup.ts` for guide copy).
2. `npm run build` — regenerates CSS/preset and builds the Next.js hub.
3. `npm run validate` — checks tokens, contrast, docs affordances, and generated output drift.
4. Commit + push. Vercel redeploys the Next.js hub automatically.

Never edit `css/kissd.css` or `tailwind/preset.ts` by hand — they are build output.

## Consumers

- **kissd-website** — reference implementation for brand/display web surfaces
- **Internal tools / dashboards** — use generated `.tool-*` classes from `css/kissd.css`
- **Tailwind projects** — import `@kissd/design/tailwind`
- **The design guide** — human-browsable, served from the Next.js hub at `/system`
- **Agents** — see [AGENTS.md](AGENTS.md)
- **`/brand-check`** — validates work against `tokens/semantic.json`
