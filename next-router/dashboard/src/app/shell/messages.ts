import type { Messages } from '@/lib/i18n'

const en = {
  sections: { '/today': 'Today', '/routes': 'Routes', '/stops': 'Stops', '/drivers': 'Drivers', '/depots': 'Depots' },
  screens: {
    depot: 'Depot',
    driver: 'Driver',
    stop: 'Stop',
    import: 'Import',
    getStarted: 'Get started',
    newPlan: 'New plan',
    timeline: 'Timeline',
    live: 'Live',
    newStop: 'New stop',
    reviewImport: 'Review import',
    newDriver: 'New driver',
    vehicles: 'Vehicles',
    newDepot: 'New depot',
  },
  pageNotFound: 'Page not found',
  notFoundBody: 'Nothing in the dashboard lives at this address. Check the link, or go back to your routes.',
  goToRoutes: 'Go to Routes',
  toggleSidebar: 'Toggle sidebar',
  setupStep: (step: number) => `Setup step ${step} of 4`,
  agent: 'Agent',
  dispatchAgent: 'Dispatch agent',
  signedInAs: 'Signed in as',
  language: 'Language',
  demoData: 'Demo data',
  resetDemo: 'Reset demo data',
  startEmpty: 'Start empty',
  signOut: 'Sign out',
  demoChoices: {
    sample: {
      title: 'Reset demo data?',
      description:
        'This replaces everything in this browser with the sample kitchen in Yogyakarta: one depot, ten drivers, 180 stops, and a draft plan for today.',
      confirmLabel: 'Reset demo data',
      done: 'Sample data loaded',
    },
    empty: {
      title: 'Start with an empty workspace?',
      description: 'This deletes every depot, driver, stop, and plan in this browser, so setup starts from the first step.',
      confirmLabel: 'Delete everything',
      done: 'Workspace emptied',
    },
  },
}

export type ScreenTitle = keyof typeof en.screens

export const shellMessages: Messages<typeof en> = {
  en,
  id: {
    sections: { '/today': 'Hari ini', '/routes': 'Rute', '/stops': 'Pemberhentian', '/drivers': 'Pengemudi', '/depots': 'Depo' },
    screens: {
      depot: 'Depo',
      driver: 'Pengemudi',
      stop: 'Pemberhentian',
      import: 'Impor',
      getStarted: 'Mulai',
      newPlan: 'Rencana baru',
      timeline: 'Linimasa',
      live: 'Langsung',
      newStop: 'Pemberhentian baru',
      reviewImport: 'Tinjau impor',
      newDriver: 'Pengemudi baru',
      vehicles: 'Kendaraan',
      newDepot: 'Depo baru',
    },
    pageNotFound: 'Halaman tidak ditemukan',
    notFoundBody: 'Tidak ada apa pun di dasbor pada alamat ini. Periksa tautannya, atau kembali ke rute Anda.',
    goToRoutes: 'Buka Rute',
    toggleSidebar: 'Buka atau tutup sidebar',
    setupStep: (step) => `Langkah penyiapan ${step} dari 4`,
    agent: 'Agen',
    dispatchAgent: 'Agen dispatch',
    signedInAs: 'Masuk sebagai',
    language: 'Bahasa',
    demoData: 'Data demo',
    resetDemo: 'Atur ulang data demo',
    startEmpty: 'Mulai dari kosong',
    signOut: 'Keluar',
    demoChoices: {
      sample: {
        title: 'Atur ulang data demo?',
        description:
          'Semua data di browser ini akan diganti dengan contoh dapur di Yogyakarta: satu depo, sepuluh pengemudi, 180 pemberhentian, dan draf rencana untuk hari ini.',
        confirmLabel: 'Atur ulang data demo',
        done: 'Data contoh dimuat',
      },
      empty: {
        title: 'Mulai dengan ruang kerja kosong?',
        description: 'Semua depo, pengemudi, pemberhentian, dan rencana di browser ini akan dihapus, sehingga penyiapan dimulai dari langkah pertama.',
        confirmLabel: 'Hapus semuanya',
        done: 'Ruang kerja dikosongkan',
      },
    },
  },
}
