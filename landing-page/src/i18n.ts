export type Locale = 'en' | 'id'

export const locales: Locale[] = ['en', 'id']

export const isLocale = (value: unknown): value is Locale => locales.includes(value as Locale)

/** Each locale's name in its own language, as the language menu lists it. */
export const localeNames: Record<Locale, string> = { en: 'English', id: 'Bahasa Indonesia' }

/** Each locale's flag, in public/flags/. The dashboard ships the same files. */
export const flagSrc = (locale: Locale) => `/flags/${locale}.svg`

/** English is the default and lives at the site root. Every other locale lives in its own folder. */
export const localePrefix: Record<Locale, string> = { en: '', id: '/id' }

/** Puts a site path such as `/#work` or `/terms/` under the locale's folder. Fragments, mailto, and full URLs pass through. */
export function localeHref(locale: Locale, href: string) {
  return href.startsWith('/') ? localePrefix[locale] + href : href
}
