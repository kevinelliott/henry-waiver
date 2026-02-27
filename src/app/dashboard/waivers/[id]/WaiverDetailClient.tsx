'use client'

import { useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { formatDate, downloadCSV } from '@/lib/utils'
import QRCodeDisplay from '@/components/QRCodeDisplay'
import toast from 'react-hot-toast'
import type { Waiver, Signature } from '@/lib/types'
import { useRouter } from 'next/navigation'

interface Props {
  waiver: Waiver
  signatures: Signature[]
  plan: string
  baseUrl: string
}

export default function WaiverDetailClient({ waiver, signatures, plan, baseUrl }: Props) {
  const router = useRouter()
  const [showQR, setShowQR] = useState(false)
  const [copied, setCopied] = useState(false)
  const [toggling, setToggling] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [search, setSearch] = useState('')

  const signUrl = `${baseUrl}/sign/${waiver.slug}`
  const canExport = plan === 'starter' || plan === 'growth'

  const copyLink = async () => {
    await navigator.clipboard.writeText(signUrl)
    setCopied(true)
    toast.success('Link copied!')
    setTimeout(() => setCopied(false), 2000)
  }

  const toggleActive = async () => {
    setToggling(true)
    const supabase = createClient()
    const { error } = await supabase
      .from('waivers')
      .update({ is_active: !waiver.is_active })
      .eq('id', waiver.id)
    if (error) {
      toast.error('Failed to update status')
    } else {
      toast.success(waiver.is_active ? 'Waiver deactivated' : 'Waiver activated')
      router.refresh()
    }
    setToggling(false)
  }

  const deleteWaiver = async () => {
    if (!confirm(`Delete "${waiver.title}"? This will also delete all ${signatures.length} signatures. This cannot be undone.`)) return
    setDeleting(true)
    const supabase = createClient()
    const { error } = await supabase.from('waivers').delete().eq('id', waiver.id)
    if (error) {
      toast.error('Failed to delete waiver')
      setDeleting(false)
    } else {
      toast.success('Waiver deleted')
      router.push('/dashboard')
    }
  }

  const handleExportCSV = () => {
    if (!canExport) {
      toast.error('CSV export requires Starter or Growth plan')
      return
    }
    const rows = signatures.map((sig) => ({
      name: sig.signer_name,
      email: sig.signer_email || '',
      phone: sig.signer_phone || '',
      signed_at: sig.signed_at,
      ip_address: sig.ip_address || '',
      ...Object.fromEntries(
        Object.entries(sig.fields_data || {}).map(([k, v]) => [`field_${k}`, String(v)])
      ),
    }))
    downloadCSV(rows, `${waiver.slug}-signatures.csv`)
    toast.success('CSV downloaded!')
  }

  const filtered = signatures.filter(
    (s) =>
      s.signer_name.toLowerCase().includes(search.toLowerCase()) ||
      (s.signer_email || '').toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/dashboard" className="text-gray-400 hover:text-gray-600 text-sm">← Waivers</Link>
        <span className="text-gray-300">/</span>
        <h1 className="text-xl font-bold text-gray-900 truncate">{waiver.title}</h1>
        <span className={`shrink-0 text-xs px-2 py-0.5 rounded-full font-medium ${waiver.is_active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
          {waiver.is_active ? 'Active' : 'Inactive'}
        </span>
      </div>

      {/* Actions */}
      <div className="card mb-6">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          <div className="flex-1 min-w-0">
            <p className="text-xs text-gray-500 mb-0.5">Signing URL</p>
            <a href={signUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-indigo-600 hover:underline truncate block">
              {signUrl}
            </a>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <button onClick={copyLink} className="btn-secondary text-sm py-1.5 px-3">{copied ? '✓ Copied' : '🔗 Copy link'}</button>
            <button onClick={() => setShowQR(!showQR)} className="btn-secondary text-sm py-1.5 px-3">📷 QR code</button>
            <button onClick={toggleActive} disabled={toggling} className="btn-secondary text-sm py-1.5 px-3">
              {waiver.is_active ? '⏸ Deactivate' : '▶ Activate'}
            </button>
            <button onClick={deleteWaiver} disabled={deleting} className="text-sm py-1.5 px-3 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 transition-colors font-semibold">
              {deleting ? 'Deleting...' : '🗑 Delete'}
            </button>
          </div>
        </div>

        {showQR && (
          <div className="mt-4 pt-4 border-t border-gray-100 flex items-start gap-6">
            <div className="bg-white rounded-lg p-2 border border-gray-200">
              <QRCodeDisplay url={signUrl} size={160} />
            </div>
            <div>
              <p className="font-medium text-gray-900 mb-1">QR Code</p>
              <p className="text-sm text-gray-500">Display at your business. Customers scan to sign.</p>
            </div>
          </div>
        )}
      </div>

      {waiver.description && (
        <div className="card mb-6 bg-amber-50 border-amber-200">
          <h2 className="text-sm font-semibold text-gray-700 mb-2">Waiver text</h2>
          <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed max-h-32 overflow-y-auto">{waiver.description}</p>
        </div>
      )}

      {/* Signatures */}
      <div className="card">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="font-semibold text-gray-900 text-lg">Signatures</h2>
            <p className="text-sm text-gray-500">{signatures.length} total · {filtered.length} shown</p>
          </div>
          <div className="flex gap-2 flex-wrap">
            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input text-sm py-1.5 w-52"
            />
            <button
              onClick={handleExportCSV}
              className={`btn-secondary text-sm py-1.5 px-3 ${!canExport ? 'opacity-50' : ''}`}
              title={!canExport ? 'Upgrade to export CSV' : 'Download CSV'}
            >
              📥 Export CSV
            </button>
          </div>
        </div>

        {!canExport && (
          <div className="bg-indigo-50 border border-indigo-100 rounded-lg px-4 py-3 mb-4 text-sm text-indigo-700 flex items-center justify-between">
            <span>CSV export is available on Starter and Growth plans.</span>
            <Link href="/pricing" className="font-semibold hover:underline ml-2">Upgrade →</Link>
          </div>
        )}

        {filtered.length === 0 ? (
          <div className="text-center py-12">
            {signatures.length === 0 ? (
              <>
                <div className="text-4xl mb-3">✍️</div>
                <p className="font-medium text-gray-600">No signatures yet</p>
                <p className="text-sm text-gray-400 mt-1">Share the link above to start collecting signatures.</p>
              </>
            ) : (
              <p className="text-gray-400">No signatures match your search.</p>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-2 px-3 font-medium text-gray-500">Name</th>
                  <th className="text-left py-2 px-3 font-medium text-gray-500">Email</th>
                  <th className="text-left py-2 px-3 font-medium text-gray-500">Phone</th>
                  <th className="text-left py-2 px-3 font-medium text-gray-500">Signed at</th>
                  <th className="text-left py-2 px-3 font-medium text-gray-500">Signature</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((sig) => (
                  <tr key={sig.id} className="hover:bg-gray-50">
                    <td className="py-3 px-3 font-medium text-gray-900">{sig.signer_name}</td>
                    <td className="py-3 px-3 text-gray-600">{sig.signer_email || '—'}</td>
                    <td className="py-3 px-3 text-gray-600">{sig.signer_phone || '—'}</td>
                    <td className="py-3 px-3 text-gray-500 whitespace-nowrap">{formatDate(sig.signed_at)}</td>
                    <td className="py-3 px-3">
                      {sig.signature_data ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={sig.signature_data} alt={`Signature of ${sig.signer_name}`} className="h-8 w-24 object-contain border border-gray-100 rounded bg-white" />
                      ) : (
                        <span className="text-gray-400">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
