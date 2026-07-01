# Separator studio — per-color auto-calibration

Date: 2026-06-27
Status: approved design

## Problem (from Dylan's live feedback)

With one global ghost + the legibility clamp, the six brand colors don't render
consistently:

1. **Red is over-ghosted / hard to see the image** vs magenta & lime, so it needs
   its own settings.
2. **Black, grey, and off-white collapse to the same mid-grey** — they should be
   distinct (black dark, grey mid, white light).
3. **Red reads red-yellow** — it should stay a true red-orange.

### Root cause (confirmed in the shader)

`field = accent × (1 + dev × ghost)`, then an optional clamp `× targetLum / accentLum`.

- The **legibility clamp** (on in all of Dylan's shots, target 0.51) pins *every*
  color to the same field luminance → black/grey/off-white become one grey, and red
  is scaled up (red channel clips, green lifts) → the yellow wash. Cause of #2 and #3.
- The **eye reads the ghost as luminance variation ≈ `accentLum × ghost`**, so a
  fixed ghost is much weaker on low-luminance colors. Red `#FA4900` is
  `(0.98, 0.29, 0)` — blue is zero — so the photo modulates essentially one channel.
  Cause of #1.

## Decisions (Dylan)

- **Auto-calibrate per color** from a single "image strength" control (not manual
  per-color presets).
- **Keep red true to `#FA4900`** — no hue bias; retiring the clamp removes the wash.

## The calibration

Perceived ghost is held roughly constant by dividing by the color's luminance:

```
ghost(color) = clamp( imageStrength × K / max(colorLuminance, LUM_FLOOR), 0, GHOST_MAX )
```

- `colorLuminance = 0.299 r + 0.587 g + 0.114 b` (the same weight used everywhere).
- Starting constants (tuned empirically in verification): `K ≈ 0.22`,
  `LUM_FLOOR ≈ 0.14`, `GHOST_MAX ≈ 0.9`, default `imageStrength = 0.6`.
- The legibility **clamp is retired**, so every field renders true to its hex.

Approx. auto-ghost at default strength (0.6):

| Color | Luminance | Ghost |
|---|---|---|
| Red `#FA4900` | 0.46 | ~0.29 |
| Magenta | 0.66 | ~0.20 |
| Grey | 0.69 | ~0.19 |
| Lime | 0.86 | ~0.15 |
| Off-white | 0.96 | ~0.14 |
| Black | 0.10 | ~0.9 (capped) |

This gives red ~2× the ghost of the bright colors (more visible image, its own
"setting" for free), keeps neutrals at their true distinct luminances, and keeps red
exactly `#FA4900`. Black is inherently the most subtle (no luminance headroom) — an
accepted physical limit.

## Components

- **New** `lib/separator/calibrate.ts`: `computeGhostAmp(colorLuminance, imageStrength)`
  + exported constants (`GHOST_K`, `LUM_FLOOR`, `GHOST_MAX`). Pure, unit-tested.
  A small `luminance01([r,g,b])` already exists in palette.ts — reuse it.
- **Shader** `lib/separator/webgl/shaders.ts`: remove `uClamp`, `uTargetLum`,
  `uAccentLum` uniforms and the clamp line. Core `accent × (1 + dev × ghost)` + grain
  is unchanged.
- **Renderer** `lib/separator/webgl/renderer.ts`: drop `clamp`/`targetLum` from
  `RenderParams` and the uniform wiring. `ghostAmp` stays (now supplied per-render).
- **Core** `lib/separator/separator-core.ts`: drop `clamp`/`targetLum` from
  `SeparatorParams`, `treatPixel`, and `fieldMeanRGB255`. Update the mirror to match.
- **Store** `store/useSeparatorStore.ts`: remove `ghostAmp`, `clamp`, `targetLum`
  (+ setters); add `imageStrength` (default 0.6) + `setImageStrength`. Keep `grain255`,
  `seed`, `showHeadlines`, etc. Add a selector `selectGhostAmp(state)` that computes
  `computeGhostAmp(luminance01(hexToRgb01(accentHex)), imageStrength)`.
- **UI** `components/separator/Controls.tsx`: "Ghost amount" → "Image strength"
  (0–1, shown as %); remove the clamp toggle + target-luminance slider; rename the
  "Legibility" section to "Preview" keeping the Headline-overlay toggle. Recommended-
  headline badge unchanged.
- **Wiring**: `PreviewStage.tsx`, `Controls.tsx` (export), `BatchPanel.tsx` /
  `lib/separator/batch.ts`, and the dev harness in `app/tools/separator/page.tsx`
  all derive `ghostAmp` from `imageStrength` via the store selector / calibrate helper;
  drop `clamp`/`targetLum` from their render calls.

## Testing & verification

- Unit: `calibrate.test.ts` — inverse-luminance monotonicity, floor + cap behavior,
  and `ghost(red) > ghost(offwhite)` at equal strength.
- Update `separator-core.test.ts` for the removed clamp.
- Visual (the tuning loop): render all six colors on a real base photo in the browser;
  confirm (a) the ghost reads consistently across colors, (b) each field's mean RGB
  still equals its brand hex (±2) via the dev `__exportTest` harness, (c) black/grey/
  off-white are visibly distinct and red is true (not yellow). Tune `K`/`LUM_FLOOR`/
  `GHOST_MAX` from what the renders show.
- Gate: `npm run typecheck` / `test` / `validate` / `build` green.

## Out of scope

- Manual per-color overrides (auto-calibration only, per Dylan).
- Any change to brand hexes or the accent-logic tokens.
- AI base generation (still deferred).
