import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

// GET /api/v1/waivers/[id]/signatures
export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  // Verify the waiver belongs to this user
  const { data: waiver } = await supabase
    .from('waivers')
    .select('id')
    .eq('id', params.id)
    .eq('user_id', user.id)
    .single()

  if (!waiver) {
    return NextResponse.json({ error: 'Waiver not found' }, { status: 404 })
  }

  const { data: signatures, error } = await supabase
    .from('signatures')
    .select('id, signer_name, signer_email, signer_phone, signed_at, ip_address, fields_data')
    .eq('waiver_id', params.id)
    .order('signed_at', { ascending: false })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ signatures })
}
