import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

// GET /api/v1/waivers — list user's waivers
export async function GET() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { data: waivers, error } = await supabase
    .from('waivers')
    .select('id, title, slug, is_active, created_at, fields')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ waivers })
}

// POST /api/v1/waivers — create a waiver
export async function POST(req: NextRequest) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  // Check subscription plan
  const { data: sub } = await supabase
    .from('subscriptions')
    .select('plan')
    .eq('user_id', user.id)
    .single()

  const plan = sub?.plan || 'free'
  const limits: Record<string, number> = { free: 1, starter: 10, growth: Infinity }
  const limit = limits[plan] || 1

  const { count } = await supabase
    .from('waivers')
    .select('id', { count: 'exact', head: true })
    .eq('user_id', user.id)

  if ((count || 0) >= limit) {
    return NextResponse.json(
      { error: `Your ${plan} plan allows ${limit === Infinity ? 'unlimited' : limit} waiver(s). Please upgrade.` },
      { status: 403 }
    )
  }

  const body = await req.json()
  const { title, slug, description, fields } = body

  if (!title || !slug) {
    return NextResponse.json({ error: 'title and slug are required' }, { status: 400 })
  }

  const { data, error } = await supabase
    .from('waivers')
    .insert({
      user_id: user.id,
      title,
      slug,
      description: description || null,
      fields: fields || [],
      is_active: true,
    })
    .select()
    .single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ waiver: data }, { status: 201 })
}
