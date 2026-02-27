'use client'

import { useState, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import SignaturePad from '@/components/SignaturePad'

interface WaiverField {
  id: string
  type: 'text' | 'checkbox' | 'date' | 'select'
  label: string
  required: boolean
  options?: string[]
}

interface Waiver {
  id: string
  title: string
  description: string | null
  fields: WaiverField[]
}

interface Props {
  waiver: Waiver
}

export default function SigningForm({ waiver }: Props) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [signatureData, setSignatureData] = useState<string | null>(null)
  const [fieldValues, setFieldValues] = useState<Record<string, string | boolean>>({})
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSignatureChange = useCallback((data: string | null) => {
    setSignatureData(data)
  }, [])

  const handleFieldChange = (id: string, value: string | boolean) => {
    setFieldValues((prev) => ({ ...prev, [id]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!signatureData) {
      setError('Please provide your signature before submitting.')
      return
    }

    // Validate required custom fields
    const fields: WaiverField[] = waiver.fields || []
    for (const field of fields) {
      if (field.required && !fieldValues[field.id]) {
        setError(`"${field.label}" is required.`)
        return
      }
    }

    setLoading(true)

    const supabase = createClient()
    const { error: insertError } = await supabase.from('signatures').insert({
      waiver_id: waiver.id,
      signer_name: name,
      signer_email: email || null,
      signer_phone: phone || null,
      signature_data: signatureData,
      fields_data: fieldValues,
    })

    if (insertError) {
      setError('Failed to submit signature. Please try again.')
      setLoading(false)
      return
    }

    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="card text-center py-12">
        <div className="text-5xl mb-4">✅</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Waiver Signed!
        </h2>
        <p className="text-gray-600">
          Thank you, <strong>{name}</strong>. Your signature has been recorded
          with a timestamp.
        </p>
        <p className="text-sm text-gray-400 mt-4">
          Signed on {new Date().toLocaleString()}
        </p>
      </div>
    )
  }

  const fields: WaiverField[] = waiver.fields || []

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Waiver text */}
      {waiver.description && (
        <div className="card bg-amber-50 border-amber-200">
          <h2 className="text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
            Waiver &amp; Release
          </h2>
          <div className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed max-h-48 overflow-y-auto">
            {waiver.description}
          </div>
        </div>
      )}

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
      {fields.length > 0 && (
        <div className="card space-y-4">
          <h2 className="font-semibold text-gray-900">Additional Information</h2>
          {fields.map((field) => (
            <div key={field.id}>
              <label htmlFor={field.id} className="label">
                {field.label}
                {field.required && <span className="text-red-500 ml-1">*</span>}
              </label>
              {field.type === 'text' && (
                <input
                  id={field.id}
                  type="text"
                  required={field.required}
                  value={(fieldValues[field.id] as string) || ''}
                  onChange={(e) => handleFieldChange(field.id, e.target.value)}
                  className="input"
                />
              )}
              {field.type === 'date' && (
                <input
                  id={field.id}
                  type="date"
                  required={field.required}
                  value={(fieldValues[field.id] as string) || ''}
                  onChange={(e) => handleFieldChange(field.id, e.target.value)}
                  className="input"
                />
              )}
              {field.type === 'checkbox' && (
                <div className="flex items-center gap-3 mt-1">
                  <input
                    id={field.id}
                    type="checkbox"
                    required={field.required}
                    checked={(fieldValues[field.id] as boolean) || false}
                    onChange={(e) => handleFieldChange(field.id, e.target.checked)}
                    className="w-4 h-4 text-indigo-600 rounded"
                  />
                  <label htmlFor={field.id} className="text-sm text-gray-700">
                    I agree
                  </label>
                </div>
              )}
              {field.type === 'select' && field.options && (
                <select
                  id={field.id}
                  required={field.required}
                  value={(fieldValues[field.id] as string) || ''}
                  onChange={(e) => handleFieldChange(field.id, e.target.value)}
                  className="input"
                >
                  <option value="">Select an option</option>
                  {field.options.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Signature */}
      <div className="card">
        <h2 className="font-semibold text-gray-900 mb-3">Signature *</h2>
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
        disabled={loading}
        className="btn-primary w-full justify-center text-base py-3"
      >
        {loading ? 'Submitting...' : 'I agree — Submit signature'}
      </button>

      <p className="text-xs text-gray-400 text-center">
        Your submission is timestamped and securely stored.
      </p>
    </form>
  )
}
