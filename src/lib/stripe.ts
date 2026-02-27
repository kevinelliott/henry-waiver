import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder', {
  apiVersion: '2025-02-24.acacia',
})

export const PLANS = {
  free: {
    name: 'Free',
    price: 0,
    waivers: 1,
    signatures: 50,
    features: ['1 waiver', '50 signatures/mo', 'Basic analytics'],
  },
  starter: {
    name: 'Starter',
    price: 9,
    priceId: process.env.STRIPE_STARTER_PRICE_ID,
    waivers: 10,
    signatures: Infinity,
    features: ['10 waivers', 'Unlimited signatures', 'CSV export', 'Custom logo', 'Email notifications'],
  },
  growth: {
    name: 'Growth',
    price: 29,
    priceId: process.env.STRIPE_GROWTH_PRICE_ID,
    waivers: Infinity,
    signatures: Infinity,
    features: ['Unlimited waivers', 'PDF records', 'API + MCP access', 'Custom domain', 'Priority support'],
  },
} as const
