import type { Metadata, Viewport } from 'next'
import { IBM_Plex_Mono } from 'next/font/google'
import localFont from 'next/font/local'
import { notFound } from 'next/navigation'

import { CookieConsent } from '@/components/layout/CookieConsent'
import { DictionaryProvider } from '@/components/layout/DictionaryProvider'
import { GrainOverlay } from '@/components/layout/GrainOverlay'
import { LOCALES } from '@/config/locale.constants'
import { SITE_CONFIG } from '@/config/site'
import { getDictionary } from '@/lib/dictionary.service'
import { hasLocale } from '@/lib/locale.utils'

import '../globals.css'

const joliSans = localFont({
  variable: '--font-joli-sans',
  src: [
    { path: '../fonts/JoliSans-Light.woff2', weight: '300' },
    { path: '../fonts/JoliSans-Regular.woff2', weight: '400' },
    { path: '../fonts/JoliSans-Medium.woff2', weight: '500' },
    { path: '../fonts/JoliSans-Bold.woff2', weight: '700' }
  ]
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
    <html lang={lang} className={`${joliSans.variable} ${ibmPlexMono.variable} h-full antialiased`}>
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
