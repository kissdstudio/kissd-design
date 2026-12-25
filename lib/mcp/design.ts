/**
 * The answers the MCP tools give, worked out from the repo's own files
 * (source.ts). Plain functions, so they can be tested without a server.
 */
import { contrastRatio } from '@/scripts/contrast.mjs'
import { source } from './source'

export const SITE_URL = 'https://design.kissd.com'

/** A problem the calling agent can fix; the message is shown to it as is. */
export class ToolError extends Error {}

export const MODES = ['web', 'poster', 'tool'] as const
export type Mode = (typeof MODES)[number]

export const TOKEN_GROUPS = [
  'color', 'type', 'spacing', 'radius', 'border', 'motion', 'layer', 'layout', 'classes',
] as const
export type TokenGroup = (typeof TOKEN_GROUPS)[number]

export const RULE_TOPICS = ['guidelines', 'color', 'modes', 'copy', 'layout', 'logo', 'icons', 'all'] as const
export type RuleTopic = (typeof RULE_TOPICS)[number]

export const ASSET_KINDS = ['logo', 'icon', 'pack'] as const
export type AssetKind = (typeof ASSET_KINDS)[number]

// ── brand rules ─────────────────────────────────────────────────────

/**
 * The AGENTS.md sections that are design guidance. An allowlist on purpose:
 * the file may also carry rules for agents working in this repo, and those are
 * not brand rules.
 */
const GUIDELINE_SECTIONS = ['Hard rules', 'Building UI']

export function guidelines(markdown = source().agents): string {
  const sections = markdown.split(/^(?=## )/m)
  return GUIDELINE_SECTIONS.map((heading) => {
    const section = sections.find((s) => s.split('\n', 1)[0].trim() === `## ${heading}`)
    if (!section) throw new Error(`AGENTS.md has no "## ${heading}" section`)
    return section.trim()
  }).join('\n\n')
}

const jsonBlock = (from: string, data: unknown) =>
  `From ${from}:\n\n\`\`\`json\n${JSON.stringify(data, null, 1)}\n\`\`\``

export function getBrandRules(topic: RuleTopic): string {
  const { core, semantic, poster, tool } = source()
  const { approved: _legacyAlias, ...pairings } = semantic.pairings
  const { colorways, minSize } = core.wordmark.logo
  const topics: Record<Exclude<RuleTopic, 'all'>, () => string> = {
    guidelines: () => guidelines(),
    color: () =>
      jsonBlock('tokens/semantic.json (pairs are [foreground, background])', {
        background: semantic.background,
        pairings,
        accentLogic: semantic.accentLogic,
        roles: semantic.roles,
      }),
    modes: () =>
      jsonBlock('tokens/semantic.json and tokens/modes/', {
        modes: semantic.modes,
        poster: { use: poster.$meta.use, rules: poster.overrides },
        tool: { use: tool.$meta.use, note: tool.$meta.note, rules: tool.overrides },
      }),
    copy: () => jsonBlock('tokens/semantic.json', semantic.copy),
    layout: () => jsonBlock('tokens/semantic.json', semantic.layout),
    logo: () => jsonBlock('tokens/core.json', { company: core.wordmark.company, colorways, minSize }),
    icons: () =>
      jsonBlock('tokens/core.json', {
        set: core.icons.set,
        strokeRule: core.icons.strokeRule,
        typePairing: core.icons.typePairing,
      }),
  }
  if (topic !== 'all') return topics[topic]()
  return Object.entries(topics)
    .map(([name, render]) => `# ${name}\n\n${render()}`)
    .join('\n\n')
}

// ── tokens ──────────────────────────────────────────────────────────

interface Token {
  name: string
  value: unknown
  css_variable?: string
  [detail: string]: unknown
}

/** `{ css_variable }` when the generated stylesheet really defines it. */
const cssVar = (name: string) => (source().cssVariables.has(name) ? { css_variable: name } : {})

const px = (value: unknown) => (typeof value === 'number' ? `${value}px` : value)
const responsive = (value: unknown) =>
  Array.isArray(value) ? { base: px(value[0]), md: px(value[1]) } : px(value)
const isNote = (key: string) => /comment$/i.test(key)

/** Nested token object → dotted names, leaving its comments out. */
function flatten(value: unknown, format: (value: unknown, name: string) => unknown, prefix = ''): Token[] {
  return Object.entries(value as object).flatMap(([key, item]) => {
    if (isNote(key)) return []
    const name = prefix + key
    return item && typeof item === 'object' && !Array.isArray(item)
      ? flatten(item, format, `${name}.`)
      : [{ name, value: format(item, name) }]
  })
}

/** The comments the token files carry next to their values. */
function notes(value: unknown): string[] {
  return Object.entries(value as object).flatMap(([key, item]) =>
    isNote(key) ? [String(item)] : item && typeof item === 'object' && !Array.isArray(item) ? notes(item) : [],
  )
}

const motionUnit = (value: unknown, name: string) => {
  if (typeof value !== 'number') return value
  if (/^(duration|stagger)\.|duration$|delay$/i.test(name)) return `${value}s`
  return /distance$/i.test(name) ? `${value}px` : value
}

/** Which group a tool-mode variable belongs to; anything that isn't a size is a colour. */
function toolGroup(name: string): TokenGroup {
  if (name.startsWith('radius-')) return 'radius'
  if (/^(body|h\d|label|eyebrow)-/.test(name)) return 'type'
  if (/^(control|card|gap)-/.test(name)) return 'spacing'
  return 'color'
}

function modeTokens(mode: Mode, group: TokenGroup): Token[] {
  const { poster, tool } = source()
  if (mode === 'web') return []
  const variables = Object.entries((mode === 'tool' ? tool : poster).cssVariables)
  return variables
    .filter(([name]) => (mode === 'tool' ? toolGroup(name) : 'type') === group)
    .map(([name, value]) => ({ name: `${mode}-${name}`, value, ...cssVar(`--${mode}-${name}`) }))
}

type TypeStyle = { size: number[]; weight: number; leading: number; tracking: string; transform: string; color: string }
type TypeVariant = Partial<Omit<TypeStyle, 'size'>> & { of: string; size?: number; mdSize?: number; lgSize?: number }

function typeTokens(): Token[] {
  const { core } = source()
  const styles = core.type.styles as Record<string, TypeStyle>
  const colors = core.color as Record<string, { hex: string }>
  const describe = (style: TypeStyle, lgSize?: number) => ({
    size: { base: px(style.size[0]), ...(style.size[1] && { md: px(style.size[1]) }), ...(lgSize && { lg: px(lgSize) }) },
    weight: style.weight,
    leading: style.leading,
    tracking: style.tracking,
    transform: style.transform,
    color: { token: style.color, hex: colors[style.color].hex },
  })
  const base = Object.entries(styles).map(([name, style]) => ({
    name,
    value: describe(style),
    class: `type-${name}`,
    css_variables: [...source().cssVariables.keys()].filter((v) =>
      new RegExp(`^--type-${name}-(md-size|size|weight|leading|tracking|transform|color)$`).test(v),
    ),
  }))
  const variants = Object.entries(core.type.variants as Record<string, TypeVariant>).map(([name, variant]) => {
    const { of, size, mdSize, lgSize, ...rest } = variant
    const parent = styles[of]
    const sizes = [size ?? parent.size[0], mdSize ?? parent.size[1]].filter((s) => s !== undefined)
    // A variant only overrides its parent's variables, so it needs both classes.
    return { name, value: describe({ ...parent, ...rest, size: sizes }, lgSize), class: `type-${of} type-${name}` }
  })
  return [
    { name: 'font-stack', value: core.font.stack, ...cssVar('--kissd-font-stack') },
    ...flatten(core.font.weights, (v) => v, 'weight.'),
    ...base,
    ...variants,
  ]
}

/** `value` is what goes in the class attribute; a type variant needs its parent class too. */
function classTokens(mode: Mode): Token[] {
  if (mode === 'web') {
    return typeTokens().flatMap((t) => ('class' in t ? [{ name: t.name, value: t.class }] : []))
  }
  const described = source().tool.classes as Record<string, string>
  return source()
    .cssClasses.filter((name) => name.startsWith(`${mode}-`))
    .map((name) => ({ name, value: name, ...(described[name] && { use: described[name] }) }))
}

/** The core tokens in a group, before any mode is applied. */
function coreTokens(group: Exclude<TokenGroup, 'classes'>): { tokens: Token[]; notes: string[] } {
  const { core } = source()
  switch (group) {
    case 'color':
      return {
        tokens: [
          ...Object.entries(core.color).map(([name, color]) => ({
            name,
            value: color.hex,
            rgb: color.rgb,
            ...cssVar(`--color-kissd-${name}`),
            ...('aliases' in color && { aliases: color.aliases }),
          })),
          { name: 'alpha-steps', value: core.alphaScale.steps.map((step) => `${step}%`) },
        ],
        notes: notes(core.alphaScale),
      }
    case 'type':
      return {
        tokens: typeTokens(),
        notes: [...notes(core.type), ...Object.entries(core.font.weightRules).map(([w, rule]) => `${w}: ${rule}`)],
      }
    case 'spacing':
      return { tokens: flatten(core.spacing, responsive), notes: notes(core.spacing) }
    case 'radius':
      return { tokens: flatten(core.radii, (v) => v), notes: notes(core.radii) }
    case 'border':
      return {
        tokens: flatten(core.borders, (v, name) => (name.endsWith('.alpha') ? `${v}%` : v)),
        notes: notes(core.borders),
      }
    case 'motion':
      return {
        tokens: flatten(core.motion, motionUnit).map((token) =>
          token.name === 'easeCss' ? { ...token, ...cssVar('--kissd-ease') } : token,
        ),
        notes: notes(core.motion),
      }
    case 'layer':
      return {
        tokens: flatten(core.zIndex, (v) => v).map((t) => ({ ...t, ...cssVar(`--kissd-z-${t.name}`) })),
        notes: notes(core.zIndex),
      }
    case 'layout':
      return {
        tokens: [
          ...flatten(core.breakpoints, px, 'breakpoint.'),
          ...flatten(core.measure, px, 'measure.').map((t) => ({
            ...t,
            ...cssVar(`--kissd-measure-${t.name.slice('measure.'.length)}`),
          })),
          ...flatten(core.grid, (v, name) => (name === 'grid.gutter' ? px(v) : v), 'grid.'),
        ],
        notes: [...notes(core.breakpoints), ...notes(core.measure), ...notes(core.grid)],
      }
  }
}

export function getTokens(group: TokenGroup, mode: Mode) {
  const { core, poster, tool } = source()
  const own = modeTokens(mode, group)
  const shared = group === 'classes' ? { tokens: classTokens(mode), notes: [] } : coreTokens(group)
  // Tool mode has its own type scale and radii in place of the brand ones; every
  // other group adds to the core tokens.
  const replaced = mode === 'tool' && (group === 'type' || group === 'radius')
  const inherited = replaced ? shared.tokens.filter((t) => t.name === 'font-stack') : shared.tokens
  return {
    group,
    mode,
    version: core.$meta.version,
    ...(own.length > 0 && { mode_tokens: own }),
    tokens: inherited,
    notes: replaced ? [] : shared.notes,
    ...(mode !== 'web' && {
      mode_rules: (mode === 'tool' ? tool : poster).overrides,
      precedence: `mode_tokens and mode_rules win over tokens on ${mode} surfaces.`,
    }),
  }
}

// ── patterns ────────────────────────────────────────────────────────

export function listPatterns() {
  return [...source().patterns].map(([name, spec]) => ({
    name,
    title: spec.match(/^# (.+)$/m)?.[1] ?? name,
    use_when: spec.match(/^## Use when\s+(.+)$/m)?.[1] ?? '',
  }))
}

export function getPattern(name: string): string {
  const { patterns } = source()
  const spec = patterns.get(name.toLowerCase())
  if (!spec) throw new ToolError(`No such pattern. Available: ${[...patterns.keys()].join(', ')}.`)
  return spec
}

// ── assets ──────────────────────────────────────────────────────────

export function listAssets({ kind, query = '' }: { kind?: AssetKind; query?: string } = {}) {
  const { core } = source()
  const { logo } = core.wordmark
  const colors = core.color as Record<string, { aliases?: string[] }>
  const asset = (kind: AssetKind, path: string, detail: object, keywords: string[] = []) => ({
    entry: { name: path.split('/').pop()!.replace(/\.\w+$/, ''), kind, url: `${SITE_URL}${path}`, ...detail },
    keywords,
  })
  const all = [
    ...Object.entries(logo.assets).map(([color, path]) =>
      asset('logo', path, { color, format: 'png', width: logo.aspect[0], height: logo.aspect[1] }, colors[color].aliases),
    ),
    ...Object.entries(core.icons.assets).map(([icon, path]) => asset('icon', path, { icon, format: 'svg' })),
    // The logo pack is built next to the logos by scripts/build.mjs; tokens name only the icon pack.
    asset('pack', '/logo/kissd-logo-pack.zip', { contains: 'every logo colour', format: 'zip' }),
    asset('pack', core.icons.pack, { contains: 'every icon', format: 'zip' }),
  ]
  const terms = query.toLowerCase().split(/[\s-]+/).filter(Boolean)
  const assets = all
    .filter(({ entry }) => !kind || entry.kind === kind)
    .filter(({ entry, keywords }) => {
      const haystack = [entry.name, entry.kind, ...keywords].join(' ')
      return terms.every((term) => haystack.includes(term))
    })
    .map(({ entry }) => entry)
  const has = (k: AssetKind) => assets.some((a) => a.kind === k)
  return {
    count: assets.length,
    assets,
    ...(assets.length === 0 && { available: all.map(({ entry }) => entry.name) }),
    ...(has('logo') && { logo_rules: { colorways: logo.colorways, minSize: logo.minSize } }),
    ...(has('icon') && { icon_rules: { stroke: core.icons.strokeRule, typePairing: core.icons.typePairing } }),
  }
}

// ── contrast ────────────────────────────────────────────────────────

function resolveColor(input: string): { input: string; hex: string; brand_color: string | null } {
  const { core, cssVariables } = source()
  const colors = Object.entries(core.color) as [string, { hex: string; aliases?: string[] }][]
  const key = input.trim().toLowerCase()
  let hex: string | undefined
  if (key.startsWith('#')) {
    if (/^#[0-9a-f]{3}$/.test(key)) hex = `#${[...key.slice(1)].map((c) => c + c).join('')}`
    else if (/^#[0-9a-f]{6}$/.test(key)) hex = key
    else throw new ToolError(`"${input}" is not a 3- or 6-digit hex colour.`)
  } else {
    const name = key.replace(/^--/, '')
    const variable = ['--', '--color-', '--color-kissd-', '--tool-'].map((p) => p + name).find((v) => cssVariables.has(v))
    const value = colors.find(([n]) => n === name)?.[1].hex ?? (variable && cssVariables.get(variable))
    if (!value || !/^(#|rgba?\()/.test(value)) {
      const tool = [...cssVariables].filter(([n, v]) => n.startsWith('--tool-') && v.startsWith('#')).map(([n]) => n.slice(2))
      const names = colors.flatMap(([n, c]) => [n, ...(c.aliases ?? [])])
      throw new ToolError(`"${input}" is not a colour token. Use a hex colour or one of: ${[...names, ...tool].join(', ')}.`)
    }
    if (!value.startsWith('#')) {
      throw new ToolError(`"${input}" is translucent (${value}). Work out the colour it makes on its background and pass that as hex.`)
    }
    hex = value
  }
  hex = hex.toUpperCase()
  return { input, hex, brand_color: colors.find(([, c]) => c.hex.toUpperCase() === hex)?.[0] ?? null }
}

const PAIRING_MEANING = {
  forbidden: 'Never use this pair, whatever its contrast ratio.',
  approvedBody: 'Approved for body, UI and display text.',
  approvedAccentOnDark: 'Approved for labels, emphasis and display. Not for long body copy.',
  approvedDisplay: 'Approved for large display type only. Not for body or UI text.',
  posterOnly: 'Poster and campaign surfaces only. Not for UI or body text.',
} as const

function brandPairing(fg: string | null, bg: string | null) {
  if (!fg || !bg) {
    return { status: 'no-rule', meaning: 'At least one colour is outside the six brand colours, so only the WCAG result applies.' }
  }
  const { pairings } = source().semantic
  for (const [status, meaning] of Object.entries(PAIRING_MEANING)) {
    const pairs = pairings[status as keyof typeof PAIRING_MEANING]
    if (pairs.some(([f, b]) => f === fg && b === bg)) return { status, meaning }
  }
  return { status: 'unlisted', meaning: 'Not on any approved list. Pick an approved pair instead (get_brand_rules, topic "color").' }
}

export function checkContrast(foreground: string, background: string) {
  const fg = resolveColor(foreground)
  const bg = resolveColor(background)
  const ratio = contrastRatio(fg.hex, bg.hex)
  return {
    foreground: fg,
    background: bg,
    // Rounded down, so a near miss never reads as a pass.
    ratio: Math.floor(ratio * 100) / 100,
    wcag: {
      aa_normal_text: ratio >= 4.5,
      aa_large_text: ratio >= 3,
      aa_ui_components: ratio >= 3,
      aaa_normal_text: ratio >= 7,
      aaa_large_text: ratio >= 4.5,
    },
    kissd_pairing: brandPairing(fg.brand_color, bg.brand_color),
  }
}
