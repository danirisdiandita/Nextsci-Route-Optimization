import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { browserLocale, isLocale, type Locale } from '@/lib/i18n'

type LocaleState = {
  locale: Locale
  setLocale: (locale: Locale) => void
}

const STORAGE_KEY = 'nextsci.locale'

const store = create<LocaleState>()(
  persist(
    (set) => ({
      locale: typeof navigator === 'undefined' ? 'en' : browserLocale(navigator.languages),
      setLocale: (locale) => set({ locale }),
    }),
    {
      name: STORAGE_KEY,
      partialize: ({ locale }) => ({ locale }),
      merge: (persisted, current) => {
        const locale = (persisted as { locale?: unknown } | null)?.locale
        return isLocale(locale) ? { ...current, locale } : current
      },
    },
  ),
)

// Screen readers and the browser's spellcheck and hyphenation follow the page's lang.
function apply({ locale }: LocaleState) {
  document.documentElement.lang = locale
}

if (typeof document !== 'undefined') {
  apply(store.getState())
  store.subscribe(apply)
  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY) void store.persist.rehydrate()
  })
}

export function useLocale() {
  return store()
}
