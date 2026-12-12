export const locales = ['en', 'id'] as const
export type Locale = (typeof locales)[number]

/**
 * Every string a screen shows, once per locale. Write the English entry first and type the rest with it,
 * so a key missing from Indonesian fails the typecheck: `const en = {...}; export const messages: Messages<typeof en> = { en, id: {...} }`.
 * Copy that takes values is a function, such as `stops: (n: number) => \`${n} stops\``.
 */
export type Messages<T> = Record<Locale, T>

export const localeNames: Record<Locale, string> = { en: 'English', id: 'Bahasa Indonesia' }

/** Each locale's flag, in public/flags/. The website ships the same files. */
export const flagSrc = (locale: Locale) => `/flags/${locale}.svg`

/** The BCP 47 tag that Intl and toLocale* calls format dates and numbers with. */
export const intlLocale: Record<Locale, string> = { en: 'en-GB', id: 'id-ID' }

export const isLocale = (value: unknown): value is Locale => locales.includes(value as Locale)

/** The browser's language when it is one we speak, otherwise English. */
export function browserLocale(languages: readonly string[]): Locale {
  for (const tag of languages) {
    const base = tag.toLowerCase().split('-')[0]
    if (isLocale(base)) return base
  }
  return 'en'
}
