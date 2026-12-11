// Tests for which language a first visit gets. Run with `npm test`.
import assert from 'node:assert/strict'
import { test } from 'node:test'

const { browserLocale } = await import('../src/lib/i18n.ts')

test('an Indonesian browser gets Indonesian, in any region', () => {
  assert.equal(browserLocale(['id-ID', 'en-US']), 'id')
  assert.equal(browserLocale(['ID']), 'id')
})

test('the first language we speak wins', () => {
  assert.equal(browserLocale(['fr-FR', 'en-GB', 'id']), 'en')
  assert.equal(browserLocale(['de', 'id-ID']), 'id')
})

test('a browser with no language we speak gets English', () => {
  assert.equal(browserLocale(['ja-JP']), 'en')
  assert.equal(browserLocale([]), 'en')
})
