export const APP_CONFIG = {
  name: 'MYTH.OS',
  description: 'Human-Like AI Twitter Automation | Interact Naturally',
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  social: {
    twitter: '@MythOS',
  },
}

export const NAVIGATION_ITEMS = [
  { title: 'Features', href: '#features' },
  { title: 'How it Works', href: '#how-it-works' },
  { title: 'Pricing', href: '#pricing' },
  { title: 'FAQ', href: '#faq' },
]

export const PRICING_PLANS = {
  BASIC: 'basic',
  PRO: 'pro', 
  PREMIUM: 'premium',
} as const
