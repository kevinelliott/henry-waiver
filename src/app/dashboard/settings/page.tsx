'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import toast from 'react-hot-toast'
import Link from 'next/link'

export default function SettingsPage() {
  const [businessName, setBusinessName] = useState('')
  const [loading, setLoading] = useState(false)
  const [plan, setPlan] = useState('free')
  const [userId, setUserId] = useState('')
  const [email, setEmail] = useState('')

  useEffect(() => {
    const load = async () => {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return
      setUserId(user.id)
      setEmail(user.email || '')

      const { data: profile } = await supabase
        .from('profiles')
        .select('business_name')
        .eq('user_id', user.id)
        .single()
      if (profile) setBusinessName(profile.business_name || '')

      const { data: sub } = await supabase
        .from('subscriptions')
        .select('plan')
        .eq('user_id', user.id)
        .single()
      if (sub) setPlan(sub.plan || 'free')
    }
    load()
  }, [])

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    const supabase = createClient()
    const { error } = await supabase
      .from('profiles')
      .upsert({ user_id: userId, business_name: businessName })
    if (error) {
      toast.error('Failed to save: ' + error.message)
    } else {
      toast.success('Profile saved!')
    }
    setLoading(false)
  }

  const handleBillingPortal = async () => {
    const id = toast.loading('Opening billing portal...')
    try {
      const res = await fetch('/api/stripe/portal', { method: 'POST' })
      const json = await res.json()
      toast.dismiss(id)
      if (json.url) {
        window.location.href = json.url
      } else {
        toast.error(json.error || 'Failed to open billing portal')
      }
    } catch {
      toast.dismiss(id)
      toast.error('Failed to open billing portal')
    }
  }

  const planColors: Record<string, string> = {
    free: 'bg-gray-100 text-gray-700',
    starter: 'bg-indigo-100 text-indigo-700',
    growth: 'bg-purple-100 text-purple-700',
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Settings</h1>

      <form onSubmit={handleSaveProfile} className="card mb-6 space-y-4">
        <h2 className="font-semibold text-gray-900 text-lg">Business profile</h2>
        <div>
          <label className="label">Email</label>
          <input type="email" value={email} disabled className="input bg-gray-50 text-gray-500 cursor-not-allowed" />
        </div>
        <div>
          <label className="label">Business name</label>
          <input
            type="text"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            className="input"
            placeholder="Acme Gym"
          />
          <p className="text-xs text-gray-400 mt-1">Shown to signers on your waiver page.</p>
        </div>
        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? 'Saving...' : 'Save profile'}
        </button>
      </form>

      <div className="card mb-6">
        <h2 className="font-semibold text-gray-900 text-lg mb-4">Subscription</h2>
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-sm text-gray-500 mb-1">Current plan</p>
            <span className={`text-sm font-semibold px-3 py-1 rounded-full capitalize ${planColors[plan] || planColors.free}`}>
              {plan}
            </span>
          </div>
          <p className="text-sm text-gray-500 text-right">
            {plan === 'free' && '1 waiver · 50 signatures/mo'}
            {plan === 'starter' && '10 waivers · Unlimited signatures'}
            {plan === 'growth' && 'Unlimited everything'}
          </p>
        </div>
        <div className="flex gap-3 flex-wrap">
          {plan === 'free' ? (
            <Link href="/pricing" className="btn-primary text-sm">Upgrade plan</Link>
          ) : (
            <button onClick={handleBillingPortal} className="btn-secondary text-sm">Manage subscription</button>
          )}
          {plan !== 'growth' && (
            <Link href="/pricing" className="btn-secondary text-sm">View all plans</Link>
          )}
        </div>
      </div>

      <div className="card">
        <h2 className="font-semibold text-gray-900 text-lg mb-2">API access</h2>
        <p className="text-sm text-gray-500 mb-4">REST API and MCP server are available on Growth plan.</p>
        {plan === 'growth' ? (
          <div>
            <p className="text-sm text-gray-700 mb-2">Use your Supabase JWT token as the API key. See docs for details.</p>
            <Link href="/docs" className="btn-secondary text-sm">View API docs</Link>
          </div>
        ) : (
          <Link href="/pricing" className="text-sm text-indigo-600 font-medium hover:underline">
            Upgrade to Growth to access the API →
          </Link>
        )}
      </div>
    </div>
  )
}
