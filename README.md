# kissd-design

**The KISSD design source of truth.** GitHub stores the truth; everything else is a projection.

## The Constitution

1. **What is canonical.** The token files in `tokens/` and the rules in this repo. The live website ([kissdstudio/kissd-website](https://github.com/kissdstudio/kissd-website)) is the reference implementation — when this repo and the site disagree, that's a bug in one of them, and Dylan decides which.
2. **Type follows the website.** Where the 2025 brand book PDF and the site diverged on typography (line-heights, weights, tracking), the site won (decision: Dylan, June 2026). The book's tighter poster values survive only in `tokens/modes/poster.json`.
3. **Color, icons, and pairings follow the brand book.** Six colors, exact hexes, approved/forbidden pairings — encoded in `tokens/semantic.json` and machine-checkable.
4. **Who changes it.** Anyone proposes via PR. Dylan has final taste authority. Agents never freestyle KISSD from memory when this repo exists.
5. **Two temperatures.** *Poster mode* shouts (campaigns, decks, social). *Tool mode* stays calm (dashboards, internal apps). Without this split, everything KISSD becomes a giant orange poster. See `tokens/modes/`.
6. **What KISSD never becomes.** AI-SaaS gradient sludge. Brutalist crowding. Light-grey-on-white minimalism. Magenta on lime.

## Layout

```
tokens/            the canon (core.json, semantic.json, modes/)
css/kissd.css      GENERATED — CSS variables + .type-* classes
tailwind/preset.ts GENERATED — Tailwind preset
docs/              human-readable design guide (deployed on Vercel)
patterns/          recurring patterns, each linking to canonical code
scripts/build.mjs  tokens → css + preset + docs assets
AGENTS.md          how agents consume this repo
```

## Workflow

1. Edit `tokens/*.json` (or `docs/*.html` for guide copy).
2. `node scripts/build.mjs` — regenerates CSS/preset/docs assets.
3. Commit + push. Vercel redeploys the docs automatically.

Never edit `css/kissd.css` or `tailwind/preset.ts` by hand — they are build output.

## Consumers

- **kissd-website** — reference implementation (its `globals.css` type block mirrors these tokens)
- **The design guide** — human-browsable docs, deployed from `docs/` via Vercel
- **Agents** — see [AGENTS.md](AGENTS.md)
- **`/brand-check`** — validates work against `tokens/semantic.json`
