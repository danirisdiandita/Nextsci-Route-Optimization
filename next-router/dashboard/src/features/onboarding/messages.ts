import type { Messages } from '@/lib/i18n'
import type { SetupKey } from '@/lib/setupSteps'

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`

type StepCopy = { title: string; body: string; action: string }

const en = {
  steps: {
    depot: { title: 'Add your depot', body: 'Where routes start and end', action: 'Add depot' },
    drivers: { title: 'Add drivers and vehicles', body: 'Who drives, when they work, and what each vehicle carries', action: 'Add drivers' },
    stops: { title: 'Import stops', body: 'Upload a spreadsheet or add stops one by one', action: 'Import stops' },
    plan: { title: 'Plan routes', body: 'Pick a date and drivers, then plan', action: 'Plan routes' },
  } satisfies Record<SetupKey, StepCopy>,
  summary: {
    fleet: (drivers: number, vehicles: number) => `${plural(drivers, 'driver', 'drivers')}, ${plural(vehicles, 'vehicle', 'vehicles')}`,
    stops: (n: number) => plural(n, 'stop', 'stops'),
    plans: (n: number) => plural(n, 'plan', 'plans'),
  },
  checklist: {
    heading: 'Set up your workspace',
    headingDone: 'Your workspace is set up',
    intro: 'Four steps to your first planned day. You can come back to any step later.',
    introDone: 'Every step is done. Plan each day from Routes, or ask the agent to change a plan.',
    progress: 'Setup progress',
    doneCount: (done: number, total: number) => `${done} of ${total} done`,
    edit: 'Edit',
    editStep: (title: string) => `Edit: ${title}`,
    done: 'Done',
    openToday: 'Open today',
    trySample: 'Try with sample data',
    startEmpty: 'Start empty',
    sampleLoaded: 'Sample data loaded',
    emptied: 'Workspace emptied',
    confirmSample: {
      title: 'Replace your workspace with the sample?',
      description:
        'This replaces everything in this browser with the sample kitchen in Yogyakarta: one depot, ten drivers, 180 stops, and a draft plan for today.',
      confirm: 'Load sample data',
    },
    confirmEmpty: {
      title: 'Start with an empty workspace?',
      description: 'This deletes every depot, driver, stop, and plan in this browser, so setup starts from the first step.',
      confirm: 'Delete everything',
    },
  },
}

export const onboardingMessages: Messages<typeof en> = {
  en,
  id: {
    steps: {
      depot: { title: 'Tambahkan depo Anda', body: 'Tempat rute dimulai dan berakhir', action: 'Tambah depo' },
      drivers: { title: 'Tambahkan pengemudi dan kendaraan', body: 'Siapa yang mengemudi, kapan mereka bekerja, dan muatan tiap kendaraan', action: 'Tambah pengemudi' },
      stops: { title: 'Impor pemberhentian', body: 'Unggah spreadsheet atau tambahkan pemberhentian satu per satu', action: 'Impor pemberhentian' },
      plan: { title: 'Rencanakan rute', body: 'Pilih tanggal dan pengemudi, lalu buat rencana', action: 'Rencanakan rute' },
    },
    summary: {
      fleet: (drivers, vehicles) => `${drivers} pengemudi, ${vehicles} kendaraan`,
      stops: (n) => `${n} pemberhentian`,
      plans: (n) => `${n} rencana`,
    },
    checklist: {
      heading: 'Siapkan ruang kerja Anda',
      headingDone: 'Ruang kerja Anda sudah siap',
      intro: 'Empat langkah menuju hari pertama yang terencana. Anda bisa kembali ke langkah mana pun nanti.',
      introDone: 'Semua langkah selesai. Rencanakan setiap hari dari Rute, atau minta agen mengubah rencana.',
      progress: 'Kemajuan penyiapan',
      doneCount: (done, total) => `${done} dari ${total} selesai`,
      edit: 'Ubah',
      editStep: (title) => `Ubah: ${title}`,
      done: 'Selesai',
      openToday: 'Buka hari ini',
      trySample: 'Coba dengan data contoh',
      startEmpty: 'Mulai dari kosong',
      sampleLoaded: 'Data contoh dimuat',
      emptied: 'Ruang kerja dikosongkan',
      confirmSample: {
        title: 'Ganti ruang kerja Anda dengan data contoh?',
        description:
          'Semua data di browser ini akan diganti dengan contoh dapur di Yogyakarta: satu depo, sepuluh pengemudi, 180 pemberhentian, dan draf rencana untuk hari ini.',
        confirm: 'Muat data contoh',
      },
      confirmEmpty: {
        title: 'Mulai dengan ruang kerja kosong?',
        description: 'Semua depo, pengemudi, pemberhentian, dan rencana di browser ini akan dihapus, sehingga penyiapan dimulai dari langkah pertama.',
        confirm: 'Hapus semuanya',
      },
    },
  },
}
