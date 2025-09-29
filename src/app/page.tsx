'use client'

import { useState } from 'react'
import Image from 'next/image'
import { 
  Menu, 
  X, 
  ArrowRight, 
  Rocket, 
  Users, 
  Globe, 
  BarChart3, 
  Eye, 
  Shield, 
  Settings, 
  Crown,
  Bot,
  Zap,
  Target,
  CheckCircle
} from 'lucide-react'

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-neutral-900 dark:to-neutral-950">
      {/* Navigation */}
      <Navigation mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
      
      {/* Main Content */}
      <main className="overflow-hidden">
        {/* Hero Section */}
        <HeroSection />
        
        {/* Features Section */}
        <FeaturesSection />
        
        {/* Pricing Section */}
        <PricingSection />
      </main>
      
      {/* Footer */}
      <footer className="text-sm text-neutral-500 py-6 text-center">
        © 2025 MYTH.OS
      </footer>
    </div>
  )
}

function Navigation({ mobileMenuOpen, setMobileMenuOpen }: { 
  mobileMenuOpen: boolean
  setMobileMenuOpen: (open: boolean) => void 
}) {
  return (
    <header>
      <nav className="fixed z-20 w-full border-b transition-colors duration-150">
        <div className="mx-auto max-w-5xl px-6 transition-all duration-300">
          <div className="relative flex flex-wrap items-center justify-between gap-6 py-3 lg:gap-0 lg:py-4">
            <div className="flex w-full items-center justify-between gap-12 lg:w-auto">
              <a href="/" className="flex items-center space-x-2">
                <div className="h-8 w-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">M</span>
                </div>
              </a>
              
              <button 
                className="relative z-20 -m-2.5 -mr-4 block cursor-pointer p-2.5 lg:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? (
                  <X className="size-6" />
                ) : (
                  <Menu className="size-6" />
                )}
              </button>
              
              <div className="hidden lg:block">
                <ul className="flex gap-8 text-sm">
                  <li><button className="text-muted-foreground hover:text-accent-foreground block duration-150">Features</button></li>
                  <li><button className="text-muted-foreground hover:text-accent-foreground block duration-150">How it Works</button></li>
                  <li><button className="text-muted-foreground hover:text-accent-foreground block duration-150">Pricing</button></li>
                  <li><button className="text-muted-foreground hover:text-accent-foreground block duration-150">FAQ</button></li>
                </ul>
              </div>
            </div>
            
            <div className={`${mobileMenuOpen ? 'block' : 'hidden'} lg:flex mb-6 w-full flex-wrap items-center justify-end space-y-8 rounded-3xl border p-6 shadow-2xl shadow-zinc-300/20 md:flex-nowrap lg:m-0 lg:w-fit lg:gap-6 lg:space-y-0 lg:border-transparent lg:bg-transparent lg:p-0 lg:shadow-none bg-background`}>
              <div className="lg:hidden">
                <ul className="space-y-6 text-base">
                  <li><button className="text-muted-foreground hover:text-accent-foreground block duration-150">Features</button></li>
                  <li><button className="text-muted-foreground hover:text-accent-foreground block duration-150">How it Works</button></li>
                  <li><button className="text-muted-foreground hover:text-accent-foreground block duration-150">Pricing</button></li>
                  <li><button className="text-muted-foreground hover:text-accent-foreground block duration-150">FAQ</button></li>
                </ul>
              </div>
              
              <div className="flex w-full flex-col space-y-3 sm:flex-row sm:gap-3 sm:space-y-0 md:w-fit">
                <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all h-8 rounded-md px-3 hover:bg-accent hover:text-accent-foreground">
                  <Globe className="h-4 w-4" />
                  <span className="hidden sm:inline">🇺🇸 English</span>
                  <span className="sm:hidden">🇺🇸</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}

function HeroSection() {
  return (
    <section className="relative">
      <div className="relative py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="text-center sm:mx-auto sm:w-10/12 lg:mr-auto lg:mt-0 lg:w-4/5">
            <div className="animate-fade-in">
              <a className="rounded-lg mx-auto flex w-fit items-center gap-2 border p-1 pr-3" href="/">
                <span className="bg-muted rounded-md px-2 py-1 text-xs">New</span>
                <span className="text-sm">Introduction Reply</span>
                <span className="block h-4 w-px bg-border"></span>
                <ArrowRight className="size-4" />
              </a>
            </div>
            
            <h1 className="mt-8 text-4xl font-semibold md:text-5xl xl:text-5xl xl:leading-tight animate-fade-in">
              Interact with your community fast, secure, and naturally
            </h1>
            
            <p className="mx-auto mt-8 hidden max-w-2xl text-wrap text-lg sm:block animate-fade-in">
              Focus on creating, we handle the conversations. AI-powered replies that sound human, work 24/7 and never miss an important interaction.
            </p>
            
            <p className="mx-auto mt-6 max-w-2xl text-wrap sm:hidden animate-fade-in">
              Focus on creating, we handle the conversations. AI replies that sound human and work 24/7.
            </p>
            
            <div className="mt-8 animate-fade-in">
              <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 h-10 rounded-md px-6">
                <Rocket className="relative size-4" />
                <span className="text-nowrap">Sign in with X</span>
              </button>
            </div>
          </div>
          
          <div className="relative mx-auto mt-8 max-w-lg sm:mt-12 animate-fade-in">
            <div className="absolute inset-0 -top-8 left-1/2 -z-20 h-56 w-full -translate-x-1/2 bg-gradient-to-b from-transparent via-gray-200/75 to-transparent dark:opacity-10"></div>
            <div className="absolute inset-x-0 top-12 -z-[1] mx-auto h-1/3 w-2/3 rounded-full bg-blue-300 blur-3xl dark:bg-white/20"></div>
          </div>
        </div>
      </div>
    </section>
  )
}

function FeaturesSection() {
  const features = [
    {
      icon: Users,
      badge: "24/7",
      title: "Turn Comments Into Conversations",
      description: "Never miss a single reply. Instantly detect comments and respond in your authentic voice with AI that understands the context — keeping every interaction personal and meaningful.",
      tags: ["Real-time detection", "Voice matching", "Smart filtering"],
      gradient: "from-blue-500 via-cyan-500 to-teal-500"
    },
    {
      icon: Globe,
      badge: "∞",
      title: "Find & Join the Right Conversations", 
      description: "Track custom keywords and brand mentions in real time. Jump into relevant discussions with context-aware, high-quality replies that drive genuine engagement.",
      tags: ["Keyword monitoring", "Quality filtering", "Auto-responses"],
      gradient: "from-purple-500 via-pink-500 to-red-500"
    },
    {
      icon: BarChart3,
      badge: "99+",
      title: "Organize, Schedule & Engage at Scale",
      description: "Build custom tweet lists, add URLs manually, and schedule bulk replies with precision. Smart, progressive delays ensure your message lands at the perfect time.",
      tags: ["URL management", "Bulk scheduling", "Smart delays"],
      gradient: "from-orange-500 via-red-500 to-pink-500"
    },
    {
      icon: Eye,
      badge: "Undetectable",
      title: "Stay Undetectable, Stay Authentic",
      description: "Advanced techniques ensure every reply sounds 100% human, with detection rates under 5%. Your audience connects with you — not an obvious bot.",
      metric: "<5%",
      gradient: "from-green-500 via-emerald-500 to-teal-500"
    },
    {
      icon: Shield,
      badge: "Protected", 
      title: "Engage Without Limits",
      description: "Avoid API restrictions with intelligent credential rotation and progressive delay management. Stay active, visible, and impactful without interruptions.",
      metric: "99.9%",
      gradient: "from-teal-500 via-blue-500 to-indigo-500"
    },
    {
      icon: Settings,
      badge: "Global",
      title: "Speak Their Language — Literally",
      description: "Communicate in 10+ languages with cultural nuance and local slang integration. Build trust and authentic engagement anywhere in the world.",
      metric: "10+",
      gradient: "from-indigo-500 via-purple-500 to-pink-500"
    }
  ]

  return (
    <section id="features" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-50/50 via-white to-gray-50/50 dark:from-gray-900/50 dark:via-gray-950 dark:to-gray-900/50"></div>
      
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 h-64 w-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 h-64 w-64 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>
      
      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-2xl text-center animate-fade-in">
          <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Features</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            <span className="bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent dark:from-gray-100 dark:to-gray-400">Human-Like AI Automation</span>
            <br />
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent">That Feels Completely Natural</span>
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
            Build authentic community connections with invisible AI automation. Focus on creating while we handle the conversations naturally.
          </p>
        </div>
        
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <div className="grid max-w-xl grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-3">
            {features.slice(0, 3).map((feature, index) => (
              <FeatureCard key={index} feature={feature} />
            ))}
          </div>
          
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <div className="grid max-w-xl grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-3">
              {features.slice(3).map((feature, index) => (
                <FeatureCard key={index + 3} feature={feature} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function FeatureCard({ feature }: { feature: any }) {
  const IconComponent = feature.icon
  
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-gray-200/50 bg-white/80 backdrop-blur-sm transition-all duration-500 hover:border-transparent hover:shadow-2xl hover:shadow-blue-500/10 dark:border-gray-800/50 dark:bg-gray-900/80 animate-fade-in">
      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${feature.gradient} opacity-0 blur-sm transition-opacity duration-500 group-hover:opacity-20`}></div>
      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${feature.gradient} opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-10`}></div>
      
      <div className="relative z-10 p-8">
        <div className="flex items-start justify-between">
          <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r ${feature.gradient} shadow-lg`}>
            <IconComponent className="h-6 w-6 text-white" />
          </div>
          
          {feature.metric ? (
            <div className={`flex h-8 w-12 items-center justify-center rounded-full bg-gradient-to-r ${feature.gradient} text-xs font-bold text-white shadow-lg`}>
              {feature.metric}
            </div>
          ) : (
            <div className={`flex h-8 w-12 items-center justify-center rounded-full bg-gradient-to-r ${feature.gradient} text-xs font-bold text-white shadow-lg`}>
              {feature.badge}
            </div>
          )}
        </div>
        
        <h3 className="mt-6 text-xl font-semibold text-gray-900 dark:text-gray-100">
          {feature.title}
        </h3>
        
        <p className="mt-3 text-gray-600 dark:text-gray-300 leading-relaxed">
          {feature.description}
        </p>
        
        {feature.tags && (
          <div className="mt-6 flex flex-wrap gap-2">
            {feature.tags.map((tag: string, index: number) => (
              <span key={index} className="inline-flex items-center rounded-full bg-gray-100/80 px-3 py-1 text-xs font-medium text-gray-700 backdrop-blur-sm transition-all duration-200 hover:bg-gray-200/80 hover:scale-105 dark:bg-gray-800/80 dark:text-gray-300 dark:hover:bg-gray-700/80">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function PricingSection() {
  const plans = [
    {
      name: "Basic",
      price: "$89",
      description: "Perfect for getting started",
      headline: "Start Your Growth Journey",
      valueProposition: "Test AI automation risk-free",
      trustBadges: ["AI Detection <5%", "Account Safety Guaranteed"],
      features: [
        "20 Daily AI Replies",
        "Multi-Language AI (10 languages)",
        "Personal Tweet Auto-Reply", 
        "Custom List Targeting",
        "Smart Spam Protection",
        "Rate Limit Shield",
        "Email Support"
      ],
      buttonText: "Get Started",
      buttonVariant: "outline"
    },
    {
      name: "Pro",
      price: "$149", 
      description: "Most chosen by creators",
      headline: "Scale Your Influence",
      valueProposition: "Double your engagement automatically",
      socialProof: "✓ Most chosen by creators",
      trustBadges: ["Advanced Context Analysis", "Priority Processing"],
      features: [
        "50 Daily AI Replies",
        "Advanced AI Context Analysis",
        "Personal Tweet Auto-Reply",
        "Custom List Targeting", 
        "Target List (15 users)",
        "Priority Queue Processing",
        "Engagement Analytics Dashboard",
        "Human-like Response (AI Detection <5%)",
        "Chat Support"
      ],
      buttonText: "Start Growing",
      buttonVariant: "primary",
      popular: true
    },
    {
      name: "Premium",
      price: "$299",
      description: "Enterprise-level automation", 
      headline: "Advanced Automation",
      valueProposition: "Enterprise-level Twitter growth",
      trustBadges: ["99.9% Account Protection", "Enterprise-Grade Security"],
      features: [
        "200 Daily AI Replies",
        "Personal Tweet Auto-Reply",
        "Custom List Targeting",
        "Advanced Audience Filtering",
        "Target List (30 users)",
        "Credential Rotation System (99.9% safety)",
        "Weekly Strategy Reports",
        "Priority Support"
      ],
      buttonText: "Get Started",
      buttonVariant: "outline"
    }
  ]

  return (
    <section id="pricing" className="py-16 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl space-y-6 text-center">
          <h1 className="text-center text-4xl font-semibold lg:text-5xl">
            Smart Engagement, Scaled with Myth.OS
          </h1>
          <p>
            Reply helps you stay ahead in real-time conversations. From AI-generated replies to spam-free interactions and organic growth, our plans are designed to boost your visibility, automate your outreach, and scale with your profile — effortlessly.
          </p>
          
          <div className="mx-auto max-w-lg p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <div className="w-5 h-5 text-blue-600 dark:text-blue-400">⏰</div>
              <span className="text-lg font-semibold text-blue-800 dark:text-blue-200">🎉 Start Free Today!</span>
            </div>
            <p className="text-sm text-blue-700 dark:text-blue-300">Get 10 free AI replies on signup.</p>
          </div>
        </div>
        
        <div className="mt-8 grid gap-6 md:mt-20 md:grid-cols-2 lg:grid-cols-3 justify-items-center">
          {plans.map((plan, index) => (
            <PricingCard key={index} plan={plan} />
          ))}
        </div>
      </div>
    </section>
  )
}

function PricingCard({ plan }: { plan: any }) {
  return (
    <div className={`bg-card text-card-foreground gap-6 rounded-xl py-6 shadow-sm flex flex-col relative ${plan.popular ? 'border-2 border-purple-500 shadow-lg scale-105 shadow-purple-200/50' : 'border'}`}>
      {plan.popular && (
        <span className="bg-gradient-to-r from-purple-400 to-amber-300 absolute inset-x-0 -top-3 mx-auto flex h-6 w-fit items-center rounded-full px-3 py-1 text-xs font-medium text-white">
          ⭐ MOST POPULAR
        </span>
      )}
      
      <div className="px-6">
        <div className="text-center space-y-2">
          <div className="text-xl font-bold">{plan.name}</div>
          <h3 className="text-lg font-semibold text-primary">{plan.headline}</h3>
          <p className="text-sm text-muted-foreground italic">{plan.valueProposition}</p>
          {plan.socialProof && (
            <p className="text-xs text-green-600 font-medium">{plan.socialProof}</p>
          )}
          
          <div className="flex flex-wrap justify-center gap-1 mt-3">
            {plan.trustBadges.map((badge: string, index: number) => (
              <span key={index} className={`px-2 py-1 text-xs rounded-full font-medium ${plan.popular ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300' : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'}`}>
                {badge}
              </span>
            ))}
          </div>
        </div>
        
        <div className="my-4 text-center space-y-1">
          <span className="block text-3xl font-bold text-primary">{plan.price}</span>
          <span className="text-sm text-muted-foreground">per month</span>
        </div>
        
        <div className="text-center text-sm font-medium text-muted-foreground">
          {plan.description}
        </div>
      </div>
      
      <div className="px-6 space-y-4">
        <hr className="border-dashed" />
        
        <ul className="list-outside space-y-3 text-sm">
          {plan.features.map((feature: string, index: number) => (
            <li key={index} className="flex items-center gap-3">
              <CheckCircle className={`size-4 flex-shrink-0 ${plan.popular ? 'text-purple-600' : 'text-blue-600'}`} />
              <span className="flex-1">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
      
      <div className="flex items-center px-6 mt-auto pt-6">
        <div className="w-full space-y-2">
          <button className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all h-9 px-4 py-2 w-full ${
            plan.buttonVariant === 'primary' 
              ? 'bg-primary text-primary-foreground shadow-xs hover:bg-primary/90' 
              : 'border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50'
          }`}>
            {plan.buttonText}
          </button>
        </div>
      </div>
    </div>
  )
}
