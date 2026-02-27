import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'

export async function POST(request: NextRequest) {
  const body = await request.json()
  const { waiver_id, signer_name, signer_email, signer_phone, signature_data, fields_data } = body

  if (!waiver_id || !signer_name || !signature_data) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  // Get IP address
  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0] ||
    request.headers.get('x-real-ip') ||
    null

  const admin = createAdminClient()

  // Verify waiver exists and is active
  const { data: waiver } = await admin
    .from('waivers')
    .select('id, is_active')
    .eq('id', waiver_id)
    .eq('is_active', true)
    .single()

  if (!waiver) {
    return NextResponse.json({ error: 'Waiver not found or inactive' }, { status: 404 })
  }

  const { data, error } = await admin.from('signatures').insert({
    waiver_id,
    signer_name,
    signer_email: signer_email || null,
    signer_phone: signer_phone || null,
    signature_data,
    fields_data: fields_data || {},
    ip_address: ip,
  }).select().single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ signature: data }, { status: 201 })
}
