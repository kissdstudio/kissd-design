import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import {
  MODES, RULE_TOPICS, SITE_URL, TOKEN_GROUPS,
  checkContrast, getBrandRules, getPattern, getTokens, guidelines, listAssets, listPatterns,
} from './design'
import { source } from './source'

const { core, semantic, tool, poster, cssVariables } = source()

describe('brand rules', () => {
  it('returns the AGENTS.md design sections word for word', () => {
    expect(source().agents).toContain(guidelines().split('\n\n## Building UI')[0])
    expect(guidelines()).toContain('## Building UI')
  })

  it('leaves out every other section, including any rules for agents working in the repo', () => {
    const extra = `${source().agents}\n## Hard-stop areas\n\nSECRET-ISH\n\n### Nested\n\nMORE\n`
    expect(guidelines(extra)).toBe(guidelines())
    expect(guidelines()).not.toContain('Changing the system')
  })

  it('fails loudly when a section it needs is renamed', () => {
    expect(() => guidelines('## Something else\n')).toThrow(/Hard rules/)
  })

  it('answers every topic, and "all" holds each of them', () => {
    const all = getBrandRules('all')
    for (const topic of RULE_TOPICS.filter((t) => t !== 'all')) expect(all).toContain(getBrandRules(topic))
  })
})

describe('tokens', () => {
  it('answers every group in every mode', () => {
    for (const mode of MODES) {
      for (const group of TOKEN_GROUPS) {
        const { tokens, mode_tokens = [] } = getTokens(group, mode)
        expect(tokens.length + mode_tokens.length, `${mode}/${group}`).toBeGreaterThan(0)
      }
    }
  })

  it('names only CSS variables that exist, with the value the stylesheet gives them', () => {
    for (const mode of MODES) {
      for (const group of TOKEN_GROUPS) {
        const { tokens, mode_tokens = [] } = getTokens(group, mode)
        for (const token of [...tokens, ...mode_tokens]) {
          if (token.css_variable) expect(String(token.value), token.name).toBe(cssVariables.get(token.css_variable))
        }
      }
    }
  })

  it('reaches every variable in the stylesheet through some group', () => {
    const named = new Set<string>()
    for (const mode of MODES) {
      for (const group of TOKEN_GROUPS) {
        const { tokens, mode_tokens = [] } = getTokens(group, mode)
        for (const token of [...tokens, ...mode_tokens]) {
          if (token.css_variable) named.add(token.css_variable)
          for (const variable of (token.css_variables as string[] | undefined) ?? []) named.add(variable)
        }
      }
    }
    // Alias colours (orange, pink, acid) are listed under the colour they stand for.
    const aliases = Object.values(core.color).flatMap((c) => ('aliases' in c ? c.aliases : []))
    const missing = [...cssVariables.keys()].filter((v) => !named.has(v) && !aliases.includes(v.replace('--color-kissd-', '')))
    expect(missing).toEqual([])
  })

  it('files each tool variable under exactly one group', () => {
    const filed = TOKEN_GROUPS.flatMap((group) => (getTokens(group, 'tool').mode_tokens ?? []).map((t) => t.name))
    expect(filed.sort()).toEqual(Object.keys(tool.cssVariables).map((n) => `tool-${n}`).sort())
    for (const { value } of getTokens('color', 'tool').mode_tokens!) expect(value).toMatch(/^(#|rgba\()/)
  })

  it('swaps the brand type scale for the tool one in tool mode', () => {
    expect(getTokens('type', 'web').tokens.some((t) => t.name === 'hero')).toBe(true)
    const inTool = getTokens('type', 'tool')
    expect(inTool.tokens.map((t) => t.name)).toEqual(['font-stack'])
    expect(inTool.mode_rules).toEqual(tool.overrides)
    expect(getTokens('type', 'poster').mode_rules).toEqual(poster.overrides)
  })

  it('resolves a type variant against its parent', () => {
    const variant = getTokens('type', 'web').tokens.find((t) => t.name === 'hero-about')!
    expect(variant).toMatchObject({
      class: 'type-hero type-hero-about',
      value: { size: { base: '48px', md: '80px', lg: '104px' }, leading: 0.9, weight: 300 },
    })
  })

  it('lists every class in the stylesheet, with the parent class a variant needs', () => {
    const listed = MODES.flatMap((mode) => getTokens('classes', mode).tokens.map((t) => String(t.value)))
    expect(listed).toContain('type-hero type-hero-page')
    expect([...new Set(listed.flatMap((value) => value.split(' ')))].sort()).toEqual([...source().cssClasses].sort())
  })

  it('puts units on sizes and durations', () => {
    const value = (group: 'spacing' | 'motion' | 'layout', name: string) =>
      getTokens(group, 'web').tokens.find((t) => t.name === name)?.value
    expect(value('spacing', 'pagePadX')).toEqual({ base: '24px', md: '64px' })
    expect(value('spacing', 'gap.card')).toBe('24px')
    expect(value('motion', 'duration.micro')).toBe('0.3s')
    expect(value('motion', 'fadeUpDistance')).toBe('24px')
    expect(value('motion', 'imageHoverScale')).toBe(1.05)
    expect(value('layout', 'grid.columns')).toBe(12)
  })
})

describe('patterns', () => {
  it('lists every spec with a title and when to use it', () => {
    const patterns = listPatterns()
    expect(patterns.length).toBeGreaterThanOrEqual(10)
    for (const p of patterns) {
      expect(p.title, p.name).not.toBe(p.name)
      expect(p.use_when, p.name).not.toBe('')
      expect(getPattern(p.name)).toBe(readFileSync(`patterns/${p.name}.md`, 'utf8'))
    }
  })

  it('looks names up in its list, so a path never reaches the disk', () => {
    for (const name of ['../AGENTS', '../../package', 'README', '/etc/passwd', 'tool-form.md', '__proto__']) {
      expect(() => getPattern(name)).toThrow(/No such pattern/)
    }
  })
})

describe('assets', () => {
  it('links only to files that exist in public/', () => {
    const { assets } = listAssets()
    expect(assets).toHaveLength(6 + 8 + 2)
    for (const { url } of assets) {
      expect(url.startsWith(`${SITE_URL}/`)).toBe(true)
      expect(existsSync(`public${new URL(url).pathname}`), url).toBe(true)
    }
  })

  it('filters by kind and by words, colour aliases included', () => {
    const names = (args: Parameters<typeof listAssets>[0]) => listAssets(args).assets.map((a) => a.name)
    expect(names({ kind: 'icon', query: 'frog' })).toEqual(['kissd-icon-frog'])
    expect(names({ query: 'red logo' })).toEqual(['kissd-logo-red'])
    expect(names({ query: 'orange' })).toEqual(['kissd-logo-red'])
    expect(listAssets({ query: 'frog' })).not.toHaveProperty('logo_rules')
    expect(listAssets({ query: 'nothing' }).available).toHaveLength(16)
  })
})

describe('contrast', () => {
  it('gives the standard WCAG answer', () => {
    expect(checkContrast('#000', '#ffffff').ratio).toBe(21)
    expect(checkContrast('#777777', '#fff')).toMatchObject({ ratio: 4.47, wcag: { aa_normal_text: false, aa_large_text: true } })
  })

  it('resolves names, aliases, CSS variables and tool colours to the same hex', () => {
    for (const name of ['red', 'orange', '#fa4900', '--color-kissd-red', 'kissd-red', 'tool-accent']) {
      expect(checkContrast(name, 'black').foreground, name).toMatchObject({ hex: '#FA4900', brand_color: 'red' })
    }
  })

  it('reports the KISSD rule for every listed pair', () => {
    const status = ([fg, bg]: string[]) => checkContrast(fg, bg).kissd_pairing.status
    for (const list of ['forbidden', 'approvedBody', 'approvedAccentOnDark', 'posterOnly'] as const) {
      for (const pair of semantic.pairings[list]) expect(status(pair), pair.join(' on ')).toBe(list)
    }
    expect(status(['offwhite', 'red'])).toBe('approvedDisplay')
    expect(status(['red', 'offwhite'])).toBe('unlisted')
    expect(status(['tool-faint', 'tool-panel'])).toBe('no-rule')
  })

  it('refuses anything that is not a solid colour', () => {
    expect(() => checkContrast('teal', 'black')).toThrow(/not a colour token/)
    expect(() => checkContrast('--tool-body-size', 'black')).toThrow(/not a colour token/)
    expect(() => checkContrast('constructor', 'black')).toThrow(/not a colour token/)
    expect(() => checkContrast('#12', 'black')).toThrow(/hex/)
    expect(() => checkContrast('tool-line', 'black')).toThrow(/translucent/)
  })
})
