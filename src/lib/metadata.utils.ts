import type { Metadata } from 'next'

import type { Dictionary } from '@/config/dictionaries/dictionary.types'
import { DEFAULT_LOCALE, LOCALES, type Locale, OPEN_GRAPH_LOCALES } from '@/config/locale.constants'
import { SITE_CONFIG } from '@/config/site'

import { localizePath } from './locale.utils'

const OPEN_GRAPH_IMAGE_URLS = {
  ru: '/og.png',
  en: '/og-en.png'
} satisfies Record<Locale, string>

const getAlternates = (locale: Locale, path: string) => ({
  canonical: localizePath(locale, path),
  languages: {
    ...Object.fromEntries(LOCALES.map(other => [other, localizePath(other, path)])),
    'x-default': localizePath(DEFAULT_LOCALE, path)
  }
})

export const getPageMetadata = (
  locale: Locale,
  meta: Dictionary['meta'],
  document?: Pick<Dictionary['meta'], 'title' | 'description'> & { path: string }
) => {
  const alternates = getAlternates(locale, document?.path ?? '/')
  const title = document ? `${document.title} - ${SITE_CONFIG.name}` : meta.title
  const description = document?.description ?? meta.description
  const images = [{ url: OPEN_GRAPH_IMAGE_URLS[locale], width: 1200, height: 630, alt: meta.ogAlt }]

  return {
    title,
    description,
    alternates,
    openGraph: {
      type: 'website',
      url: alternates.canonical,
      locale: OPEN_GRAPH_LOCALES[locale],
      alternateLocale: LOCALES.filter(other => other !== locale).map(
        other => OPEN_GRAPH_LOCALES[other]
      ),
      siteName: SITE_CONFIG.name,
      title,
      description,
      images
    },
    twitter: { card: 'summary_large_image', title, description, images }
  } satisfies Metadata
}
