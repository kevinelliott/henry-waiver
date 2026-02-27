import { createClient } from '@/lib/supabase/server'
import { notFound, redirect } from 'next/navigation'
import WaiverDetailClient from './WaiverDetailClient'
import { getBaseUrl } from '@/lib/utils'

interface Props {
  params: { id: string }
}

export default async function WaiverDetailPage({ params }: Props) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: waiver } = await supabase
    .from('waivers')
    .select('*')
    .eq('id', params.id)
    .eq('user_id', user.id)
    .single()

  if (!waiver) notFound()

  const { data: signatures } = await supabase
    .from('signatures')
    .select('*')
    .eq('waiver_id', waiver.id)
    .order('signed_at', { ascending: false })

  const { data: subscription } = await supabase
    .from('subscriptions')
    .select('plan')
    .eq('user_id', user.id)
    .single()

  return (
    <WaiverDetailClient
      waiver={waiver}
      signatures={signatures || []}
      plan={subscription?.plan || 'free'}
      baseUrl={getBaseUrl()}
    />
  )
}
