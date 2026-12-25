import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // The MCP server reads these at runtime (lib/mcp/source.ts), so they have to
  // ship inside its Vercel function.
  outputFileTracingIncludes: {
    '/api/mcp': [
      './AGENTS.md',
      './css/kissd.css',
      './patterns/*.md',
      './tailwind/preset.mjs',
      './tokens/**/*.json',
    ],
  },
}

export default nextConfig
