import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import SigningForm from './SigningForm'

interface Props {
  params: { slug: string }
}

export default async function SignPage({ params }: Props) {
  const supabase = createClient()

  const { data: waiver } = await supabase
    .from('waivers')
    .select('*')
    .eq('slug', params.slug)
    .eq('is_active', true)
    .single()

  if (!waiver) notFound()

  // Get business profile
  const { data: profile } = await supabase
    .from('profiles')
    .select('business_name, logo_url')
    .eq('user_id', waiver.user_id)
    .single()

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-lg mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          {profile?.logo_url && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={profile.logo_url}
              alt={profile.business_name || 'Business logo'}
              className="h-12 mx-auto mb-4 object-contain"
            />
          )}
          <p className="text-sm text-gray-500 mb-2">
            {profile?.business_name || 'Digital Waiver'}
          </p>
          <h1 className="text-2xl font-bold text-gray-900">{waiver.title}</h1>
        </div>

        <SigningForm waiver={waiver} />

        <div className="mt-8 text-center">
          <p className="text-xs text-gray-400">
            Powered by{' '}
            <span className="font-medium">✍️ HenryWaiver</span>
          </p>
        </div>
      </div>
    </div>
  )
}
