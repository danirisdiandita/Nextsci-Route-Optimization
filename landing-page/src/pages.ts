import { type Locale, localeHref, locales } from './i18n'
import { content } from './landing/content'

export type PageId = 'home' | 'terms' | 'privacy'

export type Page = { id: PageId; locale: Locale; path: string; title: string; description: string }

const englishPaths: Record<PageId, string> = { home: '/', terms: '/terms/', privacy: '/privacy/' }

const ids = Object.keys(englishPaths) as PageId[]

/** The canonical path of a page in a locale. */
export const pathIn = (id: PageId, locale: Locale) => localeHref(locale, englishPaths[id])

const page = (id: PageId, locale: Locale, path: string): Page => ({ id, locale, path, ...content[locale].meta[id] })

export const pages: Page[] = [
  ...locales.flatMap((locale) => ids.map((id) => page(id, locale, pathIn(id, locale)))),
  // English also answers under /en/ for visitors who type it. Those copies point their canonical URL at the unprefixed path.
  ...ids.map((id) => page(id, 'en', `/en${englishPaths[id]}`)),
]

/** The page and locale a URL shows. `chosen` is false only for an unprefixed English path, which is English by default, not by choice. */
export function pageFromPath(pathname: string): { page: PageId; locale: Locale; chosen: boolean } {
  const path = (pathname.endsWith('/') ? pathname : `${pathname}/`).toLowerCase()
  const found = pages.find((p) => p.path === path)
  return found ? { page: found.id, locale: found.locale, chosen: found.path !== pathIn(found.id, 'en') } : { page: 'home', locale: 'en', chosen: true }
}
