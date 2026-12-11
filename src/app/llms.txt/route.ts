import { LOCALES, type Locale } from '@/config/locale.constants'
import { TELEGRAM_LINK } from '@/config/navigation'
import { PROJECTS } from '@/config/projects'
import { SERVICES } from '@/config/services'
import { SITE_CONFIG } from '@/config/site'
import { getDictionary } from '@/lib/dictionary.service'
import { localizePath } from '@/lib/locale.utils'

export const dynamic = 'force-static'

const getSection = (locale: Locale) => {
  const { meta, projects, services } = getDictionary(locale)
  const url = new URL(localizePath(locale, '/'), SITE_CONFIG.url).href
  const works = PROJECTS.map(({ slug }) => projects.items[slug].title)
  const offers = SERVICES.map(({ id }) => services.titles[id])

  return [
    `## ${locale.toUpperCase()}`,
    '',
    `- [${meta.title}](${url})`,
    `- [${projects.heading}](${url}#works) — ${works.join(', ')}`,
    `- [${services.catalog}](${url}#services) — ${offers.join(', ')}`,
    `- [FAQ](${url}#faq)`
  ].join('\n')
}

export function GET() {
  const content = [
    `# ${SITE_CONFIG.name}`,
    `> ${getDictionary('en').meta.description}`,
    ...LOCALES.map(getSection),
    '## Contacts',
    `- [${TELEGRAM_LINK.label}](${TELEGRAM_LINK.href})\n- [${SITE_CONFIG.email}](mailto:${SITE_CONFIG.email})`
  ].join('\n\n')

  return new Response(`${content}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
