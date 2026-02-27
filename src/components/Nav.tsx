'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { useEffect, useState } from 'react'
import type { User } from '@supabase/supabase-js'

export default function Nav() {
  const pathname = usePathname()
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(({ data }) => setUser(data.user))
    const { data: listener } = supabase.auth.onAuthStateChange((_e, session) =>
      setUser(session?.user ?? null)
    )
    return () => listener.subscription.unsubscribe()
  }, [])

  const handleSignOut = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    window.location.href = '/'
  }

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl text-gray-900">
              <span>✍️</span>
              <span>HenryWaiver</span>
            </Link>
            <div className="hidden md:flex items-center gap-6">
              <Link
                href="/features"
                className={`text-sm font-medium transition-colors ${
                  pathname === '/features' ? 'text-indigo-600' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Features
              </Link>
              <Link
                href="/pricing"
                className={`text-sm font-medium transition-colors ${
                  pathname === '/pricing' ? 'text-indigo-600' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Pricing
              </Link>
              <Link
                href="/docs"
                className={`text-sm font-medium transition-colors ${
                  pathname === '/docs' ? 'text-indigo-600' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Docs
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {user ? (
              <>
                <Link href="/dashboard" className="btn-secondary text-sm">
                  Dashboard
                </Link>
                <button onClick={handleSignOut} className="text-sm text-gray-600 hover:text-gray-900 font-medium">
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="btn-secondary text-sm">
                  Log in
                </Link>
                <Link href="/signup" className="btn-primary text-sm">
                  Get started
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
