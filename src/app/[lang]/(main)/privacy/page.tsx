import type { Metadata } from 'next'

import { LegalDocument } from '@/components/elements/legal/LegalDocument'
import { LEGAL_LINKS } from '@/config/legal'
import { getDictionary, getLegalDictionary, getRequestLocale } from '@/lib/dictionary.service'
import { getPageMetadata } from '@/lib/metadata.utils'

const DESCRIPTIONS = {
  ru: 'Политика обработки персональных данных студии dialog: какие данные собираются, зачем и как с ними обращаются.',
  en: 'Personal data processing policy of dialog studio: what data is collected, why, and how it is handled.'
} as const

export const generateMetadata = async (): Promise<Metadata> => {
  const locale = await getRequestLocale()
  return getPageMetadata(locale, getDictionary(locale).meta, {
    path: LEGAL_LINKS.privacy,
    title: getLegalDictionary(locale).privacy.title,
    description: DESCRIPTIONS[locale]
  })
}

export default async function PrivacyPage() {
  const legal = getLegalDictionary(await getRequestLocale())
  return <LegalDocument legal={legal} document={legal.privacy} />
}
