/**
 * Reads the design system's own files for the MCP server. Nothing here (or in
 * design.ts) restates a token or a rule: if a value is wrong, fix it in the
 * file it came from.
 *
 * The files are read from disk, so next.config.ts lists them under
 * outputFileTracingIncludes. A file read here and missing there works locally
 * and fails on Vercel.
 */
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import type coreJson from '@/tokens/core.json'
import type semanticJson from '@/tokens/semantic.json'
import type posterJson from '@/tokens/modes/poster.json'
import type toolJson from '@/tokens/modes/tool.json'

const root = process.cwd()
const text = (path: string) => readFileSync(join(/* turbopackIgnore: true */ root, path), 'utf8')
const json = <T>(path: string) => JSON.parse(text(path)) as T

function readSource() {
  const css = text('css/kissd.css')
  const rootBlock = css.slice(css.indexOf(':root {'), css.indexOf('\n}'))
  return {
    core: json<typeof coreJson>('tokens/core.json'),
    semantic: json<typeof semanticJson>('tokens/semantic.json'),
    poster: json<typeof posterJson>('tokens/modes/poster.json'),
    tool: json<typeof toolJson>('tokens/modes/tool.json'),
    agents: text('AGENTS.md'),
    css,
    tailwind: text('tailwind/preset.mjs'),
    /** Every variable on :root in the generated stylesheet, as "--name" → value. */
    cssVariables: new Map([...rootBlock.matchAll(/^\s*(--[\w-]+):\s*(.+);$/gm)].map((m) => [m[1], m[2]])),
    /** Every class in the generated stylesheet, without the dot. */
    cssClasses: [...new Set([...css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/\.([a-z][\w-]*)(?=[^{};]*\{)/g)].map((m) => m[1]))],
    /** Pattern name → its Markdown spec. Lookups go through this map, never a path. */
    patterns: new Map(
      readdirSync(join(/* turbopackIgnore: true */ root, 'patterns'))
        .filter((file) => file.endsWith('.md') && file !== 'README.md')
        .sort()
        .map((file) => [file.slice(0, -3), text(`patterns/${file}`)]),
    ),
  }
}

let cached: ReturnType<typeof readSource> | undefined

/** The files never change within a deployment, so they are read once. */
export const source = () => (cached ??= readSource())
