import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { isLocale, type Locale } from '../i18n'

type LocalePreferenceState = {
  /** The language the visitor last picked from the language menu, or null before they pick one. */
  locale: Locale | null
  setLocale: (locale: Locale) => void
}

// persist's default storage reads window.localStorage, so at build time, in Node, it saves and loads nothing.
const store = create<LocalePreferenceState>()(
  persist(
    (set) => ({
      locale: null,
      setLocale: (locale) => set({ locale }),
    }),
    {
      name: 'nextsci.locale',
      partialize: ({ locale }) => ({ locale }),
      merge: (persisted, current) => {
        const locale = (persisted as { locale?: unknown } | null)?.locale
        return isLocale(locale) ? { ...current, locale } : current
      },
    },
  ),
)

export function useLocalePreference() {
  return store()
}

// main.tsx reads the saved choice before React renders, where no hook can run.
useLocalePreference.getState = store.getState
