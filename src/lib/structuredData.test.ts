import assert from 'node:assert/strict'
import { it } from 'node:test'

import { EN_DICTIONARY } from '@/config/dictionaries/en.constants'
import { RU_DICTIONARY } from '@/config/dictionaries/ru.constants'
import { SITE_CONFIG } from '@/config/site'

import { getHomeJsonLd } from './structuredData'

const RU_GRAPH = getHomeJsonLd('ru', RU_DICTIONARY)['@graph']
const EN_GRAPH = getHomeJsonLd('en', EN_DICTIONARY)['@graph']

it('Should identify a single bilingual website on both home pages', () => {
  const website = RU_GRAPH.find(node => node['@type'] === 'WebSite')
  assert.ok(website)
  assert.equal(website.url, SITE_CONFIG.url)
  assert.deepEqual(website.inLanguage, ['ru', 'en'])
  assert.deepEqual(
    EN_GRAPH.find(node => node['@type'] === 'WebSite'),
    website
  )
})

it('Should describe the studio as an organization without an assumed price range', () => {
  const studio = RU_GRAPH.find(node => node['@type'] === 'Organization')
  assert.ok(studio)
  assert.equal('priceRange' in studio, false)
  assert.ok(studio.hasOfferCatalog?.itemListElement.length)
})
