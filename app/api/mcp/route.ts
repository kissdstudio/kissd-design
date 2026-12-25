import { createMcpHandler } from 'mcp-handler'
import { SERVER_NAME, registerTools, serverInstructions } from '@/lib/mcp/tools'
import { source } from '@/lib/mcp/source'

/**
 * /api/mcp: the design system as a read-only MCP server (stateless streamable
 * HTTP). No sign-in, because everything it returns is already public in this repo.
 */
export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const handler = createMcpHandler(registerTools, {
  serverInfo: { name: SERVER_NAME, version: source().core.$meta.version },
  instructions: serverInstructions(),
  // The tools never change while the server runs, so no client needs to hold a stream open.
  capabilities: { tools: { listChanged: false } },
  maxSubscriptions: 0,
})

export { handler as GET, handler as POST, handler as DELETE }
