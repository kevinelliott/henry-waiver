import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { cookies } from 'next/headers'

interface MCPTool {
  name: string
  description: string
  inputSchema: object
}

const TOOLS: MCPTool[] = [
  {
    name: 'list_waivers',
    description: 'List all waivers with their signature counts for the authenticated user',
    inputSchema: {
      type: 'object',
      properties: {},
      required: [],
    },
  },
  {
    name: 'get_signatures',
    description: 'Get signatures for a specific waiver',
    inputSchema: {
      type: 'object',
      properties: {
        waiver_id: { type: 'string', description: 'The waiver UUID' },
        limit: { type: 'number', description: 'Max number of signatures to return (default 50)' },
      },
      required: ['waiver_id'],
    },
  },
  {
    name: 'create_waiver',
    description: 'Create a new waiver',
    inputSchema: {
      type: 'object',
      properties: {
        title: { type: 'string', description: 'Waiver title' },
        slug: { type: 'string', description: 'URL slug (unique, lowercase, hyphens)' },
        description: { type: 'string', description: 'Waiver text shown to signers' },
      },
      required: ['title', 'slug'],
    },
  },
  {
    name: 'get_stats',
    description: 'Get overall stats: total waivers, total signatures, active waivers',
    inputSchema: {
      type: 'object',
      properties: {},
      required: [],
    },
  },
]

async function getUser(req: NextRequest) {
  const cookieStore = cookies()
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() { return cookieStore.getAll() },
        setAll() {},
      },
    }
  )

  // Try session first
  const { data: { user } } = await supabase.auth.getUser()
  if (user) return user

  // Try Bearer token
  const auth = req.headers.get('authorization')
  if (auth?.startsWith('Bearer ')) {
    const token = auth.slice(7)
    const { data: { user: tokenUser } } = await supabase.auth.getUser(token)
    return tokenUser
  }

  return null
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { method, params } = body

  // Handle MCP protocol methods
  if (method === 'initialize') {
    return NextResponse.json({
      jsonrpc: '2.0',
      id: body.id,
      result: {
        protocolVersion: '2024-11-05',
        capabilities: { tools: {} },
        serverInfo: { name: 'henry-waiver', version: '1.0.0' },
      },
    })
  }

  if (method === 'tools/list') {
    return NextResponse.json({
      jsonrpc: '2.0',
      id: body.id,
      result: { tools: TOOLS },
    })
  }

  if (method === 'tools/call') {
    const user = await getUser(req)
    if (!user) {
      return NextResponse.json({
        jsonrpc: '2.0',
        id: body.id,
        error: { code: -32001, message: 'Unauthorized' },
      })
    }

    const admin = createAdminClient()
    const toolName = params?.name
    const toolArgs = params?.arguments || {}

    try {
      let result: unknown

      if (toolName === 'list_waivers') {
        const { data: waivers } = await admin
          .from('waivers')
          .select('id, title, slug, is_active, created_at')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })

        const waiverIds = (waivers || []).map((w) => w.id)
        const { data: sigCounts } = waiverIds.length
          ? await admin
              .from('signatures')
              .select('waiver_id')
              .in('waiver_id', waiverIds)
          : { data: [] }

        const countMap: Record<string, number> = {}
        for (const sig of sigCounts || []) {
          countMap[sig.waiver_id] = (countMap[sig.waiver_id] || 0) + 1
        }

        result = (waivers || []).map((w) => ({
          ...w,
          signature_count: countMap[w.id] || 0,
        }))
      } else if (toolName === 'get_signatures') {
        const { waiver_id, limit = 50 } = toolArgs

        // Verify ownership
        const { data: waiver } = await admin
          .from('waivers')
          .select('id')
          .eq('id', waiver_id)
          .eq('user_id', user.id)
          .single()

        if (!waiver) {
          throw new Error('Waiver not found or access denied')
        }

        const { data: signatures } = await admin
          .from('signatures')
          .select('id, signer_name, signer_email, signer_phone, signed_at, ip_address, fields_data')
          .eq('waiver_id', waiver_id)
          .order('signed_at', { ascending: false })
          .limit(limit)

        result = signatures || []
      } else if (toolName === 'create_waiver') {
        const { title, slug, description } = toolArgs

        const { data, error } = await admin
          .from('waivers')
          .insert({
            user_id: user.id,
            title,
            slug,
            description: description || null,
            fields: [],
            is_active: true,
          })
          .select()
          .single()

        if (error) throw new Error(error.message)
        result = data
      } else if (toolName === 'get_stats') {
        const { data: waivers } = await admin
          .from('waivers')
          .select('id, is_active')
          .eq('user_id', user.id)

        const waiverIds = (waivers || []).map((w) => w.id)
        const { count: sigCount } = waiverIds.length
          ? await admin
              .from('signatures')
              .select('id', { count: 'exact', head: true })
              .in('waiver_id', waiverIds)
          : { count: 0 }

        result = {
          total_waivers: (waivers || []).length,
          active_waivers: (waivers || []).filter((w) => w.is_active).length,
          total_signatures: sigCount || 0,
        }
      } else {
        throw new Error(`Unknown tool: ${toolName}`)
      }

      return NextResponse.json({
        jsonrpc: '2.0',
        id: body.id,
        result: {
          content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
        },
      })
    } catch (err) {
      return NextResponse.json({
        jsonrpc: '2.0',
        id: body.id,
        error: {
          code: -32000,
          message: err instanceof Error ? err.message : 'Tool execution failed',
        },
      })
    }
  }

  return NextResponse.json({
    jsonrpc: '2.0',
    id: body.id,
    error: { code: -32601, message: 'Method not found' },
  })
}
