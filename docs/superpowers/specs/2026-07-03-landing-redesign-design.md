# Landing page redesign — poster front door

Date: 2026-07-03
Status: approved (Dylan: "Poster front door" direction + red header wordmark)

## Goal

Turn the hub's Overview page (`app/page.tsx`, currently a tool-mode stub with two
plain cards) into a KISSD-branded "poster front door," and put the actual drawn
wordmark in the global header. Inner pages (`/system`, `/tools`) keep their
current calm temperature — this is only the header mark + the landing page.

## Decisions (Dylan)

- Direction: **poster front door** — poster energy above the fold, functional below.
- Header wordmark: **red** (`/logo/kissd-logo-red.png`), global (all pages).

## Changes

### Global header — `components/hub/Header.tsx`
Replace the text "kissd" with the red drawn wordmark (`<img>`, ~20px tall,
`alt="kissd"`), linked to `/`, soft hover (opacity lift). TabNav unchanged;
header height/padding unchanged so inner pages are visually untouched.

### Landing page — `app/page.tsx`
Poster page on brand black (`#191919`), wrapped in `.landing-root` (drops
`tool-surface`). Sections:

1. **Hero** — red `type-eyebrow` "KISSD DESIGN HUB"; giant uppercase Helvetica
   Neue Light headline ("ONE SOURCE OF TRUTH. / EVERY TOOL BUILT ON IT." — copy
   easily swappable); lime **starburst** spinning (14s linear) as the accent;
   one-line grey subhead.
2. **Palette band** — the six brand colors as a full-width row, each block with
   name + hex, hover lift + hex emphasis. The palette itself as a signature.
3. **Entry cards** — the two tools as brand cards, each with an inlined line-art
   icon (`stroke: currentColor`) and a canon-driven accent: Design system → red
   (identity/structure); Separator studio → lime (interactive/live, per
   accentLogic). Uppercase titles, hover border→accent + lift. CSS grid so tool
   #3+ drop in.

### Styles — `app/landing.css`
Landing layout, keyframes, and hover motion, scoped under `.landing-root`
(mirrors the guide's `.guide-root` isolation so nothing leaks into tool pages).
Element-level rules use `:where(.landing-root)` to keep specificity low (same
lesson as the guide reset). Reuses `--color-kissd-*`, `.type-*`, and the motion
easing token; spin keyframe local to landing.

## Motion

All on `cubic-bezier(0.22, 1, 0.36, 1)` except the linear starburst spin.
Load: fade-up + short stagger (CSS animation, no JS unless a scroll-reveal is
needed — not expected for a short page). Hover: card lift + border→accent;
palette blocks react. Subtle.

## Responsive

Mobile-first. Hero type `clamp()`; palette band wraps/scrolls at narrow widths;
cards stack. Verified at 390px + desktop before presenting.

## Non-goals

- No change to `/system` or `/tools` temperature.
- No new colors, gradients, or forbidden pairings (constitution holds).
- No new hero illustration beyond the existing starburst + palette + wordmark.

## Verification

`npm run validate` + `npm run build`; visual pass of `/` at desktop and 390px
(hero legible, starburst spins, palette + cards render, hover states work, header
wordmark crisp), console clean, then ship.
