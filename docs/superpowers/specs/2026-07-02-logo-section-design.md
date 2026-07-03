# Logo section — canon + guide

Date: 2026-07-02
Status: approved direction (Dylan: primary = red on black; section leads as 01)

## Goal

Encode logo usage in both halves of the design system: the machine version
(`tokens/core.json` + `AGENTS.md` + canon assets) and the human version (a new
leading section in the `/system` guide). Covers colorways, which are primary,
when to use them, and minimum sizes.

## Assets

Six colorway PNGs (1000×538, transparent) copied from
`kissd-redesign/assets/logos/Logos All Colors/` into `public/logo/` with
token-consistent names: `kissd-logo-{black,red,magenta,lime,offwhite,grey}.png`
(source `yellow` → `lime`, `white` → `offwhite`). Vector master remains
`kissd_logo.ai` in the kissd-redesign repo (no SVG export exists yet — noted as a
future upgrade).

## Colorway rules (from the brand book pages + existing canon)

- **Primary: red on black.** The accent logic already declares red the wordmark
  color ("when KISSD itself is speaking, it speaks in red"). Decision: Dylan.
- **System variant: off-white on black** — quiet chrome (tool surfaces, headers).
- **On black:** any palette color as display/expression (brand book p. logo/01).
- **On color fields:** black logo only (red, magenta, lime, grey fields — poster).
- **Forbidden:** color-on-color, consistent with `semantic.pairings`.
- Casing rule unchanged: lowercase `kissd` wordmark; KISSD uppercase in prose.

## Minimum sizes (derived from the artwork, not guessed)

Measured from the 1000×538 asset (ink width 980px): the wordmark has a hairline
stroke class ≈ 6–7px and a main stroke ≈ 13px → hairline ≈ 0.66% of logo width.

- **Digital: ≥ 160px wide.** Below ~155px the hairline renders under 1 screen
  pixel (1× displays) and the mark visibly breaks.
- **Print: ≥ 20mm wide.** Keeps the hairline at ≈ 0.13mm / 0.38pt, above offset
  hairline minimums.
- **Below minimum:** use the text wordmark — lowercase `kissd`, Helvetica Neue —
  as the hub header already does.

## Changes

1. `tokens/core.json` — evolve the `wordmark` block: keep `company`, expand
   `logo` from a one-line string into an object: `assets` (public paths),
   `aspect`, `colorways` (primary/system/onBlack/onColorFields/forbidden),
   `minSize` (digitalWidthPx 160, printWidthMm 20, why, belowMinimum).
2. `AGENTS.md` — one hard-rules bullet pointing agents at `wordmark.logo`.
3. `app/system/guide-markup.ts` — new `<section id="logo">` as section 01
   (eyebrow index 01), existing sections renumber 02–08 (TOC + eyebrow dims).
   Content: title + intro, red-on-black primary hero, on-black colorway grid
   (red marked Primary, off-white marked System), black-on-field grid,
   minimum-size demo (live 160px render + math caption + text fallback),
   use/avoid lists. Cards are `token-searchable` with `data-search`; copy
   buttons copy asset paths.
4. `app/system/guide.css` — new `.guide-root`-scoped classes (`.logo-hero`,
   `.logo-grid`, `.logo-card`, `.logo-min…`). No bare selectors (leak rule).

## Out of scope

- **Clear-space rules** — the brand book doesn't define them; not inventing
  canon. Needs a later taste call from Dylan.
- SVG/vector pipeline for the wordmark (master stays in Illustrator).

## Verification

`npm run validate` (docs validator enforces the new anchors, ids, smart quotes,
no inline pills), `npm run build`, then a visual pass of `/system` in the browser
(section renders, TOC jumps, search finds logo cards, copy buttons work, 160px
demo shows an intact hairline).
