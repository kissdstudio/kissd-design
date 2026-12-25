import { describe, expect, it } from 'vitest'
import nextConfig from '@/next.config'
import { POST } from '@/app/api/mcp/route'
import { MAX_OUTPUT_CHARS } from './tools'

async function rpc(method: string, params: object = {}) {
  const response = await POST(
    new Request('https://design.kissd.com/api/mcp', {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
    }),
  )
  const body = await response.text()
  return JSON.parse(body.match(/^data: (.+)$/m)?.[1] ?? body)
}
const call = async (name: string, args: object = {}) => (await rpc('tools/call', { name, arguments: args })).result

const EXAMPLES: Record<string, object> = {
  get_brand_rules: { topic: 'all' },
  get_tokens: { group: 'type' },
  list_patterns: {},
  get_pattern: { name: 'tool-form' },
  get_css: {},
  list_assets: {},
  check_contrast: { foreground: 'offwhite', background: 'black' },
}

describe('/api/mcp', () => {
  it('introduces itself with instructions and a fixed tool list', async () => {
    const { result } = await rpc('initialize', {
      protocolVersion: '2025-06-18',
      capabilities: {},
      clientInfo: { name: 'test', version: '1' },
    })
    expect(result.serverInfo.name).toBe('kissd-design')
    expect(result.capabilities.tools.listChanged).toBe(false)
    expect(result.instructions).toContain('get_brand_rules')
  })

  it('offers read-only tools only', async () => {
    const { tools } = (await rpc('tools/list')).result
    expect(tools.map((t: { name: string }) => t.name).sort()).toEqual(Object.keys(EXAMPLES).sort())
    for (const tool of tools) expect(tool.annotations).toMatchObject({ readOnlyHint: true, destructiveHint: false })
  })

  it('answers every tool whole, within the size cap', async () => {
    for (const [name, args] of Object.entries(EXAMPLES)) {
      const result = await call(name, args)
      expect(result.isError, name).toBeFalsy()
      expect(result.content[0].text.length, name).toBeLessThan(MAX_OUTPUT_CHARS)
    }
  })

  it('refuses bad input with a message the agent can act on', async () => {
    const unknown = await call('get_pattern', { name: '../AGENTS' })
    expect(unknown.isError).toBe(true)
    expect(unknown.content[0].text).toContain('tool-form')
    for (const [name, args] of [
      ['get_tokens', { group: 'nope' }],
      ['get_css', { format: '../package.json' }],
      ['check_contrast', { foreground: 'x'.repeat(65), background: 'black' }],
    ] as const) {
      const response = await rpc('tools/call', { name, arguments: args })
      expect(response.error ?? response.result.isError, name).toBeTruthy()
    }
  })

  it('ships the files it reads in the Vercel function', () => {
    expect(nextConfig.outputFileTracingIncludes?.['/api/mcp']).toEqual(
      expect.arrayContaining(['./AGENTS.md', './css/kissd.css', './patterns/*.md', './tailwind/preset.mjs', './tokens/**/*.json']),
    )
  })
})
