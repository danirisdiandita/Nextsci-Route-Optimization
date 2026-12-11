import type { Messages } from '@/lib/i18n'

const en = {
  signIn: {
    pageTitle: 'Sign in · Next Router',
    heading: 'Sign in to Next Router',
    intro: 'Use the account your administrator created for you.',
    email: 'Email',
    password: 'Password',
    submit: 'Sign in',
    submitting: 'Signing in…',
  },
  brand: {
    by: 'by Nextsci',
    eyebrow: 'Open-source route planning',
    heading: 'Plan every delivery route in minutes',
    body: "Import the day's orders, let the solver build the routes, and track every driver live.",
    values: {
      selfHosted: { title: 'Self-hosted', body: 'Run it on your own servers. Your customer data never leaves them.' },
      noFees: { title: 'No per-driver fees', body: 'Add drivers as your fleet grows. The software costs the same.' },
      openSource: { title: 'Open source', body: 'Read the code, change the solver, and send improvements back.' },
    },
  },
  errors: {
    unreachable: 'Cannot reach the server. Check that the API server is running.',
    credentials: 'The email or password is incorrect.',
    status: (status: number) => `The server could not sign you in (HTTP ${status}).`,
    unexpected: 'The server sent an unexpected response.',
    account: 'Signed in, but the server could not load your account.',
  },
}

export type AuthMessages = typeof en

export const authMessages: Messages<AuthMessages> = {
  en,
  id: {
    signIn: {
      pageTitle: 'Masuk · Next Router',
      heading: 'Masuk ke Next Router',
      intro: 'Gunakan akun yang dibuat administrator untuk Anda.',
      email: 'Email',
      password: 'Kata sandi',
      submit: 'Masuk',
      submitting: 'Sedang masuk…',
    },
    brand: {
      by: 'oleh Nextsci',
      eyebrow: 'Perencanaan rute open source',
      heading: 'Rencanakan setiap rute pengiriman dalam hitungan menit',
      body: 'Impor pesanan hari ini, biarkan solver menyusun rutenya, dan pantau setiap pengemudi secara langsung.',
      values: {
        selfHosted: { title: 'Dihosting sendiri', body: 'Jalankan di server Anda sendiri. Data pelanggan Anda tidak pernah keluar dari sana.' },
        noFees: { title: 'Tanpa biaya per pengemudi', body: 'Tambah pengemudi seiring armada Anda tumbuh. Biaya perangkat lunaknya tetap sama.' },
        openSource: { title: 'Open source', body: 'Baca kodenya, ubah solver-nya, dan kirim perbaikan kembali.' },
      },
    },
    errors: {
      unreachable: 'Server tidak dapat dihubungi. Pastikan server API sedang berjalan.',
      credentials: 'Email atau kata sandi salah.',
      status: (status) => `Server tidak dapat memproses permintaan masuk Anda (HTTP ${status}).`,
      unexpected: 'Server mengirim respons yang tidak terduga.',
      account: 'Berhasil masuk, tetapi server tidak dapat memuat akun Anda.',
    },
  },
}
