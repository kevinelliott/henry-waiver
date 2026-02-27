'use client'

import { Toaster } from 'react-hot-toast'

export default function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          background: '#fff',
          color: '#111827',
          border: '1px solid #e5e7eb',
          borderRadius: '0.75rem',
          boxShadow: '0 1px 3px 0 rgba(0,0,0,0.1)',
        },
        success: {
          iconTheme: { primary: '#4f46e5', secondary: '#fff' },
        },
      }}
    />
  )
}
