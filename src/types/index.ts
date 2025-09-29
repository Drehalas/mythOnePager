export interface Feature {
  icon: React.ComponentType<any>
  badge: string
  title: string
  description: string
  tags?: string[]
  metric?: string
  gradient: string
}

export interface PricingPlan {
  name: string
  price: string
  description: string
  headline: string
  valueProposition: string
  socialProof?: string
  trustBadges: string[]
  features: string[]
  buttonText: string
  buttonVariant: 'primary' | 'outline'
  popular?: boolean
}

export interface NavigationItem {
  title: string
  href: string
  external?: boolean
}

export interface SocialLink {
  name: string
  href: string
  icon: React.ComponentType<any>
}
