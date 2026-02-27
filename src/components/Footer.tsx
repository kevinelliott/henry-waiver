import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 font-bold text-lg text-gray-900 mb-4">
              <span>✍️</span>
              <span>HenryWaiver</span>
            </div>
            <p className="text-sm text-gray-500">
              Digital liability waivers for modern small businesses.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Product</h3>
            <ul className="space-y-2">
              <li><Link href="/features" className="text-sm text-gray-500 hover:text-gray-900">Features</Link></li>
              <li><Link href="/pricing" className="text-sm text-gray-500 hover:text-gray-900">Pricing</Link></li>
              <li><Link href="/docs" className="text-sm text-gray-500 hover:text-gray-900">Docs</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Company</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-sm text-gray-500 hover:text-gray-900">About</Link></li>
              <li><Link href="/" className="text-sm text-gray-500 hover:text-gray-900">Blog</Link></li>
              <li><Link href="/" className="text-sm text-gray-500 hover:text-gray-900">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Legal</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-sm text-gray-500 hover:text-gray-900">Privacy</Link></li>
              <li><Link href="/" className="text-sm text-gray-500 hover:text-gray-900">Terms</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-200 mt-12 pt-8">
          <p className="text-sm text-gray-400 text-center">
            © {new Date().getFullYear()} HenryWaiver. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
