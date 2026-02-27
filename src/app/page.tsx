import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

const features = [
  {
    icon: '📱',
    title: 'Mobile-first signing',
    description:
      'Customers sign on their phones with a built-in signature pad. No app download required.',
  },
  {
    icon: '⚡',
    title: 'Instant setup',
    description:
      'Create your first waiver in under 2 minutes. Share a link or QR code and start collecting signatures immediately.',
  },
  {
    icon: '🔒',
    title: 'Legally defensible',
    description:
      'Every signature includes timestamp, IP address, and a full audit trail stored securely.',
  },
  {
    icon: '📊',
    title: 'Signature management',
    description:
      'View, search, and export all your signatures as CSV. Never lose a signed waiver again.',
  },
  {
    icon: '🎨',
    title: 'Custom fields',
    description:
      'Add text, checkbox, and date fields to capture exactly the information your business needs.',
  },
  {
    icon: '🔗',
    title: 'API & integrations',
    description:
      'RESTful API and MCP server for connecting with your existing tools and workflows.',
  },
]

const useCases = [
  { icon: '🏋️', label: 'Gyms & fitness studios' },
  { icon: '🧘', label: 'Yoga & pilates studios' },
  { icon: '🐕', label: 'Dog walkers & pet sitters' },
  { icon: '🎨', label: 'Tattoo parlors' },
  { icon: '🎉', label: 'Events & experiences' },
  { icon: '🧗', label: 'Adventure activities' },
]

const competitors = [
  { name: 'WaiverSign', price: '$29/mo' },
  { name: 'WaiverForever', price: '$29/mo' },
  { name: 'HenryWaiver', price: '$9/mo', highlight: true },
]

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Nav />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 text-sm font-medium px-4 py-1.5 rounded-full mb-8">
          <span>✨</span>
          <span>The affordable waiver solution for small businesses</span>
        </div>
        <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6 leading-tight">
          Digital liability waivers,{' '}
          <span className="text-indigo-600">done right</span>
        </h1>
        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
          Create professional digital waivers in minutes. Customers sign on
          their phone, you get timestamped records. No more paper, no more
          hassle.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/signup" className="btn-primary text-base px-8 py-3">
            Start free — no credit card
          </Link>
          <Link href="/sign/demo" className="btn-secondary text-base px-8 py-3">
            See a live demo
          </Link>
        </div>
        <p className="mt-4 text-sm text-gray-500">
          Free plan includes 1 waiver and 50 signatures/month
        </p>
      </section>

      {/* Use cases */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-medium text-gray-500 mb-8 uppercase tracking-wider">
            Perfect for
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {useCases.map((uc) => (
              <div
                key={uc.label}
                className="card text-center hover:shadow-md transition-shadow"
              >
                <div className="text-3xl mb-2">{uc.icon}</div>
                <p className="text-sm text-gray-700 font-medium">{uc.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Everything you need to protect your business
          </h2>
          <p className="text-lg text-gray-600">
            No complicated setup. Start collecting signed waivers today.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f) => (
            <div key={f.title} className="card hover:shadow-md transition-shadow">
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-sm text-gray-600">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing comparison */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            A fraction of the cost of competitors
          </h2>
          <p className="text-gray-600 mb-10">
            WaiverSign and WaiverForever charge $29+/mo. We start at $9.
          </p>
          <div className="card divide-y divide-gray-100">
            {competitors.map((c) => (
              <div
                key={c.name}
                className={`flex justify-between items-center py-4 ${
                  c.highlight ? 'bg-indigo-50 -mx-6 px-6 rounded-lg' : ''
                }`}
              >
                <span
                  className={`font-medium ${
                    c.highlight ? 'text-indigo-700' : 'text-gray-700'
                  }`}
                >
                  {c.highlight ? '✅ ' : '❌ '}
                  {c.name}
                </span>
                <span
                  className={`font-bold ${
                    c.highlight ? 'text-indigo-700' : 'text-gray-500 line-through'
                  }`}
                >
                  {c.price}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Link href="/pricing" className="btn-primary">
              See full pricing
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Up and running in 3 steps
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              step: '1',
              title: 'Create your waiver',
              desc: 'Add your business details, waiver text, and any custom fields you need.',
            },
            {
              step: '2',
              title: 'Share the link or QR code',
              desc: 'Send the link via text/email or display the QR code at your business.',
            },
            {
              step: '3',
              title: 'Collect signatures',
              desc: 'Customers sign on their phone. You get instant timestamped records.',
            },
          ].map((s) => (
            <div key={s.step} className="text-center">
              <div className="w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                {s.step}
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{s.title}</h3>
              <p className="text-gray-600 text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-indigo-600 py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to go paperless?
          </h2>
          <p className="text-indigo-100 text-lg mb-8">
            Join hundreds of small businesses using HenryWaiver to protect
            themselves and delight customers.
          </p>
          <Link
            href="/signup"
            className="bg-white text-indigo-600 hover:bg-indigo-50 font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            Start for free
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
