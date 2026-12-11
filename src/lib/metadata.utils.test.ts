import assert from 'node:assert/strict'
import { it } from 'node:test'

import { EN_DICTIONARY } from '@/config/dictionaries/en.constants'
import { RU_DICTIONARY } from '@/config/dictionaries/ru.constants'

import { getPageMetadata } from './metadata.utils'

it('Should share the localized canonical URL of the home page', () => {
  const page = getPageMetadata('ru', RU_DICTIONARY.meta)
  assert.equal(page.openGraph.url, '/ru')
  assert.equal(page.openGraph.url, page.alternates.canonical)
  assert.equal(page.openGraph.title, RU_DICTIONARY.meta.title)
})

it('Should preview the legal document with its own title, description and URL', () => {
  const document = { path: '/privacy', title: 'Privacy policy', description: 'Our policy' }
  const page = getPageMetadata('en', EN_DICTIONARY.meta, document)
  assert.equal(page.openGraph.url, '/en/privacy')
  assert.equal(page.openGraph.url, page.alternates.canonical)
  for (const preview of [page.openGraph, page.twitter]) {
    assert.equal(preview.title, 'Privacy policy - dialog')
    assert.equal(preview.description, document.description)
    assert.equal(preview.images[0].url, '/og-en.png')
  }
})
