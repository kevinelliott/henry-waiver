import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Link from 'next/link'

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: '/month',
    description: 'Perfect for getting started',
    cta: 'Get started free',
    href: '/signup',
    highlight: false,
    features: [
      '1 active waiver',
      '50 signatures/month',
      'Signature pad',
      'Timestamped records',
      'Share link',
      'QR code',
    ],
    missing: [
      'CSV export',
      'Business branding',
      'PDF export',
      'REST API access',
      'Custom domain',
    ],
  },
  {
    name: 'Starter',
    price: '$9',
    period: '/month',
    description: 'For growing small businesses',
    cta: 'Start Starter plan',
    href: '/signup?plan=starter',
    highlight: true,
    features: [
      '10 active waivers',
      'Unlimited signatures',
      'Signature pad',
      'Timestamped records',
      'Share link',
      'QR code',
      'CSV export',
      'Business logo & branding',
    ],
    missing: ['PDF export', 'REST API access', 'Custom domain'],
  },
  {
    name: 'Growth',
    price: '$29',
    period: '/month',
    description: 'For established businesses',
    cta: 'Start Growth plan',
    href: '/signup?plan=growth',
    highlight: false,
    features: [
      'Unlimited waivers',
      'Unlimited signatures',
      'Signature pad',
      'Timestamped records',
      'Share link',
      'QR code',
      'CSV export',
      'Business logo & branding',
      'PDF export',
      'REST API access',
      'MCP server integration',
      'Custom domain',
      'Priority support',
    ],
    missing: [],
  },
]

const faqs = [
  {
    q: 'Are digital waivers legally binding?',
    a: 'Yes, electronic signatures are legally recognized under the ESIGN Act and UETA in the US. Our waivers capture timestamp, IP address, and signature data to create a strong audit trail.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Yes, you can cancel your subscription at any time. You\'ll keep access to your plan until the end of your billing period.',
  },
  {
    q: 'What happens to my data if I downgrade?',
    a: 'All your existing signatures and waivers are preserved. You just won\'t be able to create new waivers beyond the plan limit.',
  },
  {
    q: 'Do signers need to create an account?',
    a: 'No. Signers just open the link or scan the QR code and sign. No account, no app download required.',
  },
  {
    q: 'Can I use my own domain?',
    a: 'Yes, custom domains are available on the Growth plan. Contact us to set up your custom domain.',
  },
]

export default function PricingPage() {
  return (
    <div className="min-h-screen">
      <Nav />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Simple, transparent pricing
          </h1>
          <p className="text-xl text-gray-600">
            Starts at $9/mo vs $29/mo for WaiverSign and WaiverForever. Cancel anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl border p-8 flex flex-col ${
                plan.highlight
                  ? 'border-indigo-600 shadow-lg relative'
                  : 'border-gray-200'
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-indigo-600 text-white text-xs font-semibold px-4 py-1.5 rounded-full">
                    Most popular
                  </span>
                </div>
              )}
              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-900 mb-1">
                  {plan.name}
                </h2>
                <p className="text-sm text-gray-500 mb-4">{plan.description}</p>
                <div className="flex items-end gap-1">
                  <span className="text-4xl font-bold text-gray-900">
                    {plan.price}
                  </span>
                  <span className="text-gray-500 mb-1">{plan.period}</span>
                </div>
              </div>

              <Link
                href={plan.href}
                className={`text-center py-2.5 px-5 rounded-lg font-semibold transition-colors mb-8 ${
                  plan.highlight
                    ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                }`}
              >
                {plan.cta}
              </Link>

              <div className="flex-1 space-y-3">
                {plan.features.map((f) => (
                  <div key={f} className="flex items-start gap-2">
                    <span className="text-green-500 mt-0.5">✓</span>
                    <span className="text-sm text-gray-700">{f}</span>
                  </div>
                ))}
                {plan.missing.map((f) => (
                  <div key={f} className="flex items-start gap-2 opacity-40">
                    <span className="text-gray-400 mt-0.5">✗</span>
                    <span className="text-sm text-gray-500">{f}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Competitor comparison */}
        <div className="mb-20">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Compare to alternatives
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">
                    Feature
                  </th>
                  <th className="text-center py-3 px-4 font-semibold text-indigo-600">
                    HenryWaiver
                  </th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-500">
                    WaiverSign
                  </th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-500">
                    WaiverForever
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  ['Starting price', '$0/mo', '$29/mo', '$29/mo'],
                  ['Paid plan', '$9/mo', '$29/mo', '$29/mo'],
                  ['Digital signatures', '✅', '✅', '✅'],
                  ['Mobile-friendly', '✅', '✅', '✅'],
                  ['QR codes', '✅', '✅', '⚠️'],
                  ['CSV export', '✅', '✅', '✅'],
                  ['REST API', '✅', '⚠️', '❌'],
                  ['MCP server', '✅', '❌', '❌'],
                  ['Free plan', '✅', '❌', '❌'],
                ].map(([feature, ...vals]) => (
                  <tr key={feature} className="hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm text-gray-700">{feature}</td>
                    {vals.map((v, i) => (
                      <td
                        key={i}
                        className={`py-3 px-4 text-sm text-center ${
                          i === 0 ? 'text-indigo-700 font-medium' : 'text-gray-500'
                        }`}
                      >
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Frequently asked questions
          </h2>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.q} className="card">
                <h3 className="font-semibold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-sm text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
