import type { Locale } from '../i18n'
import { REPO_URL, SERVICES_EMAIL } from './content'

export type LegalSection = { heading: string; body: string[]; list?: string[] }

export type LegalDoc = { title: string; updated: string; intro: string; sections: LegalSection[] }

const terms: LegalDoc = {
  title: 'Terms of service',
  updated: '12 December 2026',
  intro:
    'These terms cover the Nextsci website, the open-source Nextsci software, and the consulting services we offer around it. Nextsci does not run a hosted cloud version of the software.',
  sections: [
    {
      heading: 'The open-source software',
      body: [
        `The Nextsci source code is published at ${REPO_URL}. Its open-source license, in the LICENSE file of that repository, sets what you may do with the code. Nothing in these terms takes away a right that license gives you.`,
        'The software is free. You can download it, run it on your own servers, change it, and share it under the terms of that license. You do not need an account with us to use it.',
      ],
    },
    {
      heading: 'Running Nextsci yourself',
      body: [
        'When you install Nextsci, you run your own copy. We do not operate it, we cannot see the orders, routes, drivers, or customers you store in it, and the software does not send that data to us.',
        'You are responsible for your installation, including:',
      ],
      list: [
        'the servers, networks, and accounts it runs on',
        'security updates, backups, and access control',
        'the personal data of your drivers and customers, and the laws that apply to it',
        'any maps, routing, or messaging services you connect to it',
      ],
    },
    {
      heading: 'No warranty',
      body: [
        'The software is provided "as is", without warranty of any kind, as its license states. Routes, arrival times, and other results it produces are estimates. Check them before you rely on them.',
      ],
    },
    {
      heading: 'Consulting services',
      body: [
        'We offer installation, managed hosting, integrations, and consultation for Nextsci. Each engagement starts with a written agreement, such as a proposal or a statement of work, that sets the scope, fees, schedule, and how we handle your data.',
        'That agreement governs the engagement. If it conflicts with these terms, the agreement wins. Managed hosting is a dedicated installation for one client under such an agreement, not a shared cloud service.',
      ],
    },
    {
      heading: 'Contributions',
      body: [
        'If you send code, documentation, or other changes to the Nextsci repository, you agree that we may publish them under the same open-source license as the rest of the project, and you confirm that you have the right to do so.',
      ],
    },
    {
      heading: 'Name and logo',
      body: [
        'The open-source license covers the code, not the Nextsci name or logo. You may say that your product uses or is based on Nextsci. Do not use the name or logo in a way that suggests we made, endorse, or support your product or service.',
      ],
    },
    {
      heading: 'Limitation of liability',
      body: [
        'To the extent the law allows, we are not liable for indirect or consequential losses, or for lost profits, revenue, or data, that arise from the website or the software. Liability for consulting services is set in the agreement for that engagement.',
      ],
    },
    {
      heading: 'Changes to these terms',
      body: [
        'We may update these terms as the project grows, for example if we launch a hosted service. The date at the top of this page shows the latest version. Changes do not apply to a signed services agreement unless both sides agree.',
      ],
    },
    {
      heading: 'Contact',
      body: [`Questions about these terms go to ${SERVICES_EMAIL}.`],
    },
  ],
}

const privacy: LegalDoc = {
  title: 'Privacy policy',
  updated: '12 December 2026',
  intro:
    'This policy explains what personal data we collect through the Nextsci website and our consulting services, and what we do with it. The short version: the website has no analytics and sets no cookies, and the software you install does not report to us.',
  sections: [
    {
      heading: 'Software you run yourself',
      body: [
        'When you install Nextsci, the data you put into it stays on your servers. The software contains no telemetry and does not send usage data, orders, routes, or locations to us.',
        'You decide what data your installation holds and you are responsible for it under the privacy laws that apply to you. The dashboard loads the Inter font from Google Fonts, so the browsers of your users contact Google when they open it.',
      ],
    },
    {
      heading: 'This website',
      body: [
        'The website uses no analytics, no advertising, and no tracking cookies. It does not ask you to sign in.',
        'A few things still happen when you visit:',
      ],
      list: [
        'Our hosting provider receives your IP address and browser details with each request, as every web server does, and may keep them in short-lived logs.',
        'The page loads the Inter font from Google Fonts, so your browser sends a request to Google.',
        'If you pick light or dark mode, your browser remembers the choice in its local storage. It never leaves your device.',
      ],
    },
    {
      heading: 'When you email us',
      body: [
        `If you write to ${SERVICES_EMAIL}, we receive your email address, your name, and whatever you put in the message. We use it to answer you and, if you hire us, to provide the services you asked for. Our email provider stores these messages for us.`,
      ],
    },
    {
      heading: 'Consulting clients',
      body: [
        'When we install, host, or integrate Nextsci for you, we may handle personal data that belongs to you and your customers. We use it only to deliver the work you hired us for, and only as your written agreement with us allows. That agreement sets how long we keep it and how we return or delete it.',
      ],
    },
    {
      heading: 'What we do not do',
      body: ['We do not sell your personal data, share it with advertisers, or use it to build profiles of you.'],
    },
    {
      heading: 'How long we keep it',
      body: [
        'We keep enquiry emails for as long as we need them to answer you, and longer only if you become a client or the law requires us to keep records.',
      ],
    },
    {
      heading: 'Your rights',
      body: [
        `You can ask us what personal data we hold about you, and ask us to correct or delete it. Email ${SERVICES_EMAIL} and we will answer within 30 days.`,
      ],
    },
    {
      heading: 'Changes to this policy',
      body: [
        'If we start collecting new data, for example because we launch a hosted service, we will update this page first. The date at the top shows the latest version.',
      ],
    },
  ],
}

const ketentuan: LegalDoc = {
  title: 'Ketentuan layanan',
  updated: '12 Desember 2026',
  intro:
    'Ketentuan ini berlaku untuk situs web Nextsci, perangkat lunak open source Nextsci, dan layanan konsultasi yang kami tawarkan untuknya. Nextsci tidak menjalankan versi cloud dari perangkat lunak ini.',
  sections: [
    {
      heading: 'Perangkat lunak open source',
      body: [
        `Kode sumber Nextsci dipublikasikan di ${REPO_URL}. Lisensi open source-nya, dalam berkas LICENSE di repositori tersebut, menentukan apa yang boleh Anda lakukan dengan kode itu. Tidak ada bagian dari ketentuan ini yang mengurangi hak yang diberikan lisensi tersebut kepada Anda.`,
        'Perangkat lunak ini gratis. Anda boleh mengunduhnya, menjalankannya di server Anda sendiri, mengubahnya, dan membagikannya sesuai ketentuan lisensi tersebut. Anda tidak memerlukan akun di kami untuk menggunakannya.',
      ],
    },
    {
      heading: 'Menjalankan Nextsci sendiri',
      body: [
        'Saat Anda memasang Nextsci, Anda menjalankan salinan milik Anda sendiri. Kami tidak mengoperasikannya, kami tidak dapat melihat pesanan, rute, pengemudi, atau pelanggan yang Anda simpan di dalamnya, dan perangkat lunak ini tidak mengirimkan data tersebut kepada kami.',
        'Anda bertanggung jawab atas instalasi Anda, termasuk:',
      ],
      list: [
        'server, jaringan, dan akun tempat perangkat lunak ini berjalan',
        'pembaruan keamanan, pencadangan, dan pengaturan akses',
        'data pribadi pengemudi dan pelanggan Anda, serta hukum yang berlaku atasnya',
        'layanan peta, perutean, atau pesan apa pun yang Anda hubungkan ke dalamnya',
      ],
    },
    {
      heading: 'Tanpa jaminan',
      body: [
        'Perangkat lunak ini disediakan "sebagaimana adanya", tanpa jaminan dalam bentuk apa pun, sebagaimana dinyatakan dalam lisensinya. Rute, perkiraan waktu tiba, dan hasil lain yang dihasilkannya adalah perkiraan. Periksa hasil tersebut sebelum Anda mengandalkannya.',
      ],
    },
    {
      heading: 'Layanan konsultasi',
      body: [
        'Kami menawarkan instalasi, hosting terkelola, integrasi, dan konsultasi untuk Nextsci. Setiap kerja sama diawali dengan perjanjian tertulis, seperti proposal atau statement of work, yang menetapkan ruang lingkup, biaya, jadwal, dan cara kami menangani data Anda.',
        'Perjanjian tersebut yang mengatur kerja sama itu. Jika isinya bertentangan dengan ketentuan ini, perjanjian tersebut yang berlaku. Hosting terkelola adalah instalasi khusus untuk satu klien berdasarkan perjanjian semacam itu, bukan layanan cloud bersama.',
      ],
    },
    {
      heading: 'Kontribusi',
      body: [
        'Jika Anda mengirimkan kode, dokumentasi, atau perubahan lain ke repositori Nextsci, Anda setuju bahwa kami boleh mempublikasikannya dengan lisensi open source yang sama dengan bagian lain proyek ini, dan Anda menyatakan bahwa Anda berhak melakukannya.',
      ],
    },
    {
      heading: 'Nama dan logo',
      body: [
        'Lisensi open source mencakup kodenya, bukan nama atau logo Nextsci. Anda boleh menyebutkan bahwa produk Anda menggunakan atau dibangun dari Nextsci. Jangan gunakan nama atau logo tersebut dengan cara yang mengesankan bahwa kami membuat, merekomendasikan, atau mendukung produk atau layanan Anda.',
      ],
    },
    {
      heading: 'Batasan tanggung jawab',
      body: [
        'Sejauh diizinkan oleh hukum, kami tidak bertanggung jawab atas kerugian tidak langsung atau kerugian lanjutan, maupun atas hilangnya laba, pendapatan, atau data, yang timbul dari situs web atau perangkat lunak ini. Tanggung jawab atas layanan konsultasi diatur dalam perjanjian untuk kerja sama tersebut.',
      ],
    },
    {
      heading: 'Perubahan ketentuan',
      body: [
        'Kami dapat memperbarui ketentuan ini seiring berkembangnya proyek, misalnya jika kami meluncurkan layanan cloud. Tanggal di bagian atas halaman ini menunjukkan versi terbaru. Perubahan tidak berlaku untuk perjanjian layanan yang sudah ditandatangani, kecuali kedua pihak menyetujuinya.',
      ],
    },
    {
      heading: 'Kontak',
      body: [`Pertanyaan tentang ketentuan ini dapat dikirim ke ${SERVICES_EMAIL}.`],
    },
  ],
}

const privasi: LegalDoc = {
  title: 'Kebijakan privasi',
  updated: '12 Desember 2026',
  intro:
    'Kebijakan ini menjelaskan data pribadi apa yang kami kumpulkan melalui situs web Nextsci dan layanan konsultasi kami, serta apa yang kami lakukan dengannya. Singkatnya: situs web ini tidak memakai analitik dan tidak memasang cookie, dan perangkat lunak yang Anda pasang tidak melapor kepada kami.',
  sections: [
    {
      heading: 'Perangkat lunak yang Anda jalankan sendiri',
      body: [
        'Saat Anda memasang Nextsci, data yang Anda masukkan tetap berada di server Anda. Perangkat lunak ini tidak berisi telemetri dan tidak mengirimkan data penggunaan, pesanan, rute, atau lokasi kepada kami.',
        'Anda yang menentukan data apa yang disimpan instalasi Anda, dan Anda bertanggung jawab atasnya menurut hukum privasi yang berlaku bagi Anda. Dasbor memuat font Inter dari Google Fonts, sehingga peramban pengguna Anda menghubungi Google saat membukanya.',
      ],
    },
    {
      heading: 'Situs web ini',
      body: [
        'Situs web ini tidak menggunakan analitik, iklan, maupun cookie pelacak. Situs ini tidak meminta Anda masuk ke akun.',
        'Meski begitu, beberapa hal tetap terjadi saat Anda berkunjung:',
      ],
      list: [
        'Penyedia hosting kami menerima alamat IP dan informasi peramban Anda pada setiap permintaan, seperti halnya semua server web, dan dapat menyimpannya dalam log jangka pendek.',
        'Halaman ini memuat font Inter dari Google Fonts, sehingga peramban Anda mengirim permintaan ke Google.',
        'Jika Anda memilih mode terang atau gelap, peramban Anda mengingat pilihan itu di penyimpanan lokalnya. Pilihan itu tidak pernah keluar dari perangkat Anda.',
      ],
    },
    {
      heading: 'Saat Anda mengirim email kepada kami',
      body: [
        `Jika Anda menulis ke ${SERVICES_EMAIL}, kami menerima alamat email, nama, dan apa pun yang Anda tulis dalam pesan. Kami menggunakannya untuk membalas Anda dan, jika Anda memakai jasa kami, untuk memberikan layanan yang Anda minta. Penyedia email kami menyimpan pesan-pesan ini untuk kami.`,
      ],
    },
    {
      heading: 'Klien konsultasi',
      body: [
        'Saat kami memasang, meng-hosting, atau mengintegrasikan Nextsci untuk Anda, kami mungkin menangani data pribadi milik Anda dan pelanggan Anda. Kami menggunakannya hanya untuk menyelesaikan pekerjaan yang Anda percayakan kepada kami, dan hanya sejauh yang diizinkan perjanjian tertulis antara Anda dan kami. Perjanjian itu menetapkan berapa lama kami menyimpannya dan bagaimana kami mengembalikan atau menghapusnya.',
      ],
    },
    {
      heading: 'Yang tidak kami lakukan',
      body: ['Kami tidak menjual data pribadi Anda, tidak membagikannya kepada pengiklan, dan tidak menggunakannya untuk membuat profil tentang Anda.'],
    },
    {
      heading: 'Berapa lama kami menyimpannya',
      body: [
        'Kami menyimpan email pertanyaan selama diperlukan untuk membalas Anda, dan lebih lama hanya jika Anda menjadi klien atau hukum mewajibkan kami menyimpan catatan.',
      ],
    },
    {
      heading: 'Hak Anda',
      body: [
        `Anda dapat menanyakan data pribadi apa yang kami simpan tentang Anda, serta meminta kami memperbaiki atau menghapusnya. Kirim email ke ${SERVICES_EMAIL} dan kami akan menjawab dalam 30 hari.`,
      ],
    },
    {
      heading: 'Perubahan kebijakan ini',
      body: [
        'Jika kami mulai mengumpulkan data baru, misalnya karena kami meluncurkan layanan cloud, kami akan memperbarui halaman ini lebih dulu. Tanggal di bagian atas menunjukkan versi terbaru.',
      ],
    },
  ],
}

export const legal: Record<Locale, { tag: string; updatedLabel: string; terms: LegalDoc; privacy: LegalDoc }> = {
  en: { tag: 'Legal', updatedLabel: 'Last updated', terms, privacy },
  id: { tag: 'Legal', updatedLabel: 'Terakhir diperbarui', terms: ketentuan, privacy: privasi },
}
