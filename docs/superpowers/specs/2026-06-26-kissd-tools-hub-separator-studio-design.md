# kissd-design → tools hub, with the separator studio as tool #1

Date: 2026-06-26
Status: approved design, pending spec review

## 1. Goal

Turn `kissd-design` from a static design-system guide into a **hub for a suite of
KISSD design tools**. The existing human-readable guide becomes one tab; the
**separator studio** (currently a standalone app in `~/Projects/kissd-color-images`)
becomes the first tool, integrated as a route and rebuilt on the canonical
design-system tool-mode. This is v1 of an ongoing suite — the structure must make
adding tool #2, #3, … cheap.

The separator studio turns a base photo into a flat brand-color section-separator:
the photo reads as a faint ghost under a solid KISSD color field, with film grain,
exported print-clean. The treatment algorithm is already calibrated and must not
change.

## 2. Decisions (settled with Dylan)

- **Architecture: unified Next.js hub (option A).** Evolve `kissd-design` into a
  Next.js App Router app. One repo, one Vercel deploy. The token canon is preserved
  and consumed by the app like any other consumer.
- **Tool v1 scope: restyle + integrate + batch.** Bring the working tool into the
  hub, rebuild its UI on tool-mode, and add the spec'd batch (one base × all 6
  colors → zip). AI base-generation is **deferred** (see §10).
- **Guide: port as-is, wrapped in the hub shell.** Move today's guide into the app
  under the shared nav, keeping its current look and content. Visual refresh later.
- **One accent in the studio: orange (red KISSD).** Per tool-mode restraint. Lime is
  not used (it must be earned by live/interactive state; nothing here qualifies).

## 3. Architecture & repo structure

`kissd-design` becomes a Next.js App Router app. The canon (`tokens/`, `scripts/`,
`css/`, `tailwind/`, `patterns/`) is unchanged and is consumed by the app.

```
kissd-design/
  tokens/                        canon — UNCHANGED (source of truth)
  scripts/build.mjs              runs as `prebuild` → regenerates css + preset
  scripts/validate-*.mjs         kept; validate-docs retargeted to the ported guide
  css/kissd.css                  generated; imported once globally (.type-* / .tool-*)
  tailwind/preset.ts             generated; consumed by the app's Tailwind
  patterns/                      UNCHANGED

  app/                           NEW (App Router)
    layout.tsx                   hub shell: shared header + tab nav; imports css/kissd.css + globals
    globals.css                  minimal app-level CSS (consumes tokens; tool-mode range-slider styling)
    page.tsx                     hub home / overview (minimal v1)
    system/page.tsx              design-system guide (ported from docs/index.html)
    system/guide-client.tsx      'use client' — token search + copy-to-clipboard
    tools/page.tsx               tools index (cards; room for future tools)
    tools/separator/page.tsx     separator studio
  components/
    hub/                         Header, TabNav, ToolShell
    separator/                   migrated + restyled studio UI
  lib/separator/                 migrated WebGL/logic AS-IS (zero algorithm change)
  store/useSeparatorStore.ts     migrated (+ batch state)

  vercel.json                    buildCommand → next build (prebuild runs build.mjs)
  docs/index.html, docs/guide.css   archived (no longer the deployed site)
```

Route → surface map:

| Route | Surface | Mode |
|---|---|---|
| `/` | Hub overview / landing | tool-mode chrome |
| `/system` | Design-system guide (ported) | its existing brand/display look |
| `/tools` | Tools index (cards) | tool-mode |
| `/tools/separator` | Separator studio | tool-mode |

## 4. Build, token pipeline & deploy

- **Canon untouched.** `scripts/build.mjs` runs as an npm `prebuild` step so
  `css/kissd.css` and `tailwind/preset.ts` are always fresh before `next build`.
- **App consumes the system the normal way.** `app/layout.tsx` imports
  `css/kissd.css` for `.type-*` / `.tool-*` and the CSS custom properties. The
  studio drops its ad-hoc `@theme` (from the old `globals.css`) and uses real
  tool-mode tokens. Tailwind v4 (`@tailwindcss/postcss`) stays; the kissd preset is
  available for `kissd-*` utilities.
- **package.json** gains `next`, `react`, `react-dom`, `zustand`, `jszip`,
  `lucide-react`; keeps `@kissd/design` name, `private: true`, the `exports` map,
  and the existing `validate*` scripts. Scripts: `dev` = `next dev`;
  `prebuild` = `node scripts/build.mjs` (the npm `prebuild` hook auto-runs before
  `build`); `build` = `next build`; `start` = `next start`; `typecheck`, `test`
  unchanged. The standalone token build stays available as `build:tokens` so
  `validate`/CI can regenerate without Next.
- **Vercel.** `vercel.json`: `buildCommand` → `npm run build` (which fires the
  `prebuild` token build, then `next build`); remove `outputDirectory: docs`; keep
  `cleanUrls`. Same Vercel project, deploys to kissd-design.vercel.app.
- **Validators retargeted.** `validate-tokens` and `validate-contrast` are
  unchanged. `validate-generated` still checks `css/kissd.css` + `tailwind/preset.ts`
  (+ keeps regenerating `docs/kissd.css` or drops that copy — see §11).
  `validate-docs` is retargeted from `docs/index.html` to the ported guide source
  (`app/system/page.tsx` markup, or the rendered route) so its anchor/contrast/
  copy-affordance/smart-quote/pill-placement checks keep their teeth.

## 5. Hub shell

- **Header** (`components/hub/Header.tsx`): near-black chrome bar (`#191919`),
  lowercase `kissd` wordmark left, tab nav right.
- **Tabs** (`components/hub/TabNav.tsx`): `Overview` (`/`), `Design system`
  (`/system`), `Tools` (`/tools`, active for any `/tools/*`). Active tab marked with
  an orange underline. Keyboard-focusable, visible focus.
- **ToolShell** (`components/hub/ToolShell.tsx`): breadcrumb (e.g.
  `Tools / Separator studio`) + content slot, used by every tool page so tools are
  visually consistent and new tools drop in uniformly.
- `app/layout.tsx` renders Header + tab nav around all routes; tool pages add
  ToolShell. Brand display type for the wordmark; sentence-case nav.
- The studio is no longer full-screen `h-screen`; it lives inside the hub chrome.

## 6. Separator studio — features (nothing dropped)

Migrated from `kissd-color-images`, restyled to tool-mode. Full inventory:

- **Base photo input** — drag-drop, paste-anywhere, click-to-pick; thumbnail +
  dimensions; replace/remove. (`Dropzone`)
- **Brand color** — 6 swatches (black, red, magenta, lime, off-white, grey) + custom
  hex (color picker + text field, normalized).
- **Auto headline recommendation** — luminance rule (relative luminance < ~0.5 →
  white headline, else black), shown as a badge.
- **Treatment** — Ghost amount slider (default 0.42), Grain slider (σ, default 7).
- **Format** — aspect (16:9 default, 1:1, 4:5, 9:16), resolution (1K / 2K default /
  4K). Live output-dimension readout.
- **Legibility group (preserved exactly — explicit user requirement):**
  - **Headline overlay** toggle — drops sample **black + white** headlines over the
    live field for readability comparison before export.
  - **Legibility clamp** toggle — pins field mean luminance to a target (off by
    default; shifts off the true brand hex).
  - **Target luminance** slider (default 0.62) — active only when clamp is on.
- **Live preview** — WebGL2, cover-fit, percentile-normalized centered ghost, grain;
  seeded so preview and export match pixel-for-pixel.
- **Export** — PNG / JPG at chosen resolution; filename `sep_{color}_{w}x{h}.{ext}`.
- **Batch (NEW)** — render the current base across all 6 brand colors at current
  treatment/format settings and export as a single `.zip` (see §7).
- **Calibrated pipeline preserved** — `lib/separator/*` (renderer, shaders, stats,
  palette, dimensions, image, separator-core) moves verbatim; the existing unit test
  (`separator-core.test.ts`) and the dev export-fidelity harness move with it (the
  harness stays gated behind `NODE_ENV !== 'production'`).

Acceptance for the treatment is unchanged: in true-color mode the rendered field's
mean RGB equals the brand hex (±2); full-bleed, no border/vignette; export matches
preview.

## 7. State & data flow (batch)

- Store (`store/useSeparatorStore.ts`, zustand) keeps its current shape (image,
  stats-by-aspect, colorKey, customHex, ghostAmp, grain255, aspect, resolution,
  clamp, targetLum, seed, showHeadlines, exportFormat) and selectors.
- **Batch addition:** an async action that, for each of the 6 `PALETTE_ORDER`
  colors, calls the existing `renderToBlob(...)` at the current settings/output dims,
  collects blobs, builds a zip with `jszip`, and downloads
  `kissd-separators_{w}x{h}.zip` containing `sep_{color}_{w}x{h}.{ext}` per color.
  Reuses `ensureStats(aspect)` and the same render path as single export — no new
  image math. Track `batchBusy` for UI state.
- No backend. Everything is client-side. (`renderToBlob` already renders the same
  shader to an offscreen canvas at full resolution.)

## 8. Restyle mapping (ad-hoc theme → tool-mode)

| Current | Tool-mode target |
|---|---|
| ad-hoc `--color-bg/surface` + white/opacity | `--tool-bg`, `--tool-panel`, `--tool-ink`, `--tool-muted`, `--tool-line` |
| custom section headers | `.tool-label` / small muted labels (sentence case) |
| `SegButton` | `.tool-chip` / `.tool-chip-active` (`aria-pressed`) |
| export button (red) | `.tool-button-primary`; secondary → `.tool-button-secondary` |
| hex text input | `.tool-input` |
| dropzone | `.tool-card` with dashed `--tool-line` border |
| lime slider thumbs / toggles | orange (single accent); range slider styled at app level using tokens |
| uppercase tracked labels | sentence case (tool-mode) |

Headings use `.tool-heading` / `.tool-subheading`. Motion is micro only
(0.3s, `--kissd-ease`); honor `prefers-reduced-motion`.

## 9. Validation, testing & production-readiness

- `npm run typecheck` (tsc --noEmit) clean.
- `npm run test` (vitest) — existing separator-core test passes after move; add a
  small batch-zip test if practical.
- `npm run validate` — tokens + contrast unchanged; docs retargeted; generated drift
  check passes.
- `next build` succeeds; app runs; studio renders and exports; batch zip downloads.
- Deploy to the existing Vercel project; verify `/`, `/system`, `/tools`,
  `/tools/separator` and cleanUrls.

## 10. Out of scope for v1

- **AI base-image generation** — deferred to a later phase. When built, it uses
  **Nano Banana 2 (Google Gemini)** per Dylan's standing default — not Higgsfield as
  the original prompt said — behind a server route with the app fully functional
  from uploads alone.
- **Visual refresh of the guide** — ported as-is now; redesign later.
- **Additional tools** — the hub is structured for them, but only the separator
  ships in v1.

## 11. Open micro-decisions (defaults unless changed)

- Keep `docs/index.html` + `docs/guide.css` archived in-repo (not deleted) as the
  pre-hub reference. Default: keep.
- `docs/kissd.css` generated copy: keep generating it (harmless) or drop now that the
  guide is a route importing `css/kissd.css`. Default: drop the copy and update
  `build.mjs` + `validate-generated` accordingly.
- Overview/landing (`/`) content: minimal v1 (hub intro + cards linking to Design
  system and Tools). Default: minimal.
- Tab labels: `Overview · Design system · Tools`. Default as shown.

## 12. Risks & mitigations

- **Guide port + validate-docs retarget** is the main risk to canon. Mitigation:
  keep the guide markup intact (mechanical HTML→route), re-run validate-docs against
  the new source, diff rendered output against today's guide.
- **Mixing the token build with Next build.** Mitigation: token build as `prebuild`;
  `validate-generated` guards drift.
- **Tailwind v4 in the canon repo.** Mitigation: app-scoped config; prefer importing
  `css/kissd.css` over re-deriving tokens.
- **Migration fidelity.** The shader/stats math moves verbatim; the export-fidelity
  harness + unit test verify the calibrated look survives the move.

## 13. Migration source

`~/Projects/kissd-color-images` (Next 16 / React 19 / Tailwind v4 / zustand / WebGL2;
not a git repo). It is the source we migrate `lib/`, `store/`, `components/`, and the
page logic from, then retire. The calibrated reference (`files/kissd_separator.py`,
`files/CLAUDE_CODE_PROMPT.md`, ref images) stays as the algorithm's source of truth.
