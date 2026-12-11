import type { Metadata, Viewport } from 'next'
import { Geist, IBM_Plex_Mono } from 'next/font/google'
import { notFound } from 'next/navigation'

import { CookieConsent } from '@/components/layout/CookieConsent'
import { DictionaryProvider } from '@/components/layout/DictionaryProvider'
import { GrainOverlay } from '@/components/layout/GrainOverlay'
import { LOCALES } from '@/config/locale.constants'
import { SITE_CONFIG } from '@/config/site'
import { getDictionary } from '@/lib/dictionary.service'
import { hasLocale } from '@/lib/locale.utils'

import '../globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin', 'cyrillic']
})

const ibmPlexMono = IBM_Plex_Mono({
  variable: '--font-ibm-plex-mono',
  weight: '400',
  subsets: ['latin', 'cyrillic']
})

export const generateStaticParams = () => LOCALES.map(lang => ({ lang }))

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: SITE_CONFIG.name,
  applicationName: SITE_CONFIG.name,
  // No index/follow: it would contradict the noindex Next.js adds to 404 pages
  robots: {
    googleBot: {
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1
    }
  }
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  // The on-screen keyboard shrinks the layout, so fixed panels like the chat stay above it
  interactiveWidget: 'resizes-content',
  themeColor: SITE_CONFIG.themeColor,
  colorScheme: 'light'
}

export default async function RootLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params
  // proxy.ts puts a language in front of every path, so only a typed-in "/de" lands here
  if (!hasLocale(lang)) notFound()

  return (
    <html
      lang={lang}
      className={`${geistSans.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className='min-h-full flex flex-col'>
        <DictionaryProvider locale={lang} dictionary={getDictionary(lang)}>
          {children}
          <GrainOverlay />
          <CookieConsent />
        </DictionaryProvider>
      </body>
    </html>
  )
}
