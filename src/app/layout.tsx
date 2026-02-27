import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import ToastProvider from '@/components/ToastProvider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'HenryWaiver — Digital Liability Waivers for Small Businesses',
  description:
    'Create and collect digital liability waivers and consent forms. Perfect for gyms, studios, tattoo parlors, events, and dog walkers.',
  openGraph: {
    title: 'HenryWaiver',
    description: 'Digital liability waivers for small businesses',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <ToastProvider />
      </body>
    </html>
  )
}
