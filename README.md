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
css/kissd.css            GENERATED — CSS variables + .type-* + .tool-* + .poster-* classes
tailwind/preset.ts       GENERATED — Tailwind preset (TypeScript flavor)
tailwind/preset.mjs      GENERATED — Tailwind preset (plain JS — the zero-config import)
public/logo/             canon logo PNGs + GENERATED kissd-logo-pack.zip
public/icons/            canon icon SVGs + GENERATED kissd-icon-pack.zip
app/                     Next.js hub (design system guide + tools)
app/system/guide-markup.ts  guide copy/HTML source
patterns/                self-contained recurring pattern specs
app/api/mcp/, lib/mcp/   MCP server for AI agents (see below)
docs/superpowers/        internal agent specs (not shipped in package)
scripts/                 build + validation scripts
AGENTS.md                how agents consume this repo
package.json             private @kissd/design export contract
```

## Workflow

1. Edit `tokens/*.json` (or `app/system/guide-markup.ts` for guide copy).
2. `npm run build` — regenerates CSS/presets/asset packs and builds the Next.js hub.
3. `npm run validate` — checks tokens, contrast, docs affordances, generated output drift, and (when the sibling repo is present) kissd-website sync.
4. Commit + push. Vercel redeploys the Next.js hub automatically.

Never edit `css/kissd.css`, `tailwind/preset.{ts,mjs}`, or the asset pack zips by hand — they are build output.

## MCP server

AI agents can look the system up at `https://design.kissd.com/api/mcp` (streamable HTTP, read-only, no sign-in): brand rules, tokens, patterns, the stylesheet, logo and icon files, and contrast checks.

- **Claude Code:** `claude mcp add --transport http kissd-design https://design.kissd.com/api/mcp`
- **Codex:** `codex mcp add kissd-design --url https://design.kissd.com/api/mcp`
- **Cursor:** add `{ "mcpServers": { "kissd-design": { "url": "https://design.kissd.com/api/mcp" } } }` to `~/.cursor/mcp.json`
- **Claude (web and desktop):** in the connector settings, add a custom connector with that URL

Answers come straight from `tokens/`, `css/`, `tailwind/`, `patterns/` and two sections of `AGENTS.md` (“Hard rules” and “Building UI”), so changing those files changes the answers on the next deploy. The code is in `lib/mcp/`. If it starts reading another file, add that file to `outputFileTracingIncludes` in `next.config.ts`.

## Consumers

- **kissd-website** — the reference implementation these tokens were originally *extracted from*. It does not import this package; `npm run validate:website` drift-checks it (brand hexes, font, pattern citations) when both repos are on the same machine. If they disagree, that’s a bug in one of them — Dylan decides which.
- **Internal tools / dashboards** — use generated `.tool-*` classes from `css/kissd.css`
- **Poster/campaign surfaces** — use generated `.poster-*` classes (display/body leading + full-bleed field classes with pairing-law text colors)
- **Tailwind projects** — CSS-first (import `@kissd/design/css`) is the preferred, zero-config path. Config-based setups can import `@kissd/design/tailwind` (resolves the plain-JS `preset.mjs`; the `.ts` flavor is at `@kissd/design/tailwind/preset.ts` for TS-aware loaders).
- **The design guide** — human-browsable, served from the Next.js hub at `/system`
- **Agents** — see [AGENTS.md](AGENTS.md)
- **`/brand-check`** — validates work against `tokens/semantic.json`
