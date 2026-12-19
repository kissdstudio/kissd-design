# AGENTS.md — how to consume kissd-design

You are working on a KISSD project. This repo is the design source of truth. **Do not freestyle KISSD from memory** — read the tokens and follow them.

## Read order

1. `tokens/core.json` — brand/display colors, type scale, spacing, radii, motion, icons, breakpoints, z-index, measure, grid. Type values are canon for kissd-website-style brand surfaces.
2. `tokens/semantic.json` — color roles, **approved/forbidden pairings** (machine-checkable: never emit a forbidden foreground/background pair), copy rules.
3. `tokens/modes/poster.json` or `tokens/modes/tool.json` — pick the temperature for the surface you’re building. Marketing/campaign/deck cover → poster (generated `.poster-*` classes: display/body leading + full-bleed field classes). Dashboard/internal/docs/operator UI → tool (generated `.tool-*` classes). Website-like brand pages → core defaults. Need AAA legibility on web or tool surfaces? Add the opt-in high-contrast theme, `data-theme="contrast"` (`tokens/modes/contrast.json`): it lifts red to `#FC9266`, sets black labels on accent fills and solid control borders. It is a theme, not a re-tint — never bake its values into brand surfaces, posters or the logo.
4. `patterns/*.md` — before inventing a UI pattern, check whether one exists. Each pattern describes anatomy, tokens, states, accessibility, and canonical code references.

## Hard rules

- Dark backgrounds (`#191919`) are the brand/display default. Tool surfaces may use derived warm-dark neutrals from `tokens/modes/tool.json`.
- Surface decides type. Brand/display surfaces may use uppercase Helvetica Neue Light. Tool/system surfaces default to sentence case, regular-weight body/control text, and generated `.tool-*` classes.
- The six brand colors are the expressive palette. Tool-mode panel neutrals are functional surfaces, not new brand colors.
- Pairing rule: body/UI text over color fields is **black**; body/UI text on black is **off-white or grey**. Red/magenta/lime on black are for labels, emphasis, and display — not long body copy. Off-white on red is display-only. Off-white on magenta/grey is poster-only/non-UI. Lime backgrounds take black type only. Full lists in `tokens/semantic.json`.
- If a card says **body**, every visible text element in that card must use a body-safe foreground/background pair. Do not annotate body-safe examples with low-contrast decorative labels.
- Pill-shaped controls/labels never sit inline with headings, prose, or token text — and **never inside small tiles or grid cells** (swatches, logo cards), where they end up covering the content. Small containers get a compact icon-only affordance (with an aria-label); the full pill action goes in open space: below the grid, a side rail, or a dedicated action/meta zone.
- Easing is `cubic-bezier(0.22, 1, 0.36, 1)` everywhere. Marquee/spin are linear. Tool mode uses micro-motion only.
- One accent color per section/surface, chosen by meaning, not vibes (`tokens/semantic.json → accentLogic`): **interactive/live → lime** · **people/creators/creative-manifesto → magenta** · **everything else → red** (the default). Lime is earned by interactivity — never passive decoration. Max two accents per composition.
- Typographer’s quotes in all rendered copy. Word apostrophes use `’` / `U+2019`, not straight ASCII `'` or prime `′` marks. kissd-website auto-converts via `smartQuotes`, but human-facing docs/tokens should use the correct mark directly.
- "KISSD" uppercase in prose; lowercase "kissd" for wordmark/domain contexts unless a verified drawn-logo asset says otherwise.
- The drawn logo (`tokens/core.json → wordmark.logo`, assets in `public/logo/`): **red on black is primary**; off-white on black for quiet chrome; on color fields the logo is **black only**; never color-on-color. Minimum width **160px digital / 20mm print** — below that, use the text wordmark (lowercase kissd) instead. Never redraw, restyle, or recolor the mark outside the palette.

## Building UI

Prefer the generated artifacts over hand-rolling values:

- CSS variables + `.type-*` + `.tool-*` + `.poster-*` classes: `css/kissd.css`
- Layer/measure scales: `var(--kissd-z-*)` and `var(--kissd-measure-*)` — never ad hoc z-index or content-width numbers
- Tailwind: CSS-first (`@kissd/design/css`) preferred; config-based setups import `@kissd/design/tailwind` (plain-JS `preset.mjs`)
- Brand assets: logo PNGs in `public/logo/` (paths in `tokens → wordmark.logo.assets`), icon SVGs in `public/icons/` (paths in `tokens → icons.assets`) — never redraw either
- Package exports: `@kissd/design/css`, `@kissd/design/tailwind`, `@kissd/design/tokens/core`, `@kissd/design/tokens/semantic`

If you must inline a value (e.g. in a non-Tailwind context), copy it from `tokens/` and cite the token name in a comment.

## Changing the system

Propose changes by PR to this repo: edit `tokens/*.json`, run `npm run build`, run `npm run validate`, include a visual example. Dylan reviews. Never change generated files directly, and never change kissd-website’s type block without changing the tokens here to match.
