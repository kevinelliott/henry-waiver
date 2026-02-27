'use client'

import { useState, useCallback } from 'react'
import SignaturePad from '@/components/SignaturePad'
import Link from 'next/link'

const DEMO_FIELDS = [
  {
    id: 'emergency_contact',
    type: 'text' as const,
    label: 'Emergency contact name',
    required: false,
    placeholder: 'Jane Smith',
  },
  {
    id: 'health_conditions',
    type: 'checkbox' as const,
    label: 'I confirm I have no medical conditions that would prevent safe participation',
    required: true,
  },
]

const DEMO_DESCRIPTION = `ASSUMPTION OF RISK AND LIABILITY WAIVER

I, the undersigned, acknowledge that participation in fitness activities at Acme Fitness Studio involves inherent risks including, but not limited to, physical injury, muscle strains, and other health-related risks.

I voluntarily assume all risks associated with participation and agree to release Acme Fitness Studio, its owners, employees, and agents from any and all liability, claims, demands, or causes of action that may arise from my participation.

I confirm that I am physically fit and have no medical conditions that would impair my ability to participate safely. I agree to follow all instructions and rules set by the Studio.

This waiver is binding upon my heirs, legal representatives, and assigns.`

export default function DemoSigningForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [signatureData, setSignatureData] = useState<string | null>(null)
  const [fieldValues, setFieldValues] = useState<Record<string, string | boolean>>({})
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleSignatureChange = useCallback((data: string | null) => {
    setSignatureData(data)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!signatureData) {
      setError('Please draw your signature before submitting.')
      return
    }
    for (const field of DEMO_FIELDS) {
      if (field.required && !fieldValues[field.id]) {
        setError(`"${field.label}" is required.`)
        return
      }
    }
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="card text-center py-12 space-y-4">
        <div className="text-5xl">✅</div>
        <h2 className="text-2xl font-bold text-gray-900">Waiver Signed!</h2>
        <p className="text-gray-600">
          Thank you, <strong>{name}</strong>. In a real waiver, your signature
          would be timestamped and stored securely.
        </p>
        <p className="text-sm text-gray-400 mt-2">
          This was a demo — no data was saved.
        </p>
        <div className="pt-4">
          <Link href="/signup" className="btn-primary">
            Create your free account →
          </Link>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Waiver text */}
      <div className="card bg-amber-50 border-amber-200">
        <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
          Waiver &amp; Release
        </h2>
        <div className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed max-h-48 overflow-y-auto">
          {DEMO_DESCRIPTION}
        </div>
      </div>

      {/* Signer info */}
      <div className="card space-y-4">
        <h2 className="font-semibold text-gray-900">Your Information</h2>
        <div>
          <label htmlFor="name" className="label">Full name *</label>
          <input
            id="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="input"
            placeholder="Jane Smith"
          />
        </div>
        <div>
          <label htmlFor="email" className="label">Email address</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input"
            placeholder="jane@example.com"
          />
        </div>
        <div>
          <label htmlFor="phone" className="label">Phone number</label>
          <input
            id="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="input"
            placeholder="+1 (555) 000-0000"
          />
        </div>
      </div>

      {/* Custom fields */}
      <div className="card space-y-4">
        <h2 className="font-semibold text-gray-900">Additional Information</h2>
        {DEMO_FIELDS.map((field) => (
          <div key={field.id}>
            {field.type === 'text' && (
              <>
                <label htmlFor={field.id} className="label">
                  {field.label}
                </label>
                <input
                  id={field.id}
                  type="text"
                  value={(fieldValues[field.id] as string) || ''}
                  onChange={(e) =>
                    setFieldValues((p) => ({ ...p, [field.id]: e.target.value }))
                  }
                  className="input"
                  placeholder={field.placeholder}
                />
              </>
            )}
            {field.type === 'checkbox' && (
              <div className="flex items-start gap-3">
                <input
                  id={field.id}
                  type="checkbox"
                  required={field.required}
                  checked={(fieldValues[field.id] as boolean) || false}
                  onChange={(e) =>
                    setFieldValues((p) => ({ ...p, [field.id]: e.target.checked }))
                  }
                  className="w-4 h-4 mt-0.5 text-indigo-600 rounded shrink-0"
                />
                <label htmlFor={field.id} className="text-sm text-gray-700 leading-snug">
                  {field.label}
                  {field.required && <span className="text-red-500 ml-1">*</span>}
                </label>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Signature */}
      <div className="card">
        <h2 className="font-semibold text-gray-900 mb-1">Signature *</h2>
        <p className="text-sm text-gray-500 mb-4">
          By signing below, I agree to the terms stated above.
        </p>
        <SignaturePad onChange={handleSignatureChange} />
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3">
          {error}
        </div>
      )}

      <button
        type="submit"
        className="btn-primary w-full justify-center text-base py-3"
      >
        I agree — Submit signature (demo)
      </button>

      <p className="text-xs text-gray-400 text-center">
        Demo only — no data is stored.
      </p>
    </form>
  )
}
