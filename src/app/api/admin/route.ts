import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'

function checkAdminKey(req: NextRequest): boolean {
  const key = req.headers.get('x-admin-key')
  return key === process.env.ADMIN_API_KEY && !!process.env.ADMIN_API_KEY
}

// GET /api/admin — overview
export async function GET(req: NextRequest) {
  if (!checkAdminKey(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const admin = createAdminClient()

  const [
    { count: userCount },
    { count: waiverCount },
    { count: sigCount },
    { data: recentSignups },
  ] = await Promise.all([
    admin.from('profiles').select('id', { count: 'exact', head: true }),
    admin.from('waivers').select('id', { count: 'exact', head: true }),
    admin.from('signatures').select('id', { count: 'exact', head: true }),
    admin.from('profiles')
      .select('user_id, business_name, created_at')
      .order('created_at', { ascending: false })
      .limit(10),
  ])

  return NextResponse.json({
    stats: {
      total_users: userCount || 0,
      total_waivers: waiverCount || 0,
      total_signatures: sigCount || 0,
    },
    recent_signups: recentSignups || [],
  })
}
