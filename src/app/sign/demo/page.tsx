import Nav from '@/components/Nav'
import Link from 'next/link'
import DemoSigningForm from './DemoSigningForm'

export const metadata = {
  title: 'Demo Waiver — HenryWaiver',
  description: 'See how digital waiver signing works with HenryWaiver.',
}

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Demo banner */}
      <div className="bg-indigo-600 text-white text-center py-2.5 px-4">
        <p className="text-sm font-medium">
          ✨ This is a live demo. Signatures are not saved.{' '}
          <Link href="/signup" className="underline font-semibold hover:text-indigo-100">
            Create your free account →
          </Link>
        </p>
      </div>

      <Nav />

      <div className="max-w-lg mx-auto px-4 py-10">
        {/* Header */}
        <div className="text-center mb-8">
          <p className="text-sm text-gray-500 mb-2">Acme Fitness Studio</p>
          <h1 className="text-2xl font-bold text-gray-900">
            Liability Waiver &amp; Release
          </h1>
          <p className="text-sm text-gray-500 mt-1">Demo — try signing below</p>
        </div>

        <DemoSigningForm />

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
