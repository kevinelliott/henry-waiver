import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export default function DocsPage() {
  return (
    <div className="min-h-screen">
      <Nav />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Documentation</h1>
        <p className="text-xl text-gray-600 mb-12">
          Everything you need to integrate HenryWaiver into your workflow.
        </p>

        {/* Quick start */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Start</h2>
          <div className="card space-y-4">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">1. Create a waiver</h3>
              <p className="text-sm text-gray-600">Go to Dashboard → New Waiver. Add your waiver title, description, and any custom fields.</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">2. Share the link</h3>
              <p className="text-sm text-gray-600">Copy the signing URL or download the QR code from your waiver dashboard.</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">3. View signatures</h3>
              <p className="text-sm text-gray-600">Click on any waiver in your dashboard to see all signatures with timestamps. Export as CSV anytime.</p>
            </div>
          </div>
        </section>

        {/* REST API */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">REST API</h2>
          <p className="text-gray-600 mb-6">
            Access your waivers and signatures programmatically. API access is available on Starter and Growth plans.
          </p>

          <div className="space-y-6">
            {[
              {
                method: 'GET',
                endpoint: '/api/v1/waivers',
                description: 'List all waivers for the authenticated user',
                auth: true,
              },
              {
                method: 'POST',
                endpoint: '/api/v1/waivers',
                description: 'Create a new waiver',
                auth: true,
                body: `{
  "title": "Gym Liability Waiver",
  "slug": "my-gym-waiver",
  "description": "By signing...",
  "fields": []
}`,
              },
              {
                method: 'GET',
                endpoint: '/api/v1/waivers/[id]/signatures',
                description: 'Get all signatures for a waiver',
                auth: true,
              },
            ].map((ep) => (
              <div key={ep.endpoint} className="card">
                <div className="flex items-center gap-3 mb-3">
                  <span
                    className={`text-xs font-bold px-2 py-1 rounded ${
                      ep.method === 'GET'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-green-100 text-green-700'
                    }`}
                  >
                    {ep.method}
                  </span>
                  <code className="text-sm font-mono text-gray-800">
                    {ep.endpoint}
                  </code>
                  {ep.auth && (
                    <span className="text-xs text-gray-400 ml-auto">
                      🔒 Auth required
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-600 mb-3">{ep.description}</p>
                {ep.body && (
                  <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 text-xs overflow-x-auto">
                    {ep.body}
                  </pre>
                )}
              </div>
            ))}
          </div>

          <div className="card mt-6 bg-gray-50">
            <h3 className="font-semibold text-gray-900 mb-3">Authentication</h3>
            <p className="text-sm text-gray-600 mb-3">
              Include your Supabase session token in the Authorization header:
            </p>
            <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 text-xs overflow-x-auto">
              {`Authorization: Bearer YOUR_ACCESS_TOKEN`}
            </pre>
          </div>
        </section>

        {/* MCP Server */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">MCP Server</h2>
          <p className="text-gray-600 mb-6">
            HenryWaiver includes a Model Context Protocol (MCP) server for integrating with AI assistants like Claude.
          </p>

          <div className="card mb-6">
            <h3 className="font-semibold text-gray-900 mb-3">Endpoint</h3>
            <code className="text-sm font-mono text-indigo-600">
              POST /api/mcp
            </code>
          </div>

          <div className="card">
            <h3 className="font-semibold text-gray-900 mb-4">Available tools</h3>
            <div className="space-y-4">
              {[
                {
                  name: 'list_waivers',
                  desc: 'List all waivers with their signature counts',
                },
                {
                  name: 'get_signatures',
                  desc: 'Get signatures for a specific waiver by ID',
                  params: 'waiver_id: string, limit?: number',
                },
                {
                  name: 'create_waiver',
                  desc: 'Create a new waiver',
                  params: 'title: string, slug: string, description?: string',
                },
                {
                  name: 'get_stats',
                  desc: 'Get overall stats: total waivers, total signatures',
                },
              ].map((tool) => (
                <div key={tool.name} className="border-l-2 border-indigo-200 pl-4">
                  <code className="text-sm font-mono text-indigo-600 font-semibold">
                    {tool.name}
                  </code>
                  <p className="text-sm text-gray-600 mt-1">{tool.desc}</p>
                  {tool.params && (
                    <p className="text-xs text-gray-400 mt-1">
                      Params: {tool.params}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Webhooks */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Custom Fields</h2>
          <p className="text-gray-600 mb-4">
            Fields are stored as a JSON array in the waiver. Each field has:
          </p>
          <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 text-sm overflow-x-auto">
            {`{
  "id": "unique-id",
  "type": "text" | "checkbox" | "date" | "select",
  "label": "Emergency Contact Name",
  "required": true,
  "options": []  // for select type
}`}
          </pre>
        </section>
      </div>

      <Footer />
    </div>
  )
}
