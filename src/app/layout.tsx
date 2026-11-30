import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import './afterglow.css'
import Motion from '@/components/Motion'
import SiteChrome from '@/components/SiteChrome'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-jetbrains',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://scottymcmurray.com'),
  title: 'Scott McMurray - Simple Apps, Smarter Data',
  description: 'Designed by Scott McMurray in Ohio. Consumer apps, custom apps for businesses, and BI and AI systems that help companies get answers from their own data.',
  keywords: ['Scott McMurray', 'Scotty McMurray', 'app developer', 'custom app development', 'Ohio developer', 'business intelligence', 'TENFOLD', 'RADICAL RUSH'],
  authors: [{ name: 'Scott McMurray' }],
  openGraph: {
    title: 'Scott McMurray - Simple Apps, Smarter Data',
    description: 'Consumer apps, custom apps for businesses, and BI and AI systems built by Scott McMurray in Ohio.',
    url: 'https://scottymcmurray.com',
    siteName: 'Scott McMurray',
    locale: 'en_US',
    type: 'website',
    images: [{
      url: 'https://scottymcmurray.com/og-image.jpg',
      width: 1200,
      height: 630,
      alt: 'TENFOLD, Clubhouse Golf and Radical Rush on three iPhones, under the headline Simple apps for a simpler life',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Scott McMurray - Simple Apps, Smarter Data',
    description: 'Consumer apps, custom apps for businesses, and BI and AI systems built by Scott McMurray in Ohio.',
  },
}

const personStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Scott McMurray',
  url: 'https://scottymcmurray.com',
  sameAs: ['https://www.linkedin.com/in/scottymcmurray/', 'https://github.com/spmcmurray'],
  jobTitle: 'App Developer, Business Intelligence & AI',
  knowsAbout: [
    'Business Intelligence',
    'AI Adoption',
    'Power BI',
    'Microsoft Fabric',
    'Agentic AI',
    'iOS App Development',
    'Custom App Development',
  ],
  description:
    'Ohio-based app developer and data and AI builder. Builds consumer iOS and web apps, custom apps for businesses, and BI and AI systems that help companies get answers from their own data.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personStructuredData) }}
        />
        <Motion />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  )
}
