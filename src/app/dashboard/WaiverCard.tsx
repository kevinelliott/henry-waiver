'use client'

import Link from 'next/link'
import { useState } from 'react'
import QRCodeDisplay from '@/components/QRCodeDisplay'

interface Waiver {
  id: string
  title: string
  slug: string
  is_active: boolean
  created_at: string
}

interface Props {
  waiver: Waiver
  signatureCount: number
  baseUrl: string
}

export default function WaiverCard({ waiver, signatureCount, baseUrl }: Props) {
  const [showQR, setShowQR] = useState(false)
  const [copied, setCopied] = useState(false)
  const signUrl = `${baseUrl}/sign/${waiver.slug}`

  const copyLink = async () => {
    await navigator.clipboard.writeText(signUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="card hover:shadow-md transition-shadow">
      <div className="flex flex-col sm:flex-row sm:items-start gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <Link
              href={`/dashboard/waivers/${waiver.id}`}
              className="font-semibold text-gray-900 hover:text-indigo-600 transition-colors truncate"
            >
              {waiver.title}
            </Link>
            <span
              className={`shrink-0 text-xs px-2 py-0.5 rounded-full font-medium ${
                waiver.is_active
                  ? 'bg-green-100 text-green-700'
                  : 'bg-gray-100 text-gray-500'
              }`}
            >
              {waiver.is_active ? 'Active' : 'Inactive'}
            </span>
          </div>
          <p className="text-sm text-gray-500 truncate">
            {signUrl}
          </p>
          <p className="text-sm text-gray-500 mt-1">
            <span className="font-medium text-gray-700">{signatureCount}</span>{' '}
            signature{signatureCount !== 1 ? 's' : ''}
            {' · '}
            Created {new Date(waiver.created_at).toLocaleDateString()}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={copyLink}
            className="text-sm btn-secondary py-1.5 px-3"
          >
            {copied ? '✓ Copied' : '🔗 Copy link'}
          </button>
          <button
            onClick={() => setShowQR(!showQR)}
            className="text-sm btn-secondary py-1.5 px-3"
          >
            {showQR ? 'Hide QR' : '📷 QR code'}
          </button>
          <Link
            href={`/dashboard/waivers/${waiver.id}`}
            className="text-sm btn-secondary py-1.5 px-3"
          >
            View →
          </Link>
        </div>
      </div>

      {showQR && (
        <div className="mt-4 pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-start gap-4">
          <div className="bg-white rounded-lg p-2 border border-gray-200">
            <QRCodeDisplay url={signUrl} size={128} />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-700 mb-1">
              Scan to sign waiver
            </p>
            <p className="text-xs text-gray-500 mb-3">
              Display this at your business or include it in emails.
            </p>
            <a
              href={signUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-indigo-600 hover:underline"
            >
              Open signing page →
            </a>
          </div>
        </div>
      )}
    </div>
  )
}
