/** The KISSD design MCP server: read-only lookups over the design system's files. */
import type { McpServer } from '@modelcontextprotocol/server'
import { z } from 'zod'
import {
  ASSET_KINDS, MODES, RULE_TOPICS, TOKEN_GROUPS, ToolError,
  checkContrast, getBrandRules, getPattern, getTokens, listAssets, listPatterns,
} from './design'
import { source } from './source'

export const SERVER_NAME = 'kissd-design'

export function serverInstructions(): string {
  const { poster, tool } = source()
  return `The KISSD design system: colours, type, spacing, motion, UI patterns, logo and icon files, and brand rules, read live from the files behind https://design.kissd.com. Look KISSD values up here. Never guess them or recall them from memory.

Before designing or building anything for KISSD:
1. Call get_brand_rules. The default topic holds the rules every surface follows.
2. Pick the mode for the surface and pass it to get_tokens:
   - web: brand website pages (the default).
   - poster: ${poster.$meta.use}
   - tool: ${tool.$meta.use}
3. Call get_tokens for each group you need. Prefer the CSS variable or class it names over a copied value; get_css returns the stylesheet that defines them.
4. Before inventing a UI pattern, call list_patterns, then get_pattern.
5. For a logo or icon, use a file from list_assets. Never redraw or recolour one.
6. Before putting text on a colour, call check_contrast. A pair has to pass both WCAG and the KISSD pairing rule.

Where a rule names a file: tokens/core.json and tokens/modes/ are get_tokens, tokens/semantic.json is get_brand_rules, patterns/ is get_pattern, css/ and tailwind/ are get_css, and public/ is list_assets.

Everything here is public and read-only. If something isn't covered, say so; don't fill the gap with an invented KISSD rule.`
}

/** Well above any answer today; it stops a future file from flooding an agent. */
export const MAX_OUTPUT_CHARS = 60_000

const reply = (text: string, isError = false) => ({
  content: [
    {
      type: 'text' as const,
      text: text.length > MAX_OUTPUT_CHARS ? `${text.slice(0, MAX_OUTPUT_CHARS)}\n[Cut off at ${MAX_OUTPUT_CHARS} characters.]` : text,
    },
  ],
  ...(isError && { isError }),
})

/** Runs a lookup: text goes back as is, data as JSON, and only our own errors in words. */
function answer(name: string, lookup: () => unknown) {
  try {
    const result = lookup()
    return reply(typeof result === 'string' ? result : JSON.stringify(result))
  } catch (error) {
    if (error instanceof ToolError) return reply(error.message, true)
    console.error(`[mcp] ${name} failed`, error)
    return reply('The design system files could not be read. Try again later.', true)
  }
}

const annotations = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false }

const color = z.string().trim().min(1).max(64)

export function registerTools(server: McpServer): void {
  server.registerTool(
    'get_brand_rules',
    {
      title: 'Get KISSD brand rules',
      description:
        'The rules for anything KISSD. Start here with the default topic, "guidelines". Others: color (approved and forbidden pairings, what each accent means), modes (web, poster, tool), copy (case, quotes, company name), layout, logo (colours, minimum size), icons, or all.',
      inputSchema: z.object({ topic: z.enum(RULE_TOPICS).default('guidelines') }),
      annotations,
    },
    ({ topic }) => answer('get_brand_rules', () => getBrandRules(topic)),
  )

  server.registerTool(
    'get_tokens',
    {
      title: 'Get design tokens',
      description:
        'Resolved token values for one group, with the CSS variable or class for each where one exists. Sizes with base and md change at the md breakpoint. layer is z-index; layout is breakpoints, content widths and grid; classes lists the ready-made CSS classes for the mode.',
      inputSchema: z.object({
        group: z.enum(TOKEN_GROUPS),
        mode: z
          .enum(MODES)
          .default('web')
          .describe('web: brand website. poster: campaigns, deck covers, social. tool: dashboards, internal apps, docs.'),
      }),
      annotations,
    },
    ({ group, mode }) => answer('get_tokens', () => getTokens(group, mode)),
  )

  server.registerTool(
    'list_patterns',
    {
      title: 'List UI patterns',
      description: 'Every documented KISSD UI pattern, with when to use it. Check before inventing one.',
      inputSchema: z.object({}),
      annotations,
    },
    () => answer('list_patterns', () => ({ patterns: listPatterns() })),
  )

  server.registerTool(
    'get_pattern',
    {
      title: 'Get a UI pattern',
      description: 'The full spec for one pattern as Markdown: anatomy, tokens, rules and accessibility.',
      inputSchema: z.object({
        name: z.string().trim().min(1).max(64).describe('A name from list_patterns, e.g. "tool-form".'),
      }),
      annotations,
    },
    ({ name }) => answer('get_pattern', () => getPattern(name)),
  )

  server.registerTool(
    'get_css',
    {
      title: 'Get the stylesheet or Tailwind preset',
      description:
        'A complete generated file to save into a project. css: the stylesheet with every KISSD variable and class (about 18 KB). tailwind: a preset for config-based Tailwind; its tool sizes use variables from the stylesheet, so load both. Save it unedited.',
      inputSchema: z.object({ format: z.enum(['css', 'tailwind']).default('css') }),
      annotations,
    },
    ({ format }) => answer('get_css', () => source()[format]),
  )

  server.registerTool(
    'list_assets',
    {
      title: 'List logo and icon files',
      description:
        'Logo PNGs, icon SVGs and zip packs, with download URLs and the usage rules for what is returned. Filter by kind, by words in the name, or both.',
      inputSchema: z.object({
        kind: z.enum(ASSET_KINDS).optional(),
        query: z.string().trim().max(64).optional().describe('Words the name must contain, e.g. "red" or "frog".'),
      }),
      annotations,
    },
    (args) => answer('list_assets', () => listAssets(args)),
  )

  server.registerTool(
    'check_contrast',
    {
      title: 'Check a colour pair',
      description:
        'WCAG contrast ratio and pass or fail for text on a background, plus whether KISSD approves the pair. Takes token names (red, offwhite, tool-panel), CSS variable names, or hex colours. "black" is the KISSD black token, not #000000.',
      inputSchema: z.object({
        foreground: color.describe('Text or icon colour.'),
        background: color.describe('The colour behind it.'),
      }),
      annotations,
    },
    ({ foreground, background }) => answer('check_contrast', () => checkContrast(foreground, background)),
  )
}
