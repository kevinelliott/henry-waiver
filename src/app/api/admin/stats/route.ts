import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'

function checkAdminKey(req: NextRequest): boolean {
  const key = req.headers.get('x-admin-key')
  return key === process.env.ADMIN_API_KEY && !!process.env.ADMIN_API_KEY
}

// GET /api/admin/stats
export async function GET(req: NextRequest) {
  if (!checkAdminKey(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const admin = createAdminClient()

  const [
    { count: userCount },
    { count: waiverCount },
    { count: sigCount },
    { count: activeWaiverCount },
    { data: planBreakdown },
  ] = await Promise.all([
    admin.from('profiles').select('id', { count: 'exact', head: true }),
    admin.from('waivers').select('id', { count: 'exact', head: true }),
    admin.from('signatures').select('id', { count: 'exact', head: true }),
    admin.from('waivers').select('id', { count: 'exact', head: true }).eq('is_active', true),
    admin.from('subscriptions').select('plan'),
  ])

  const planCounts: Record<string, number> = {}
  for (const sub of planBreakdown || []) {
    planCounts[sub.plan] = (planCounts[sub.plan] || 0) + 1
  }

  return NextResponse.json({
    users: userCount || 0,
    waivers: {
      total: waiverCount || 0,
      active: activeWaiverCount || 0,
    },
    signatures: sigCount || 0,
    plans: planCounts,
    timestamp: new Date().toISOString(),
  })
}
