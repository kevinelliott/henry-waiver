export interface Profile {
  id: string
  user_id: string
  business_name: string | null
  logo_url: string | null
  created_at: string
}

export interface WaiverField {
  id: string
  type: 'text' | 'email' | 'phone' | 'checkbox' | 'date' | 'select'
  label: string
  required: boolean
  options?: string[]
  placeholder?: string
}

export interface Waiver {
  id: string
  user_id: string
  title: string
  description: string | null
  fields: WaiverField[]
  slug: string
  is_active: boolean
  created_at: string
}

export interface Signature {
  id: string
  waiver_id: string
  signer_name: string
  signer_email: string | null
  signer_phone: string | null
  ip_address: string | null
  user_agent: string | null
  signed_at: string
  signature_data: string | null
  fields_data: Record<string, string | boolean>
}

export interface Subscription {
  id: string
  user_id: string
  stripe_customer_id: string | null
  stripe_subscription_id: string | null
  plan: 'free' | 'starter' | 'growth'
  status: string
  current_period_end: string | null
  created_at: string
  updated_at: string
}

export interface WaiverWithCount extends Waiver {
  signature_count: number
}
