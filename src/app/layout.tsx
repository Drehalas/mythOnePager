import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' })

export const metadata: Metadata = {
  title: 'MYTH.OS - Human-Like AI Twitter Automation | Interact Naturally',
  description: 'Focus on creating, we handle the conversations. AI-powered replies that sound human, work 24/7 and never miss an important interaction. Undetectable automation with multi-language support.',
  keywords: 'Twitter automation,AI replies,Social media automation,Human-like AI,Tweet engagement,Community management,X automation,AI detection avoidance,Multi-language AI,Rate limit protection',
  authors: [{ name: 'MYTH.OS Team' }],
  metadataBase: new URL('http://localhost:3000'),
  openGraph: {
    title: 'MYTH.OS - Human-Like AI Twitter Automation That Feels Natural',
    description: 'Build authentic community connections with invisible AI automation. AI replies that sound human, work 24/7, and support 10+ languages with <5% detection rate.',
    siteName: 'MYTH.OS',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/logo.svg',
        width: 1200,
        height: 630,
        alt: 'MYTH.OS - Human-Like AI Twitter Automation',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@MythOS',
    title: 'MYTH.OS - Human-Like AI Twitter Automation',
    description: 'Focus on creating, we handle the conversations. AI replies that sound human and work 24/7. Undetectable automation with multi-language support.',
    images: ['/logo.svg'],
  },
  icons: {
    icon: '/logo.svg',
    apple: '/logo.svg',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  )
}
