# kissd tools hub + separator studio (v1) — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Evolve `kissd-design` into a Next.js App Router hub (Overview · Design system · Tools), port the existing guide in, and integrate the separator studio as tool #1 — rebuilt on the design-system tool-mode and extended with batch (one base × all 6 colors → zip).

**Architecture:** One Next.js app in the `kissd-design` repo. The token canon (`tokens/`, `scripts/build.mjs`, validators, `css/kissd.css`, `tailwind/preset.ts`) is preserved and consumed by the app; `build.mjs` runs as a `prebuild` step. The studio's calibrated WebGL pipeline migrates verbatim from `~/Projects/kissd-color-images`; only the surrounding UI is restyled to tool-mode. One Vercel deploy.

**Tech Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4 (`@tailwindcss/postcss`), Zustand 5, WebGL2, JSZip, lucide-react, Vitest.

**Spec:** `docs/superpowers/specs/2026-06-26-kissd-tools-hub-separator-studio-design.md`

**Migration source:** `~/Projects/kissd-color-images` (referred to below as `$SRC`). Set `SRC=~/Projects/kissd-color-images` in your shell. It is not a git repo; copy files with `cp`.

---

## Phase 0 — Pre-flight

### Task 0: Branch + baseline

**Files:** none (git + sanity).

- [ ] **Step 1: Confirm clean tree and branch**

Run:
```bash
cd ~/Projects/kissd-design
git status --short
git checkout -b tools-hub
```
Expected: clean tree, now on `tools-hub`.

- [ ] **Step 2: Snapshot the canon validators still pass**

Run: `npm run validate`
Expected: tokens, contrast, docs, generated all `✓`. (This is the green baseline we must keep green.)

- [ ] **Step 3: Record the source inventory**

Run:
```bash
SRC=~/Projects/kissd-color-images
ls "$SRC"/lib "$SRC"/lib/webgl "$SRC"/components "$SRC"/store
```
Expected: lists `dimensions.ts download.ts image.ts palette.ts separator-core.ts separator-core.test.ts stats.ts webgl/`, `renderer.ts shaders.ts`, `Controls.tsx Dropzone.tsx PreviewStage.tsx ui.tsx`, `useSeparatorStore.ts`.

---

## Phase 1 — Next.js foundation

End state: `npm run dev` serves a hub with a sticky header + working tabs; `/`, `/tools` render; `next build` succeeds; `npm run validate` still green.

### Task 1: Add Next/React deps and scripts

**Files:** Modify `package.json`

- [ ] **Step 1: Add dependencies and scripts**

Edit `package.json`. Keep `name`, `version`, `private`, `type: "module"`, `description`, `files`, `exports` as-is. Replace the `scripts` block and add `dependencies`/`devDependencies` (merge with existing devless setup):

```json
{
  "scripts": {
    "dev": "next dev",
    "prebuild": "node scripts/build.mjs",
    "build": "next build",
    "start": "next start",
    "build:tokens": "node scripts/build.mjs",
    "typecheck": "tsc --noEmit",
    "test": "vitest run",
    "test:watch": "vitest",
    "validate:tokens": "node scripts/validate-tokens.mjs",
    "validate:contrast": "node scripts/validate-contrast.mjs",
    "validate:docs": "node scripts/validate-docs.mjs",
    "validate:generated": "node scripts/validate-generated.mjs",
    "validate": "npm run build:tokens && npm run validate:tokens && npm run validate:contrast && npm run validate:docs && npm run validate:generated"
  },
  "dependencies": {
    "jszip": "^3.10.1",
    "lucide-react": "^1.11.0",
    "next": "^16.2.4",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "zustand": "^5.0.2"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "^4.0.0",
    "@types/node": "^22",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "tailwindcss": "^4.0.0",
    "typescript": "^5",
    "vitest": "^4.1.5"
  }
}
```

Note: `validate` now runs `build:tokens` (the standalone token build) first so `validate:generated` compares against fresh output without needing `next build`.

- [ ] **Step 2: Install**

Run: `npm install`
Expected: lockfile written, no peer errors that block install.

- [ ] **Step 3: Commit**

```bash
git add package.json package-lock.json
git commit -m "build: add Next.js/React/zustand/jszip deps and hub scripts"
```

### Task 2: TypeScript + Next + PostCSS + Vitest config

**Files:** Create `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `vitest.config.ts`, `next-env.d.ts`; Modify `.gitignore`

- [ ] **Step 1: Create `tsconfig.json`**

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "react-jsx",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules", "scripts"]
}
```

Note: `scripts` is excluded so the `.mjs` token build/validators aren't typechecked.

- [ ] **Step 2: Create `next.config.ts`**

```ts
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Client-side tools (WebGL runs in the browser). Nothing exotic.
}

export default nextConfig
```

- [ ] **Step 3: Create `postcss.config.mjs`**

```js
const config = {
  plugins: {
    '@tailwindcss/postcss': {},
  },
}

export default config
```

- [ ] **Step 4: Create `vitest.config.ts`**

```ts
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'node',
    include: ['lib/**/*.test.ts'],
  },
})
```

- [ ] **Step 5: Create `next-env.d.ts`**

```ts
/// <reference types="next" />
/// <reference types="next/image-types/global" />
```

- [ ] **Step 6: Update `.gitignore`**

Append (if not already present):
```
/.next/
/node_modules/
next-env.d.ts
*.tsbuildinfo
```

- [ ] **Step 7: Commit**

```bash
git add tsconfig.json next.config.ts postcss.config.mjs vitest.config.ts next-env.d.ts .gitignore
git commit -m "build: add TypeScript, Next, PostCSS, Vitest config"
```

### Task 3: Global stylesheet (Tailwind + token consumption + tool-mode slider)

**Files:** Create `app/globals.css`

- [ ] **Step 1: Create `app/globals.css`**

```css
@import "tailwindcss";
@import "../css/kissd.css";

html,
body {
  -webkit-font-smoothing: antialiased;
  font-family: var(--kissd-font-stack);
}

.tool-range {
  -webkit-appearance: none;
  appearance: none;
  background: transparent;
  height: 22px;
  width: 100%;
  cursor: pointer;
}
.tool-range::-webkit-slider-runnable-track { height: 2px; background: var(--tool-line-strong); border-radius: 2px; }
.tool-range::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  margin-top: -7px;
  height: 14px;
  width: 14px;
  border-radius: 9999px;
  background: var(--tool-accent);
  border: 2px solid var(--tool-bg);
  transition: transform 0.12s var(--kissd-ease);
}
.tool-range::-webkit-slider-thumb:hover { transform: scale(1.15); }
.tool-range::-moz-range-track { height: 2px; background: var(--tool-line-strong); border-radius: 2px; }
.tool-range::-moz-range-thumb { height: 14px; width: 14px; border: 2px solid var(--tool-bg); border-radius: 9999px; background: var(--tool-accent); }
.tool-range:disabled { opacity: 0.4; }

.checker {
  background-image:
    linear-gradient(45deg, rgba(255,255,255,0.04) 25%, transparent 25%),
    linear-gradient(-45deg, rgba(255,255,255,0.04) 25%, transparent 25%),
    linear-gradient(45deg, transparent 75%, rgba(255,255,255,0.04) 75%),
    linear-gradient(-45deg, transparent 75%, rgba(255,255,255,0.04) 75%);
  background-size: 24px 24px;
  background-position: 0 0, 0 12px, 12px -12px, -12px 0;
}
```

- [ ] **Step 2: Commit**

```bash
git add app/globals.css
git commit -m "feat: app global stylesheet consuming kissd tokens + tool-mode range slider"
```

### Task 4: Hub shell — Header + TabNav + ToolShell

**Files:** Create `components/hub/Header.tsx`, `components/hub/TabNav.tsx`, `components/hub/ToolShell.tsx`

- [ ] **Step 1: Create `components/hub/TabNav.tsx`**

```tsx
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const TABS = [
  { href: '/', label: 'Overview', match: (p: string) => p === '/' },
  { href: '/system', label: 'Design system', match: (p: string) => p.startsWith('/system') },
  { href: '/tools', label: 'Tools', match: (p: string) => p.startsWith('/tools') },
]

export function TabNav() {
  const pathname = usePathname()
  return (
    <nav className="flex gap-5 text-[13px]" aria-label="Hub sections">
      {TABS.map((t) => {
        const active = t.match(pathname)
        return (
          <Link
            key={t.href}
            href={t.href}
            aria-current={active ? 'page' : undefined}
            className={
              active
                ? 'border-b-2 border-[var(--tool-accent)] pb-1 text-[var(--color-kissd-offwhite)]'
                : 'border-b-2 border-transparent pb-1 text-[var(--tool-faint)] transition-colors hover:text-[var(--tool-muted)]'
            }
          >
            {t.label}
          </Link>
        )
      })}
    </nav>
  )
}
```

- [ ] **Step 2: Create `components/hub/Header.tsx`**

```tsx
import Link from 'next/link'
import { TabNav } from './TabNav'

export function Header() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between border-b border-[var(--tool-line)] bg-[var(--color-kissd-black)] px-5 py-3">
      <Link
        href="/"
        className="text-[17px] tracking-[0.01em] text-[var(--color-kissd-offwhite)]"
      >
        kissd
      </Link>
      <TabNav />
    </header>
  )
}
```

- [ ] **Step 3: Create `components/hub/ToolShell.tsx`**

```tsx
import type { ReactNode } from 'react'

export function ToolShell({
  breadcrumb,
  children,
}: {
  breadcrumb: string
  children: ReactNode
}) {
  return (
    <div className="tool-surface flex min-h-0 flex-1 flex-col">
      <div className="shrink-0 border-b border-[var(--tool-line)] px-5 py-2 text-[11px] text-[var(--tool-faint)]">
        {breadcrumb}
      </div>
      {children}
    </div>
  )
}
```

- [ ] **Step 4: Commit**

```bash
git add components/hub
git commit -m "feat: hub shell — Header, TabNav, ToolShell"
```

### Task 5: Root layout + Overview + Tools index

**Files:** Create `app/layout.tsx`, `app/page.tsx`, `app/tools/page.tsx`

- [ ] **Step 1: Create `app/layout.tsx`**

```tsx
import type { Metadata } from 'next'
import './globals.css'
import { Header } from '@/components/hub/Header'

export const metadata: Metadata = {
  title: 'kissd — design hub',
  description: 'The KISSD design system and tools.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-[var(--tool-bg)] text-[var(--tool-ink)]">
        <Header />
        <div className="flex min-h-0 flex-1 flex-col">{children}</div>
      </body>
    </html>
  )
}
```

- [ ] **Step 2: Create `app/page.tsx` (Overview)**

```tsx
import Link from 'next/link'

const CARDS = [
  { href: '/system', title: 'Design system', body: 'Colors, type, spacing, motion, patterns — the source of truth.' },
  { href: '/tools/separator', title: 'Separator studio', body: 'Flat brand-color section separators with a ghosted base photo.' },
]

export default function HomePage() {
  return (
    <main className="tool-surface flex-1 px-6 py-12 md:px-10">
      <div className="mx-auto max-w-3xl">
        <h1 className="tool-heading">kissd design hub</h1>
        <p className="tool-body tool-muted mt-3 max-w-xl">
          The design system and the tools built on it. One source of truth, one place to work.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {CARDS.map((c) => (
            <Link key={c.href} href={c.href} className="tool-card block transition-colors hover:border-[var(--tool-accent)]">
              <h2 className="tool-subheading">{c.title}</h2>
              <p className="tool-body tool-muted mt-2">{c.body}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}
```

- [ ] **Step 3: Create `app/tools/page.tsx` (Tools index)**

```tsx
import Link from 'next/link'
import { ToolShell } from '@/components/hub/ToolShell'

const TOOLS = [
  { href: '/tools/separator', title: 'Separator studio', body: 'Flat brand-color section separators with a ghosted base photo + grain.' },
]

export default function ToolsPage() {
  return (
    <ToolShell breadcrumb="Tools">
      <main className="px-6 py-10 md:px-10">
        <div className="mx-auto max-w-3xl">
          <h1 className="tool-heading">Tools</h1>
          <p className="tool-body tool-muted mt-2">KISSD design tools. More on the way.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {TOOLS.map((t) => (
              <Link key={t.href} href={t.href} className="tool-card block transition-colors hover:border-[var(--tool-accent)]">
                <h2 className="tool-subheading">{t.title}</h2>
                <p className="tool-body tool-muted mt-2">{t.body}</p>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </ToolShell>
  )
}
```

- [ ] **Step 4: Verify dev + build**

Run: `npm run dev` → open http://localhost:3000 ; click tabs (Overview ↔ Tools). Stop dev. Then:
Run: `npm run build`
Expected: build succeeds; `/` and `/tools` compile. (`/system` and `/tools/separator` come in later phases — links to them 404 until then; that's fine.)

- [ ] **Step 5: Commit**

```bash
git add app/layout.tsx app/page.tsx app/tools/page.tsx
git commit -m "feat: root layout, overview, and tools index"
```

---

## Phase 2 — Port the design-system guide

End state: `/system` renders today's guide under the hub shell, with working token search + copy; `npm run validate` green with `validate-docs` retargeted.

### Task 6: Move guide markup and CSS into the app

**Files:** Create `app/system/guide-markup.ts`, `app/system/guide.css`

- [ ] **Step 1: Copy the guide CSS**

Run: `cp docs/guide.css app/system/guide.css`

- [ ] **Step 2: Create `app/system/guide-markup.ts`**

Create the file with this exact wrapper, then paste the guide body **verbatim** between the backticks:

```ts
export const GUIDE_HTML = String.raw`
PASTE_HERE
`
```

Replace `PASTE_HERE` with the inner content of `docs/index.html` **from line 19 (`<header class="masthead">`) up to but NOT including the `<script>` block** (the search/copy script — that becomes `guide-client.tsx` in Task 7). Include the masthead, the sticky TOC `<nav>`, and all `<section>`s through the end of body content. Do not include `<!doctype>`, `<html>`, `<head>`, `<body>`, or the trailing `<script>`/`</body>`/`</html>`.

Because this is `String.raw`, backslashes are safe. Then verify no unescaped backticks or `${` remain:

Run: `grep -nE '`|\$\{' app/system/guide-markup.ts | grep -v 'GUIDE_HTML = String.raw'`
Expected: no output. If any line prints, escape that backtick as ``` and that `${` as `${` inside the string.

- [ ] **Step 3: Commit**

```bash
git add app/system/guide-markup.ts app/system/guide.css
git commit -m "feat: bring design-guide markup and css into the app"
```

### Task 7: Guide client behavior (search + copy)

**Files:** Create `app/system/guide-client.tsx`

- [ ] **Step 1: Create `app/system/guide-client.tsx`**

Port the behavior from the `<script>` at the bottom of `docs/index.html` (token search filter + copy-to-clipboard). This is the faithful port:

```tsx
'use client'

import { useEffect } from 'react'

export function GuideClient() {
  useEffect(() => {
    const searchInput = document.querySelector<HTMLInputElement>('#token-search')
    const searchable = [
      ...document.querySelectorAll<HTMLElement>(
        '.token-searchable, .specimen, .pattern-card, .token-table tr',
      ),
    ]

    const onSearch = () => {
      const q = (searchInput?.value || '').trim().toLowerCase()
      for (const el of searchable) {
        const hay = (el.getAttribute('data-search') || el.textContent || '').toLowerCase()
        el.style.display = !q || hay.includes(q) ? '' : 'none'
      }
    }
    searchInput?.addEventListener('input', onSearch)

    const onClick = (event: MouseEvent) => {
      const button = (event.target as HTMLElement).closest<HTMLElement>('[data-copy]')
      if (!button) return
      const value = button.getAttribute('data-copy') || ''
      void navigator.clipboard?.writeText(value)
      const prev = button.textContent
      button.textContent = 'Copied'
      window.setTimeout(() => {
        button.textContent = prev
      }, 1200)
    }
    document.addEventListener('click', onClick)

    return () => {
      searchInput?.removeEventListener('input', onSearch)
      document.removeEventListener('click', onClick)
    }
  }, [])

  return null
}
```

Note: confirm against the real script in `docs/index.html` (lines ~457–end). If the original uses different selectors or copy feedback text, match it exactly so `validate-docs` and behavior stay equivalent.

- [ ] **Step 2: Commit**

```bash
git add app/system/guide-client.tsx
git commit -m "feat: guide client — token search + copy-to-clipboard"
```

### Task 8: Guide route

**Files:** Create `app/system/page.tsx`

- [ ] **Step 1: Create `app/system/page.tsx`**

```tsx
import './guide.css'
import { GUIDE_HTML } from './guide-markup'
import { GuideClient } from './guide-client'

export const metadata = {
  title: 'kissd — design system',
  description: 'The KISSD design system: colors, type, spacing, motion, patterns.',
  robots: { index: false },
}

export default function SystemPage() {
  return (
    <div className="guide-root" style={{ background: 'var(--color-kissd-black)', minHeight: 'calc(100vh - 57px)' }}>
      <div dangerouslySetInnerHTML={{ __html: GUIDE_HTML }} />
      <GuideClient />
    </div>
  )
}
```

- [ ] **Step 2: Verify the guide renders**

Run: `npm run dev` → open http://localhost:3000/system
Expected: the full guide renders with its current look; the sticky TOC works; typing in token search filters swatches/specimens; Copy buttons copy hexes. Stop dev.

- [ ] **Step 3: Commit**

```bash
git add app/system/page.tsx
git commit -m "feat: /system route renders the ported guide under the hub shell"
```

### Task 9: Retarget `validate-docs` to the ported guide

**Files:** Modify `scripts/validate-docs.mjs`

- [ ] **Step 1: Repoint the file reads**

In `scripts/validate-docs.mjs`, change the three source reads at the top from:
```js
const html = readFileSync(join(root, "docs/index.html"), "utf8");
const css = readFileSync(join(root, "docs/guide.css"), "utf8");
const generatedCss = readFileSync(join(root, "docs/kissd.css"), "utf8");
```
to:
```js
const html = readFileSync(join(root, "app/system/guide-markup.ts"), "utf8");
const css = readFileSync(join(root, "app/system/guide.css"), "utf8");
const generatedCss = readFileSync(join(root, "css/kissd.css"), "utf8");
```

All existing checks (anchor/id integrity, duplicate ids, `data-copy`, `token-search`, sticky nav, `:focus-visible`, `.copy-token` positioning, no inline `type-tag-pill`, `.tool-surface` presence, smart-quote scan, BODY-pair contrast, `.pair small` opacity) operate on the markup string and still apply — the `String.raw` wrapper text does not interfere with the regexes.

- [ ] **Step 2: Run docs validation**

Run: `npm run validate:docs`
Expected: `✓ docs valid`. If it flags the wrapper (e.g. a stray `id=` inside `guide-markup.ts` that isn't real), confirm it's a true match in the pasted HTML; fix real issues in `app/system/guide-markup.ts`.

- [ ] **Step 3: Full validate**

Run: `npm run validate`
Expected: all four `✓`.

- [ ] **Step 4: Commit**

```bash
git add scripts/validate-docs.mjs
git commit -m "build: retarget validate-docs to the ported guide source"
```

---

## Phase 3 — Separator studio

End state: `/tools/separator` renders the studio in tool-mode with all original features + batch zip; the calibrated look is unchanged; the unit test passes.

### Task 10: Migrate the WebGL/logic library (verbatim)

**Files:** Create `lib/separator/{dimensions,download,image,palette,stats,separator-core}.ts`, `lib/separator/separator-core.test.ts`, `lib/separator/webgl/{renderer,shaders}.ts`; Create `public/base_test.png`

- [ ] **Step 1: Copy the library verbatim**

```bash
SRC=~/Projects/kissd-color-images
mkdir -p lib/separator/webgl public
cp "$SRC"/lib/dimensions.ts "$SRC"/lib/download.ts "$SRC"/lib/image.ts \
   "$SRC"/lib/palette.ts "$SRC"/lib/stats.ts "$SRC"/lib/separator-core.ts \
   "$SRC"/lib/separator-core.test.ts lib/separator/
cp "$SRC"/lib/webgl/renderer.ts "$SRC"/lib/webgl/shaders.ts lib/separator/webgl/
cp "$SRC"/public/base_test.png public/base_test.png
```

These files use only relative imports between siblings (e.g. `./shaders`), so moving the whole tree needs no edits inside them.

- [ ] **Step 2: Fix the test's import if it uses an alias**

Run: `grep -n "@/lib" lib/separator/separator-core.test.ts || echo "no alias imports"`
If it imports `@/lib/...`, rewrite to `@/lib/separator/...`:
```bash
sed -i '' 's#@/lib/#@/lib/separator/#g' lib/separator/separator-core.test.ts
```
(If it uses relative imports like `./separator-core`, leave it.)

- [ ] **Step 3: Run the migrated unit test**

Run: `npm run test`
Expected: the separator-core test passes (vitest `include: lib/**/*.test.ts` matches the new path).

- [ ] **Step 4: Commit**

```bash
git add lib/separator public/base_test.png
git commit -m "feat: migrate separator WebGL pipeline + logic verbatim"
```

### Task 11: Migrate the store (path fixes only)

**Files:** Create `store/useSeparatorStore.ts`

- [ ] **Step 1: Copy and repoint imports**

```bash
SRC=~/Projects/kissd-color-images
mkdir -p store
cp "$SRC"/store/useSeparatorStore.ts store/useSeparatorStore.ts
sed -i '' 's#@/lib/#@/lib/separator/#g' store/useSeparatorStore.ts
```

This rewrites `@/lib/image`, `@/lib/stats`, `@/lib/dimensions`, `@/lib/palette` to `@/lib/separator/...`. The store keeps its current shape and selectors (`selectAccentHex`, `selectHeadline`, `selectColorSlug`). No batch state is added to the store — batch is a standalone helper (Task 14).

- [ ] **Step 2: Typecheck the store in isolation**

Run: `npx tsc --noEmit`
Expected: no errors referencing `store/useSeparatorStore.ts` (component errors for not-yet-created files are fine at this point if any; re-run after Task 13).

- [ ] **Step 3: Commit**

```bash
git add store/useSeparatorStore.ts
git commit -m "feat: migrate separator store (repointed to lib/separator)"
```

### Task 12: Restyle the shared UI primitives to tool-mode

**Files:** Create `components/separator/ui.tsx`

- [ ] **Step 1: Create `components/separator/ui.tsx`**

```tsx
'use client'

import type { ReactNode } from 'react'

export function Section({
  title,
  children,
  hint,
}: {
  title: string
  children: ReactNode
  hint?: string
}) {
  return (
    <section className="border-t border-[var(--tool-line)] px-5 py-4">
      <div className="mb-3 flex items-baseline justify-between">
        <h3 className="tool-label">{title}</h3>
        {hint ? <span className="text-[11px] text-[var(--tool-faint)]">{hint}</span> : null}
      </div>
      {children}
    </section>
  )
}

export function Chip({
  active,
  onClick,
  children,
  title,
}: {
  active: boolean
  onClick: () => void
  children: ReactNode
  title?: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      aria-pressed={active}
      className="tool-chip flex-1"
    >
      {children}
    </button>
  )
}

export function LabeledSlider({
  label,
  value,
  display,
  min,
  max,
  step,
  onChange,
  disabled,
}: {
  label: string
  value: number
  display: string
  min: number
  max: number
  step: number
  onChange: (v: number) => void
  disabled?: boolean
}) {
  return (
    <div className={`flex flex-col gap-1 ${disabled ? 'opacity-40' : ''}`}>
      <div className="flex items-baseline justify-between text-xs">
        <span className="text-[var(--tool-muted)]">{label}</span>
        <span className="text-[11px] tabular-nums text-[var(--tool-faint)]">{display}</span>
      </div>
      <input
        className="tool-range"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(parseFloat(e.target.value))}
      />
    </div>
  )
}

export function Toggle({
  label,
  checked,
  onChange,
  hint,
}: {
  label: string
  checked: boolean
  onChange: (v: boolean) => void
  hint?: string
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      aria-pressed={checked}
      className="flex w-full items-center justify-between gap-3 text-left"
    >
      <span className="flex flex-col">
        <span className="text-xs text-[var(--tool-ink)]">{label}</span>
        {hint ? <span className="text-[11px] text-[var(--tool-faint)]">{hint}</span> : null}
      </span>
      <span
        className={`relative h-4 w-7 shrink-0 rounded-full transition-colors ${
          checked ? 'bg-[var(--tool-accent)]' : 'bg-white/15'
        }`}
      >
        <span
          className={`absolute top-0.5 h-3 w-3 rounded-full bg-[var(--tool-bg)] transition-all ${
            checked ? 'left-3.5' : 'left-0.5'
          }`}
        />
      </span>
    </button>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add components/separator/ui.tsx
git commit -m "feat: tool-mode UI primitives for the studio (Section, Chip, slider, toggle)"
```

### Task 13: Restyle Dropzone + PreviewStage to tool-mode

**Files:** Create `components/separator/Dropzone.tsx`, `components/separator/PreviewStage.tsx`

- [ ] **Step 1: Create `components/separator/Dropzone.tsx`**

Copy the original from `$SRC/components/Dropzone.tsx`, repoint imports (`@/lib/` → `@/lib/separator/`), and swap the ad-hoc colors for tool tokens. Full file:

```tsx
'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ImagePlus, X } from 'lucide-react'
import { imageFileFromDataTransfer, loadBaseImage } from '@/lib/separator/image'
import { useSeparatorStore } from '@/store/useSeparatorStore'

export function Dropzone() {
  const image = useSeparatorStore((s) => s.image)
  const setImage = useSeparatorStore((s) => s.setImage)
  const clearImage = useSeparatorStore((s) => s.clearImage)

  const inputRef = useRef<HTMLInputElement | null>(null)
  const [dragOver, setDragOver] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const ingest = useCallback(
    async (file: File | null) => {
      if (!file) return
      setError(null)
      setBusy(true)
      try {
        const loaded = await loadBaseImage(file)
        setImage(loaded)
      } catch (e) {
        setError((e as Error).message)
      } finally {
        setBusy(false)
      }
    },
    [setImage],
  )

  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const file = imageFileFromDataTransfer(e.clipboardData)
      if (file) {
        e.preventDefault()
        void ingest(file)
      }
    }
    window.addEventListener('paste', onPaste)
    return () => window.removeEventListener('paste', onPaste)
  }, [ingest])

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between">
        <span className="tool-label">Base photo</span>
        {image ? (
          <button
            type="button"
            onClick={clearImage}
            className="flex items-center gap-1 text-[10px] text-[var(--tool-faint)] transition-colors hover:text-[var(--tool-accent)]"
          >
            <X size={11} /> remove
          </button>
        ) : null}
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault()
          setDragOver(true)
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragOver(false)
          void ingest(imageFileFromDataTransfer(e.dataTransfer))
        }}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click()
        }}
        className={`group relative flex cursor-pointer items-center gap-3 rounded-[var(--tool-radius-card)] border border-dashed p-3 transition-colors ${
          dragOver
            ? 'border-[var(--tool-accent)] bg-[var(--tool-accent-soft)]'
            : 'border-[var(--tool-line-strong)] hover:border-[var(--tool-accent)]'
        }`}
      >
        {image ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={image.thumb}
              alt={image.name}
              className="h-14 w-14 shrink-0 rounded object-cover"
            />
            <div className="min-w-0 flex-1">
              <div className="truncate text-xs text-[var(--tool-ink)]">{image.name}</div>
              <div className="text-[10px] text-[var(--tool-faint)]">
                {image.width}×{image.height}px · click to replace
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded bg-[var(--tool-panel-2)]">
              <ImagePlus size={20} className="text-[var(--tool-faint)]" />
            </div>
            <div className="flex-1">
              <div className="text-xs text-[var(--tool-muted)]">
                {busy ? 'Loading…' : 'Drop, paste, or click'}
              </div>
              <div className="text-[10px] text-[var(--tool-faint)]">PNG / JPG / WebP</div>
            </div>
          </>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className="hidden"
          onChange={(e) => {
            void ingest(e.target.files?.[0] ?? null)
            e.target.value = ''
          }}
        />
      </div>
      {error ? <span className="text-[10px] text-[var(--tool-accent)]">{error}</span> : null}
    </div>
  )
}
```

- [ ] **Step 2: Create `components/separator/PreviewStage.tsx`**

Copy from `$SRC/components/PreviewStage.tsx`, repoint imports, swap the stage/error colors for tool tokens. The WebGL render effect and the headline-overlay logic are unchanged. Full file:

```tsx
'use client'

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { SeparatorRenderer } from '@/lib/separator/webgl/renderer'
import { aspectFraction } from '@/lib/separator/dimensions'
import { hexToRgb01 } from '@/lib/separator/palette'
import { selectAccentHex, selectHeadline, useSeparatorStore } from '@/store/useSeparatorStore'

const PREVIEW_MAX_EDGE = 2048
const SAMPLE_HEADLINE = ['TOP OF MIND,', 'BY INSTINCT']

export function PreviewStage() {
  const image = useSeparatorStore((s) => s.image)
  const aspect = useSeparatorStore((s) => s.aspect)
  const ghostAmp = useSeparatorStore((s) => s.ghostAmp)
  const grain255 = useSeparatorStore((s) => s.grain255)
  const clamp = useSeparatorStore((s) => s.clamp)
  const targetLum = useSeparatorStore((s) => s.targetLum)
  const seed = useSeparatorStore((s) => s.seed)
  const showHeadlines = useSeparatorStore((s) => s.showHeadlines)
  const ensureStats = useSeparatorStore((s) => s.ensureStats)
  const accentHex = useSeparatorStore(selectAccentHex)
  const headline = useSeparatorStore(selectHeadline)

  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const stageRef = useRef<HTMLDivElement | null>(null)
  const rendererRef = useRef<SeparatorRenderer | null>(null)
  const [avail, setAvail] = useState({ w: 0, h: 0 })
  const [glError, setGlError] = useState<string | null>(null)

  const frame = useMemo(() => {
    const ar = aspectFraction(aspect)
    if (!avail.w || !avail.h) return { w: 0, h: 0 }
    let w = avail.w
    let h = w / ar
    if (h > avail.h) {
      h = avail.h
      w = h * ar
    }
    return { w: Math.round(w), h: Math.round(h) }
  }, [avail, aspect])

  useLayoutEffect(() => {
    if (!canvasRef.current) return
    try {
      rendererRef.current = new SeparatorRenderer(canvasRef.current)
    } catch (e) {
      setGlError((e as Error).message)
    }
    return () => {
      rendererRef.current?.dispose()
      rendererRef.current = null
    }
  }, [])

  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const ro = new ResizeObserver(() => {
      setAvail({ w: el.clientWidth, h: el.clientHeight })
    })
    ro.observe(el)
    setAvail({ w: el.clientWidth, h: el.clientHeight })
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const r = rendererRef.current
    if (!r || !image) return
    r.setImage(image.bitmap, image.width, image.height)
  }, [image])

  useEffect(() => {
    const r = rendererRef.current
    if (!r || !image || frame.w === 0 || frame.h === 0) return
    const stats = ensureStats(aspect)
    if (!stats) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let bw = Math.round(frame.w * dpr)
    let bh = Math.round(frame.h * dpr)
    const long = Math.max(bw, bh)
    if (long > PREVIEW_MAX_EDGE) {
      const k = PREVIEW_MAX_EDGE / long
      bw = Math.round(bw * k)
      bh = Math.round(bh * k)
    }

    r.render(
      {
        accent: hexToRgb01(accentHex),
        lo: stats.lo,
        hi: stats.hi,
        gMean: stats.gMean,
        ghostAmp,
        grain: grain255 / 255,
        seed,
        clamp,
        targetLum,
      },
      bw,
      bh,
    )
  }, [image, aspect, accentHex, ghostAmp, grain255, clamp, targetLum, seed, frame, ensureStats])

  const fontPx = Math.max(14, Math.round(frame.w * 0.052))

  return (
    <div
      ref={stageRef}
      className="flex h-full w-full items-center justify-center bg-[var(--tool-bg)] p-6 md:p-10"
    >
      <div
        className="checker relative overflow-hidden rounded-md shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] ring-1 ring-[var(--tool-line)]"
        style={{
          width: frame.w || undefined,
          height: frame.h || undefined,
          backgroundColor: accentHex,
        }}
      >
        <canvas
          ref={canvasRef}
          className="block h-full w-full"
          style={{ display: image ? 'block' : 'none' }}
        />

        {!image ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <p
              className="px-6 font-light uppercase"
              style={{
                color: headline === 'white' ? '#F7F4EB' : '#191919',
                fontSize: Math.max(13, fontPx * 0.42),
                lineHeight: 1,
                letterSpacing: '0.02em',
              }}
            >
              Drop a base photo
              <br />
              to start
            </p>
          </div>
        ) : null}

        {image && showHeadlines ? (
          <div
            className="pointer-events-none absolute inset-0 flex flex-col justify-end gap-[0.6em] p-[5%]"
            style={{ fontSize: fontPx }}
          >
            <HeadlineSample color="#191919" label="black" />
            <HeadlineSample color="#F7F4EB" label="white" />
          </div>
        ) : null}

        {glError ? (
          <div className="absolute inset-0 flex items-center justify-center bg-black/80 p-6 text-center text-xs text-[var(--tool-accent)]">
            {glError}
          </div>
        ) : null}
      </div>
    </div>
  )
}

function HeadlineSample({ color, label }: { color: string; label: string }) {
  return (
    <div>
      <div
        className="mb-[0.4em] font-mono uppercase"
        style={{ color, fontSize: '0.2em', letterSpacing: '0.18em', opacity: 0.7 }}
      >
        {label} headline
      </div>
      <div
        className="font-light uppercase"
        style={{ color, lineHeight: 0.7, letterSpacing: '-0.01em' }}
      >
        {SAMPLE_HEADLINE.map((l) => (
          <div key={l}>{l}</div>
        ))}
      </div>
    </div>
  )
}
```

- [ ] **Step 3: Commit**

```bash
git add components/separator/Dropzone.tsx components/separator/PreviewStage.tsx
git commit -m "feat: restyle Dropzone + PreviewStage to tool-mode"
```

### Task 14: Batch helper (one base × all 6 colors → zip)

**Files:** Create `lib/separator/batch.ts`, `lib/separator/batch.test.ts`

- [ ] **Step 1: Write the failing test**

Create `lib/separator/batch.test.ts`:

```ts
import { describe, expect, it } from 'vitest'
import { batchZipName } from '@/lib/separator/batch'

describe('batchZipName', () => {
  it('names the zip by output dimensions', () => {
    expect(batchZipName(2560, 1440)).toBe('kissd-separators_2560x1440.zip')
  })
})
```

- [ ] **Step 2: Run it to confirm it fails**

Run: `npm run test -- batch`
Expected: FAIL — `batchZipName` is not exported / module not found.

- [ ] **Step 3: Create `lib/separator/batch.ts`**

```ts
import JSZip from 'jszip'
import { renderToBlob } from '@/lib/separator/webgl/renderer'
import { outputDims, type AspectRatio, type ResolutionTier } from '@/lib/separator/dimensions'
import { hexToRgb01, PALETTE, PALETTE_ORDER, PALETTE_SLUG } from '@/lib/separator/palette'
import { separatorFilename } from '@/lib/separator/download'
import type { LoadedImage } from '@/lib/separator/image'
import type { ImageStats } from '@/lib/separator/stats'

export interface BatchParams {
  image: LoadedImage
  stats: ImageStats
  aspect: AspectRatio
  resolution: ResolutionTier
  ghostAmp: number
  grain255: number
  seed: number
  clamp: boolean
  targetLum: number
  exportFormat: 'png' | 'jpg'
}

export function batchZipName(w: number, h: number): string {
  return `kissd-separators_${w}x${h}.zip`
}

/** Render the base across all six brand colors at the current settings → a single zip. */
export async function renderBatchZip(
  p: BatchParams,
): Promise<{ blob: Blob; filename: string }> {
  const { w, h } = outputDims(p.aspect, p.resolution)
  const type = p.exportFormat === 'png' ? 'image/png' : 'image/jpeg'
  const zip = new JSZip()

  for (const key of PALETTE_ORDER) {
    const blob = await renderToBlob(
      p.image.bitmap,
      p.image.width,
      p.image.height,
      {
        accent: hexToRgb01(PALETTE[key]),
        lo: p.stats.lo,
        hi: p.stats.hi,
        gMean: p.stats.gMean,
        ghostAmp: p.ghostAmp,
        grain: p.grain255 / 255,
        seed: p.seed,
        clamp: p.clamp,
        targetLum: p.targetLum,
      },
      w,
      h,
      type,
      0.95,
    )
    zip.file(separatorFilename(PALETTE_SLUG[key], w, h, p.exportFormat), blob)
  }

  const blob = await zip.generateAsync({ type: 'blob' })
  return { blob, filename: batchZipName(w, h) }
}
```

- [ ] **Step 4: Run the test to confirm it passes**

Run: `npm run test -- batch`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add lib/separator/batch.ts lib/separator/batch.test.ts
git commit -m "feat: batch helper — render all 6 brand colors into a zip"
```

### Task 15: BatchPanel component

**Files:** Create `components/separator/BatchPanel.tsx`

- [ ] **Step 1: Create `components/separator/BatchPanel.tsx`**

```tsx
'use client'

import { useState } from 'react'
import { Download, Loader2 } from 'lucide-react'
import { renderBatchZip } from '@/lib/separator/batch'
import { downloadBlob } from '@/lib/separator/download'
import { useSeparatorStore } from '@/store/useSeparatorStore'

export function BatchPanel() {
  const store = useSeparatorStore()
  const [busy, setBusy] = useState(false)

  const run = async () => {
    if (!store.image || busy) return
    setBusy(true)
    try {
      const stats = store.ensureStats(store.aspect)
      if (!stats) return
      const { blob, filename } = await renderBatchZip({
        image: store.image,
        stats,
        aspect: store.aspect,
        resolution: store.resolution,
        ghostAmp: store.ghostAmp,
        grain255: store.grain255,
        seed: store.seed,
        clamp: store.clamp,
        targetLum: store.targetLum,
        exportFormat: store.exportFormat,
      })
      downloadBlob(blob, filename)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <p className="text-[11px] text-[var(--tool-faint)]">
        This base × all 6 colors, exported together.
      </p>
      <button
        type="button"
        onClick={run}
        disabled={!store.image || busy}
        className="tool-button-secondary w-full disabled:cursor-not-allowed disabled:opacity-40"
      >
        {busy ? <Loader2 size={14} className="animate-spin" /> : <Download size={14} />}
        {busy ? 'Rendering set…' : 'Generate set → .zip'}
      </button>
    </div>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add components/separator/BatchPanel.tsx
git commit -m "feat: BatchPanel — generate the full color set as a zip"
```

### Task 16: Restyle Controls (rail) to tool-mode + wire batch

**Files:** Create `components/separator/Controls.tsx`

- [ ] **Step 1: Create `components/separator/Controls.tsx`**

Restyled from `$SRC/components/Controls.tsx`: imports repointed, ad-hoc colors → tool tokens, `SegButton` → `Chip`, export → `.tool-button-primary`, swatches keep brand hexes, and the new `BatchPanel` added as a section. Full file:

```tsx
'use client'

import { useState } from 'react'
import { Download, Loader2 } from 'lucide-react'
import { Dropzone } from './Dropzone'
import { BatchPanel } from './BatchPanel'
import { Chip, LabeledSlider, Section, Toggle } from './ui'
import {
  ASPECT_LABEL,
  ASPECT_ORDER,
  outputDims,
  RESOLUTION_LABEL,
  RESOLUTION_ORDER,
} from '@/lib/separator/dimensions'
import {
  hexToRgb01,
  normalizeHex,
  PALETTE,
  PALETTE_LABEL,
  PALETTE_ORDER,
} from '@/lib/separator/palette'
import { renderToBlob } from '@/lib/separator/webgl/renderer'
import { downloadBlob, separatorFilename } from '@/lib/separator/download'
import {
  selectAccentHex,
  selectColorSlug,
  selectHeadline,
  useSeparatorStore,
} from '@/store/useSeparatorStore'

export function Controls() {
  const store = useSeparatorStore()
  const accentHex = useSeparatorStore(selectAccentHex)
  const headline = useSeparatorStore(selectHeadline)
  const { w: outW, h: outH } = outputDims(store.aspect, store.resolution)
  const [hexDraft, setHexDraft] = useState(store.customHex)
  const [busy, setBusy] = useState(false)

  const onExport = async () => {
    if (!store.image || busy) return
    setBusy(true)
    try {
      const stats = store.ensureStats(store.aspect)
      if (!stats) return
      const { w, h } = outputDims(store.aspect, store.resolution)
      const ext = store.exportFormat
      const type = ext === 'png' ? 'image/png' : 'image/jpeg'
      const blob = await renderToBlob(
        store.image.bitmap,
        store.image.width,
        store.image.height,
        {
          accent: hexToRgb01(accentHex),
          lo: stats.lo,
          hi: stats.hi,
          gMean: stats.gMean,
          ghostAmp: store.ghostAmp,
          grain: store.grain255 / 255,
          seed: store.seed,
          clamp: store.clamp,
          targetLum: store.targetLum,
        },
        w,
        h,
        type,
        0.95,
      )
      downloadBlob(blob, separatorFilename(selectColorSlug(store), w, h, ext))
    } finally {
      setBusy(false)
    }
  }

  const commitHex = (raw: string) => {
    const norm = normalizeHex(raw)
    if (norm) {
      store.setCustomHex(norm)
      store.setColorKey('custom')
      setHexDraft(norm)
    }
  }

  return (
    <div className="flex h-full flex-col">
      <div className="px-5 pb-4 pt-5">
        <h2 className="tool-subheading">Separator studio</h2>
        <p className="mt-1 text-[11px] text-[var(--tool-faint)]">
          Flat brand-color type beds · photo dropped to a ghost
        </p>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto">
        <div className="px-5 pb-4">
          <Dropzone />
        </div>

        <Section title="Brand color">
          <div className="grid grid-cols-6 gap-1.5">
            {PALETTE_ORDER.map((key) => {
              const active = store.colorKey === key
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => store.setColorKey(key)}
                  title={`${PALETTE_LABEL[key]} ${PALETTE[key]}`}
                  className={`aspect-square rounded transition ${
                    active
                      ? 'ring-2 ring-[var(--tool-ink)] ring-offset-2 ring-offset-[var(--tool-panel)]'
                      : 'ring-1 ring-[var(--tool-line-strong)] hover:ring-[var(--tool-muted)]'
                  }`}
                  style={{ backgroundColor: PALETTE[key] }}
                />
              )
            })}
          </div>

          <div className="mt-3 flex items-center gap-2">
            <label
              className={`flex items-center gap-2 rounded px-2 py-1.5 ring-1 transition ${
                store.colorKey === 'custom'
                  ? 'ring-[var(--tool-muted)]'
                  : 'ring-[var(--tool-line-strong)] hover:ring-[var(--tool-muted)]'
              }`}
            >
              <input
                type="color"
                value={accentHex}
                onChange={(e) => commitHex(e.target.value)}
                className="h-5 w-5 cursor-pointer rounded border-0 bg-transparent p-0"
                style={{ appearance: 'none' }}
              />
              <span className="text-[10px] uppercase tracking-wide text-[var(--tool-faint)]">
                custom
              </span>
            </label>
            <input
              type="text"
              value={hexDraft}
              onChange={(e) => setHexDraft(e.target.value)}
              onBlur={(e) => commitHex(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') commitHex((e.target as HTMLInputElement).value)
              }}
              spellCheck={false}
              className="tool-input font-mono text-xs"
              placeholder="#FB6DFD"
            />
          </div>

          <div className="mt-3 flex items-center justify-between rounded bg-[var(--tool-panel-2)] px-3 py-2">
            <span className="text-[11px] text-[var(--tool-muted)]">Recommended headline</span>
            <span className="flex items-center gap-2">
              <span
                className="inline-block h-3 w-3 rounded-full ring-1 ring-[var(--tool-line-strong)]"
                style={{ backgroundColor: headline === 'white' ? '#F7F4EB' : '#191919' }}
              />
              <span className="text-xs text-[var(--tool-ink)]">{headline}</span>
            </span>
          </div>
        </Section>

        <Section title="Treatment">
          <div className="flex flex-col gap-4">
            <LabeledSlider
              label="Ghost amount"
              value={store.ghostAmp}
              display={store.ghostAmp.toFixed(2)}
              min={0}
              max={0.8}
              step={0.01}
              onChange={store.setGhostAmp}
            />
            <LabeledSlider
              label="Grain"
              value={store.grain255}
              display={`σ ${store.grain255.toFixed(0)}`}
              min={0}
              max={24}
              step={0.5}
              onChange={store.setGrain255}
            />
          </div>
        </Section>

        <Section title="Format" hint={`${outW}×${outH}`}>
          <div className="flex flex-col gap-2.5">
            <div className="flex gap-1.5">
              {ASPECT_ORDER.map((a) => (
                <Chip key={a} active={store.aspect === a} onClick={() => store.setAspect(a)}>
                  {ASPECT_LABEL[a]}
                </Chip>
              ))}
            </div>
            <div className="flex gap-1.5">
              {RESOLUTION_ORDER.map((r) => (
                <Chip
                  key={r}
                  active={store.resolution === r}
                  onClick={() => store.setResolution(r)}
                >
                  {RESOLUTION_LABEL[r]}
                </Chip>
              ))}
            </div>
          </div>
        </Section>

        <Section title="Legibility">
          <div className="flex flex-col gap-4">
            <Toggle
              label="Headline overlay"
              hint="sample black + white type"
              checked={store.showHeadlines}
              onChange={store.setShowHeadlines}
            />
            <Toggle
              label="Legibility clamp"
              hint="pins field luminance — shifts off true brand color"
              checked={store.clamp}
              onChange={store.setClamp}
            />
            <LabeledSlider
              label="Target luminance"
              value={store.targetLum}
              display={store.targetLum.toFixed(2)}
              min={0.3}
              max={0.85}
              step={0.01}
              onChange={store.setTargetLum}
              disabled={!store.clamp}
            />
          </div>
        </Section>

        <Section title="Batch">
          <BatchPanel />
        </Section>
      </div>

      <div className="border-t border-[var(--tool-line)] bg-[var(--tool-panel)] p-4">
        <div className="mb-2.5 flex gap-1.5">
          <Chip
            active={store.exportFormat === 'png'}
            onClick={() => store.setExportFormat('png')}
          >
            PNG
          </Chip>
          <Chip
            active={store.exportFormat === 'jpg'}
            onClick={() => store.setExportFormat('jpg')}
          >
            JPG
          </Chip>
        </div>
        <button
          type="button"
          onClick={onExport}
          disabled={!store.image || busy}
          className="tool-button-primary w-full disabled:cursor-not-allowed disabled:opacity-30"
        >
          {busy ? <Loader2 size={15} className="animate-spin" /> : <Download size={15} />}
          {busy ? 'Rendering…' : 'Export'}
        </button>
        <p className="mt-2 text-center font-mono text-[10px] text-[var(--tool-faint)]">
          sep_{selectColorSlug(store)}_{outW}x{outH}.{store.exportFormat}
        </p>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add components/separator/Controls.tsx
git commit -m "feat: restyle Controls to tool-mode + batch section"
```

### Task 17: Separator route

**Files:** Create `app/tools/separator/page.tsx`

- [ ] **Step 1: Create `app/tools/separator/page.tsx`**

Wraps the rail + preview in `ToolShell`, restores the dev-only verification harness (gated to non-production), repointed to `lib/separator`. Full file:

```tsx
'use client'

import { useEffect } from 'react'
import { Controls } from '@/components/separator/Controls'
import { PreviewStage } from '@/components/separator/PreviewStage'
import { ToolShell } from '@/components/hub/ToolShell'
import { useSeparatorStore } from '@/store/useSeparatorStore'
import { renderToBlob } from '@/lib/separator/webgl/renderer'
import { outputDims, type AspectRatio, type ResolutionTier } from '@/lib/separator/dimensions'
import { hexToRgb01 } from '@/lib/separator/palette'

export default function SeparatorPage() {
  useEffect(() => {
    if (process.env.NODE_ENV === 'production') return
    const w = window as unknown as {
      __sep?: unknown
      __loadBaseFromUrl?: (url: string) => Promise<{ w: number; h: number }>
    }
    w.__sep = useSeparatorStore
    w.__loadBaseFromUrl = async (url: string) => {
      const { loadBaseImage } = await import('@/lib/separator/image')
      const res = await fetch(url)
      const blob = await res.blob()
      const file = new File([blob], url.split('/').pop() || 'base.png', {
        type: blob.type || 'image/png',
      })
      const loaded = await loadBaseImage(file)
      useSeparatorStore.getState().setImage(loaded)
      return { w: loaded.width, h: loaded.height }
    }
    ;(w as Record<string, unknown>).__exportTest = async (
      hex: string,
      aspect: AspectRatio,
      tier: ResolutionTier,
      grain = 0,
    ) => {
      const s = useSeparatorStore.getState()
      if (!s.image) return { error: 'no image' }
      const stats = s.ensureStats(aspect)
      if (!stats) return { error: 'no stats' }
      const { w: ow, h: oh } = outputDims(aspect, tier)
      const blob = await renderToBlob(
        s.image.bitmap,
        s.image.width,
        s.image.height,
        {
          accent: hexToRgb01(hex),
          lo: stats.lo,
          hi: stats.hi,
          gMean: stats.gMean,
          ghostAmp: s.ghostAmp,
          grain: grain / 255,
          seed: s.seed,
          clamp: s.clamp,
          targetLum: s.targetLum,
        },
        ow,
        oh,
        'image/png',
        0.95,
      )
      const bmp = await createImageBitmap(blob)
      const c = document.createElement('canvas')
      c.width = bmp.width
      c.height = bmp.height
      const ctx = c.getContext('2d')!
      ctx.drawImage(bmp, 0, 0)
      const d = ctx.getImageData(0, 0, c.width, c.height).data
      let r = 0
      let g = 0
      let b = 0
      const n = c.width * c.height
      for (let i = 0; i < d.length; i += 4) {
        r += d[i]
        g += d[i + 1]
        b += d[i + 2]
      }
      return {
        dims: [bmp.width, bmp.height],
        bytes: blob.size,
        mean: [
          Math.round((r / n) * 10) / 10,
          Math.round((g / n) * 10) / 10,
          Math.round((b / n) * 10) / 10,
        ],
      }
    }
  }, [])

  return (
    <ToolShell breadcrumb="Tools / Separator studio">
      <div className="flex min-h-0 w-full flex-1 flex-col overflow-hidden md:flex-row">
        <aside className="flex w-full shrink-0 flex-col border-b border-[var(--tool-line)] bg-[var(--tool-panel)] md:h-full md:w-[300px] md:border-b-0 md:border-r">
          <Controls />
        </aside>
        <div className="min-h-0 min-w-0 flex-1">
          <PreviewStage />
        </div>
      </div>

      Note: the hub uses a flexbox fill layout (no `100vh` magic numbers). `app/layout.tsx`
      makes `<body>` a `flex min-h-screen flex-col` with the header first and a
      `flex min-h-0 flex-1 flex-col` wrapper around `{children}`; `ToolShell` is
      `flex min-h-0 flex-1 flex-col`. On mobile the rail stacks above the preview
      (`flex-col`), switching to a side rail at `md`. `PreviewStage` sizes itself via
      a ResizeObserver, so it adapts to whatever height the flex layout gives it.
    </ToolShell>
  )
}
```

- [ ] **Step 2: Verify the tool end-to-end**

Run: `npm run dev` → open http://localhost:3000/tools/separator
Check:
- Drop/paste an image (e.g. `public/base_test.png`) → live preview renders.
- Switch brand colors; custom hex works; recommended-headline badge updates.
- Ghost/grain sliders update live; aspect/resolution change the frame + dim readout.
- Headline overlay toggle shows black + white samples; legibility clamp + target-lum behave.
- Export (PNG/JPG) downloads `sep_{color}_{w}x{h}.{ext}`.
- Batch "Generate set → .zip" downloads `kissd-separators_{w}x{h}.zip` containing 6 files.
- Tabs still navigate; breadcrumb shows.
Stop dev.

- [ ] **Step 3: Commit**

```bash
git add app/tools/separator/page.tsx
git commit -m "feat: /tools/separator route — studio in the hub with batch"
```

---

## Phase 4 — Validation, production-readiness, deploy

### Task 18: Vercel config + archive old static site

**Files:** Modify `vercel.json`; (optionally) note `docs/index.html`, `docs/guide.css`

- [ ] **Step 1: Update `vercel.json`**

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "buildCommand": "npm run build",
  "cleanUrls": true
}
```

(Removed `outputDirectory: docs`; `buildCommand` now runs `npm run build`, which fires the `prebuild` token build then `next build`. Vercel auto-detects the Next output.)

- [ ] **Step 2: Decide the old static guide files (default: archive in place)**

Leave `docs/index.html` and `docs/guide.css` in the repo as the pre-hub reference (they are no longer deployed). No action needed. (Per spec §11; revisit deleting them later.)

- [ ] **Step 3: Handle `docs/kissd.css` generated copy (default: drop it)**

The guide now imports `css/kissd.css` directly, so the `docs/kissd.css` copy is dead. In `scripts/build.mjs`, remove the line that copies to `docs/kissd.css`:
```js
copyFileSync(join(root, "css/kissd.css"), join(root, "docs/kissd.css"));
```
and in `scripts/validate-generated.mjs` remove `"docs/kissd.css"` from the `generated` array. Then delete the file:
```bash
git rm docs/kissd.css
```

- [ ] **Step 4: Re-validate generated**

Run: `npm run build:tokens && npm run validate:generated`
Expected: `✓ generated files are up to date` (now checking only `css/kissd.css` + `tailwind/preset.ts`).

- [ ] **Step 5: Commit**

```bash
git add vercel.json scripts/build.mjs scripts/validate-generated.mjs
git commit -m "build: point Vercel at Next build; drop dead docs/kissd.css copy"
```

### Task 19: Full green gate

**Files:** none (verification)

- [ ] **Step 1: Typecheck**

Run: `npm run typecheck`
Expected: no errors.

- [ ] **Step 2: Unit tests**

Run: `npm run test`
Expected: separator-core + batch tests pass.

- [ ] **Step 3: Validators**

Run: `npm run validate`
Expected: tokens, contrast, docs, generated all `✓`.

- [ ] **Step 4: Production build**

Run: `npm run build`
Expected: `prebuild` regenerates tokens; `next build` succeeds; routes `/`, `/system`, `/tools`, `/tools/separator` all compile.

- [ ] **Step 5: Production smoke**

Run: `npm run start` → open http://localhost:3000 ; verify all four routes render and the studio exports + batches. Stop.

- [ ] **Step 6: Commit any fixes, then push the branch**

```bash
git add -A && git commit -m "chore: v1 hub green — typecheck, tests, validate, build" || echo "nothing to commit"
git push -u origin tools-hub
```

### Task 20: Deploy

**Files:** none (deploy)

- [ ] **Step 1: Open a PR**

Run: `gh pr create --title "kissd tools hub + separator studio (v1)" --body "Evolves kissd-design into a Next.js hub (Overview · Design system · Tools) and integrates the separator studio as tool #1, restyled to tool-mode with batch zip. See docs/superpowers/plans/2026-06-26-kissd-tools-hub-separator-studio.md."`
Expected: PR URL printed.

- [ ] **Step 2: Verify the Vercel preview deploy**

On the PR's Vercel preview URL, confirm `/`, `/system`, `/tools`, `/tools/separator` render and the studio works (export + batch). Confirm `cleanUrls`.

- [ ] **Step 3: Merge + confirm production**

After review, merge to `main`; confirm kissd-design.vercel.app serves the hub.

- [ ] **Step 4: Retire the migration source**

Once production is confirmed, `~/Projects/kissd-color-images` can be archived/removed (its calibrated reference — `files/kissd_separator.py`, `files/CLAUDE_CODE_PROMPT.md`, ref images — is preserved there as the algorithm's source of truth; back it up if removing).

---

## Self-review notes (author)

- **Spec coverage:** architecture/repo (Tasks 1–5, 18), token pipeline + prebuild (Tasks 1, 18), hub shell + nav (Tasks 4–5), guide port + validate-docs retarget (Tasks 6–9), studio migration verbatim (Tasks 10–11), tool-mode restyle (Tasks 12–13, 16), legibility group preserved (Task 16 `Section "Legibility"` + Task 13 overlay), batch zip (Tasks 14–15), export/filenames (Task 16), tests + production-readiness (Task 19), Vercel/deploy (Tasks 18, 20), base-gen deferred (not built — correct). All covered.
- **Naming consistency:** `renderBatchZip`/`batchZipName` (Tasks 14–15), `Chip` (Tasks 12, 16), `Section`/`Toggle`/`LabeledSlider` (Tasks 12–13, 16), `@/lib/separator/*` import root used consistently in Tasks 10–17.
- **Placeholder note:** Task 6 Step 2 instructs copying a verbatim line range from `docs/index.html` rather than reproducing ~430 lines of guide HTML — this is a precise copy of an existing source file, not an unspecified placeholder. Task 7 references the same source script to confirm selectors.
