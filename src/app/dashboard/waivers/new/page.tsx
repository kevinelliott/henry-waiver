'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { slugify } from '@/lib/utils'
import toast from 'react-hot-toast'
import type { WaiverField } from '@/lib/types'
import Link from 'next/link'

const FIELD_TYPES: { type: WaiverField['type']; label: string }[] = [
  { type: 'text', label: 'Text input' },
  { type: 'email', label: 'Email' },
  { type: 'phone', label: 'Phone' },
  { type: 'checkbox', label: 'Checkbox' },
  { type: 'date', label: 'Date' },
  { type: 'select', label: 'Dropdown' },
]

let fieldCounter = 0

function makeId() {
  return `field-${Date.now()}-${++fieldCounter}`
}

export default function NewWaiverPage() {
  const router = useRouter()

  const [title, setTitle] = useState('')
  const [slug, setSlug] = useState('')
  const [description, setDescription] = useState('')
  const [fields, setFields] = useState<WaiverField[]>([])
  const [loading, setLoading] = useState(false)
  const [slugManual, setSlugManual] = useState(false)

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value)
    if (!slugManual) setSlug(slugify(e.target.value))
  }

  const addField = (type: WaiverField['type']) => {
    const newField: WaiverField = {
      id: makeId(),
      type,
      label: `${type.charAt(0).toUpperCase() + type.slice(1)} field`,
      required: false,
      placeholder: '',
      options: type === 'select' ? ['Option 1', 'Option 2'] : undefined,
    }
    setFields((prev) => [...prev, newField])
  }

  const updateField = (id: string, updates: Partial<WaiverField>) => {
    setFields((prev) => prev.map((f) => (f.id === id ? { ...f, ...updates } : f)))
  }

  const removeField = (id: string) => {
    setFields((prev) => prev.filter((f) => f.id !== id))
  }

  const moveField = (id: string, direction: 'up' | 'down') => {
    setFields((prev) => {
      const idx = prev.findIndex((f) => f.id === id)
      if (idx === -1) return prev
      const next = [...prev]
      const target = direction === 'up' ? idx - 1 : idx + 1
      if (target < 0 || target >= next.length) return prev
      ;[next[idx], next[target]] = [next[target], next[idx]]
      return next
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) { toast.error('Please enter a waiver title'); return }
    if (!slug.trim()) { toast.error('Please enter a URL slug'); return }

    setLoading(true)
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { toast.error('Not authenticated'); setLoading(false); return }

    const { data, error } = await supabase
      .from('waivers')
      .insert({
        user_id: user.id,
        title: title.trim(),
        slug: slug.trim(),
        description: description.trim() || null,
        fields,
        is_active: true,
      })
      .select()
      .single()

    if (error) {
      if (error.code === '23505') {
        toast.error('That URL slug is already taken. Try a different one.')
      } else {
        toast.error('Failed to create waiver: ' + error.message)
      }
      setLoading(false)
      return
    }

    toast.success('Waiver created!')
    router.push(`/dashboard/waivers/${data.id}`)
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center gap-3 mb-8">
        <Link href="/dashboard" className="text-gray-400 hover:text-gray-600 text-sm">
          ← Waivers
        </Link>
        <span className="text-gray-300">/</span>
        <h1 className="text-2xl font-bold text-gray-900">New Waiver</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="card space-y-4">
          <h2 className="font-semibold text-gray-900 text-lg">Waiver details</h2>
          <div>
            <label htmlFor="title" className="label">Waiver title *</label>
            <input id="title" type="text" required value={title} onChange={handleTitleChange} className="input" placeholder="e.g. Gym Liability Waiver" />
          </div>
          <div>
            <label htmlFor="slug" className="label">
              URL slug *{' '}
              <span className="text-gray-400 font-normal">
                — /sign/<strong>{slug || 'your-slug'}</strong>
              </span>
            </label>
            <input
              id="slug"
              type="text"
              required
              value={slug}
              onChange={(e) => { setSlugManual(true); setSlug(slugify(e.target.value)) }}
              className="input font-mono text-sm"
              placeholder="my-gym-waiver"
            />
          </div>
          <div>
            <label htmlFor="description" className="label">Waiver text / description</label>
            <textarea
              id="description"
              rows={8}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="input resize-none"
              placeholder="Enter your waiver text here. Customers will read this before signing."
            />
          </div>
        </div>

        <div className="card space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-gray-900 text-lg">Custom fields</h2>
            <p className="text-sm text-gray-500">{fields.length} field{fields.length !== 1 ? 's' : ''}</p>
          </div>
          <p className="text-sm text-gray-500">
            Name, email, and phone are always collected. Add extra fields below.
          </p>

          {fields.length > 0 && (
            <div className="space-y-3">
              {fields.map((field, idx) => (
                <FieldEditor
                  key={field.id}
                  field={field}
                  isFirst={idx === 0}
                  isLast={idx === fields.length - 1}
                  onUpdate={(updates) => updateField(field.id, updates)}
                  onRemove={() => removeField(field.id)}
                  onMove={(dir) => moveField(field.id, dir)}
                />
              ))}
            </div>
          )}

          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">Add field:</p>
            <div className="flex flex-wrap gap-2">
              {FIELD_TYPES.map((ft) => (
                <button
                  key={ft.type}
                  type="button"
                  onClick={() => addField(ft.type)}
                  className="text-sm btn-secondary py-1.5 px-3"
                >
                  + {ft.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <button type="submit" disabled={loading} className="btn-primary flex-1 justify-center">
            {loading ? 'Creating...' : 'Create waiver'}
          </button>
          <Link href="/dashboard" className="btn-secondary px-6">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  )
}

function FieldEditor({
  field, isFirst, isLast, onUpdate, onRemove, onMove,
}: {
  field: WaiverField
  isFirst: boolean
  isLast: boolean
  onUpdate: (updates: Partial<WaiverField>) => void
  onRemove: () => void
  onMove: (dir: 'up' | 'down') => void
}) {
  return (
    <div className="border border-gray-200 rounded-lg p-4 bg-gray-50 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide bg-white border border-gray-200 px-2 py-0.5 rounded">
          {field.type}
        </span>
        <div className="flex items-center gap-1">
          <button type="button" onClick={() => onMove('up')} disabled={isFirst} className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-30" title="Move up">↑</button>
          <button type="button" onClick={() => onMove('down')} disabled={isLast} className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-30" title="Move down">↓</button>
          <button type="button" onClick={onRemove} className="p-1 text-red-400 hover:text-red-600 ml-1" title="Remove">✕</button>
        </div>
      </div>
      <div>
        <label className="label">Label</label>
        <input type="text" value={field.label} onChange={(e) => onUpdate({ label: e.target.value })} className="input text-sm" />
      </div>
      {field.type !== 'checkbox' && (
        <div>
          <label className="label">Placeholder</label>
          <input type="text" value={field.placeholder || ''} onChange={(e) => onUpdate({ placeholder: e.target.value })} className="input text-sm" />
        </div>
      )}
      {field.type === 'select' && (
        <div>
          <label className="label">Options (one per line)</label>
          <textarea
            rows={3}
            value={(field.options || []).join('\n')}
            onChange={(e) => onUpdate({ options: e.target.value.split('\n').filter(Boolean) })}
            className="input text-sm resize-none"
          />
        </div>
      )}
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id={`req-${field.id}`}
          checked={field.required}
          onChange={(e) => onUpdate({ required: e.target.checked })}
          className="w-4 h-4 text-indigo-600 rounded"
        />
        <label htmlFor={`req-${field.id}`} className="text-sm text-gray-700">Required field</label>
      </div>
    </div>
  )
}
