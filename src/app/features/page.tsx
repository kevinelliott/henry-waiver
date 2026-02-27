import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Link from 'next/link'

const features = [
  {
    category: 'Waiver Builder',
    items: [
      {
        icon: '📝',
        title: 'Drag-and-drop field builder',
        description:
          'Add text fields, checkboxes, date pickers, and more. Customize labels and mark fields as required.',
      },
      {
        icon: '👀',
        title: 'Live preview',
        description:
          'See exactly how your waiver will look to signers as you build it.',
      },
      {
        icon: '🔗',
        title: 'Custom slug URLs',
        description:
          'Get a clean URL like henrywaiver.com/sign/your-business-name for easy sharing.',
      },
    ],
  },
  {
    category: 'Signing Experience',
    items: [
      {
        icon: '📱',
        title: 'Mobile-optimized',
        description:
          'The signing page is designed for phones first. Works perfectly on any screen size.',
      },
      {
        icon: '✍️',
        title: 'Signature pad',
        description:
          'Smooth, natural-feeling signature capture with touch and mouse support.',
      },
      {
        icon: '⚡',
        title: 'No account required',
        description:
          'Signers just open the link — no app download, no account creation needed.',
      },
    ],
  },
  {
    category: 'Records & Compliance',
    items: [
      {
        icon: '🕐',
        title: 'Timestamped records',
        description:
          'Every signature includes exact date/time, IP address, and all field responses.',
      },
      {
        icon: '📊',
        title: 'CSV export',
        description:
          'Download all your signature data as a spreadsheet for record-keeping or analysis.',
      },
      {
        icon: '🔒',
        title: 'Secure storage',
        description:
          'Signatures stored securely in Supabase with row-level security. Your data stays yours.',
      },
    ],
  },
  {
    category: 'Business Tools',
    items: [
      {
        icon: '📷',
        title: 'QR code generation',
        description:
          'Generate a QR code for your waiver to display at your business location.',
      },
      {
        icon: '🏢',
        title: 'Business branding',
        description:
          'Add your business name and logo to waivers on Starter and Growth plans.',
      },
      {
        icon: '🔌',
        title: 'REST API & MCP server',
        description:
          'Integrate with your existing tools using our RESTful API or Model Context Protocol server.',
      },
    ],
  },
]

export default function FeaturesPage() {
  return (
    <div className="min-h-screen">
      <Nav />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Everything you need for digital waivers
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            HenryWaiver gives you all the tools to create, share, and manage
            liability waivers — without the complexity or high price.
          </p>
        </div>

        <div className="space-y-20">
          {features.map((section) => (
            <div key={section.category}>
              <h2 className="text-2xl font-bold text-gray-900 mb-8 pb-3 border-b border-gray-200">
                {section.category}
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {section.items.map((item) => (
                  <div key={item.title} className="card hover:shadow-md transition-shadow">
                    <div className="text-3xl mb-3">{item.icon}</div>
                    <h3 className="font-semibold text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center bg-indigo-50 rounded-2xl p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to get started?
          </h2>
          <p className="text-gray-600 mb-8">
            Create your first waiver free — no credit card required.
          </p>
          <Link href="/signup" className="btn-primary text-base px-8 py-3">
            Start for free
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  )
}
