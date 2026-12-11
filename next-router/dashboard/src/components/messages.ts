import type { Messages } from '@/lib/i18n'

const en = {
  addressSearch: { matches: 'Matching addresses' },
  confirmDialog: { cancel: 'Cancel' },
  routeMap: { depot: 'Depot' },
  themeToggle: { label: 'Theme', system: 'System theme', light: 'Light theme', dark: 'Dark theme' },
}

export const componentMessages: Messages<typeof en> = {
  en,
  id: {
    addressSearch: { matches: 'Alamat yang cocok' },
    confirmDialog: { cancel: 'Batal' },
    routeMap: { depot: 'Depo' },
    themeToggle: { label: 'Tema', system: 'Tema sistem', light: 'Tema terang', dark: 'Tema gelap' },
  },
}
