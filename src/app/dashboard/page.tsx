import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { getBaseUrl } from '@/lib/utils'
import WaiverCard from './WaiverCard'

export default async function DashboardPage() {
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Get waivers with signature counts
  const { data: waivers } = await supabase
    .from('waivers')
    .select(`
      *,
      signatures(count)
    `)
    .eq('user_id', user!.id)
    .order('created_at', { ascending: false })

  const { data: subscription } = await supabase
    .from('subscriptions')
    .select('plan')
    .eq('user_id', user!.id)
    .single()

  const plan = subscription?.plan || 'free'
  const baseUrl = getBaseUrl()

  const planLimits: Record<string, number> = { free: 1, starter: 10, growth: Infinity }
  const limit = planLimits[plan] || 1
  const atLimit = (waivers?.length || 0) >= limit

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Your Waivers</h1>
          <p className="text-gray-500 text-sm mt-1">
            {waivers?.length || 0} waiver{waivers?.length !== 1 ? 's' : ''}
            {plan === 'free' && ` · ${1 - (waivers?.length || 0)} remaining on free plan`}
          </p>
        </div>
        <div className="flex items-center gap-3">
          {atLimit && plan !== 'growth' && (
            <Link href="/pricing" className="text-sm text-indigo-600 font-medium hover:underline">
              Upgrade for more waivers →
            </Link>
          )}
          <Link
            href="/dashboard/waivers/new"
            className={`btn-primary text-sm ${atLimit ? 'opacity-50 pointer-events-none' : ''}`}
          >
            + New waiver
          </Link>
        </div>
      </div>

      {waivers && waivers.length > 0 ? (
        <div className="grid gap-4">
          {waivers.map((waiver) => (
            <WaiverCard
              key={waiver.id}
              waiver={waiver}
              signatureCount={(waiver.signatures as { count: number }[])?.[0]?.count || 0}
              baseUrl={baseUrl}
            />
          ))}
        </div>
      ) : (
        <div className="card text-center py-20">
          <div className="text-5xl mb-4">📋</div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            No waivers yet
          </h2>
          <p className="text-gray-500 mb-6">
            Create your first waiver and start collecting digital signatures.
          </p>
          <Link href="/dashboard/waivers/new" className="btn-primary">
            Create your first waiver
          </Link>
        </div>
      )}

      {/* Stats row */}
      {waivers && waivers.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8">
          <div className="card">
            <p className="text-sm text-gray-500">Total waivers</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{waivers.length}</p>
          </div>
          <div className="card">
            <p className="text-sm text-gray-500">Total signatures</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              {waivers.reduce(
                (sum, w) => sum + ((w.signatures as { count: number }[])?.[0]?.count || 0),
                0
              )}
            </p>
          </div>
          <div className="card col-span-2 md:col-span-1">
            <p className="text-sm text-gray-500">Current plan</p>
            <p className="text-2xl font-bold text-gray-900 mt-1 capitalize">{plan}</p>
          </div>
        </div>
      )}
    </div>
  )
}
