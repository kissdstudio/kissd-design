# AGENTS.md — how to consume kissd-design

You are working on a KISSD project. This repo is the design source of truth. **Do not freestyle KISSD from memory** — read the tokens and follow them.

## Read order

1. `tokens/core.json` — colors, type scale, spacing, radii, motion, icons. Type values are canon (they follow the live website, not the brand book PDF).
2. `tokens/semantic.json` — color roles, **approved/forbidden pairings** (machine-checkable: never emit a forbidden foreground/background pair), copy rules.
3. `tokens/modes/poster.json` or `tool.json` — pick the temperature for the surface you're building. Marketing/campaign → poster. Dashboard/internal → tool. Website-like → core defaults.
4. `patterns/*.md` — before inventing a UI pattern, check whether one exists. Each file links to the canonical implementation in kissd-website.

## Hard rules

- Dark backgrounds (`#191919`) are the default.
- Helvetica Neue Light; UPPERCASE headings; mixed-case body. Weight 400 only on small UI text (≤20px); Bold only for rare large-headline emphasis.
- The six brand colors are the entire palette. No new colors, no gradients.
- Pairing rule: on black, any brand color works as type. On a color background, type is **black or off-white only** — color-on-color type is always forbidden. Exception: lime backgrounds take black type only (off-white on lime is illegible). Full lists in `tokens/semantic.json`.
- Easing is `cubic-bezier(0.22, 1, 0.36, 1)` everywhere. Marquee/spin are linear.
- One accent color per section/surface, chosen by meaning, not vibes (`tokens/semantic.json → accentLogic`): **interactive/live → lime** · **people/creators/creative-manifesto → magenta** · **everything else → red** (the default). Lime is earned by interactivity — never passive decoration. Max two accents per composition.
- Typographer's quotes in all rendered copy (kissd-website auto-converts via `smartQuotes`).
- "KISSD" uppercase in prose; "kssd" only as the drawn wordmark.

## Building UI

Prefer the generated artifacts over hand-rolling values:

- CSS variables + `.type-*` classes: `css/kissd.css`
- Tailwind: `tailwind/preset.ts`, or use the `kissd-*` color names that kissd-website already defines

If you must inline a value (e.g. in a non-Tailwind context), copy it from `tokens/core.json` and cite the token name in a comment.

## Changing the system

Propose changes by PR to this repo: edit `tokens/*.json`, run `node scripts/build.mjs`, include a visual example. Dylan reviews. Never change generated files directly, and never change kissd-website's type block without changing the tokens here to match.
