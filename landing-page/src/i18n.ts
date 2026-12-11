export type Locale = 'en' | 'id'

export const locales: Locale[] = ['en', 'id']

/** English is the default and lives at the site root. Every other locale lives in its own folder. */
export const localePrefix: Record<Locale, string> = { en: '', id: '/id' }

/** Puts a site path such as `/#work` or `/terms/` under the locale's folder. Fragments, mailto, and full URLs pass through. */
export function localeHref(locale: Locale, href: string) {
  return href.startsWith('/') ? localePrefix[locale] + href : href
}
