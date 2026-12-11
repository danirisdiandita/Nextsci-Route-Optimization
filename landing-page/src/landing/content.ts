import type { Locale } from '../i18n'
import type { PageId } from '../pages'
import type { SceneId } from './heroScenes'

export const REPO_URL = 'https://github.com/danirisdiandita/Nextsci-Route-Optimization'

export const SERVICES_EMAIL = 'norma.risdiandita@gmail.com'

export const SERVICES_CONTACT = `mailto:${SERVICES_EMAIL}?subject=Nextsci%20services%20inquiry`

const COMMANDS = [`git clone ${REPO_URL}.git`, 'cd Nextsci-Route-Optimization', 'cp .env.example .env', 'docker compose up --build']

export type Link = { label: string; href: string }

export type UseCase = { tag: string; title: string; body: string; href?: string }

export type Layer = { name: string; note: string }

export type Step = { n: string; title: string; body: string }

export type Service = { title: string; body: string }

export type Industry = { name: string; tag: string; line: string }

type Meta = { title: string; description: string }

const en = {
  meta: {
    home: {
      title: 'Nextsci · Applied AI for operations',
      description:
        'Nextsci designs and builds AI and optimisation software that makes business operations faster, leaner and more reliable.',
    },
    terms: {
      title: 'Terms of service · Nextsci',
      description: 'The terms for the Nextsci website, the open-source Nextsci software, and our consulting services.',
    },
    privacy: {
      title: 'Privacy policy · Nextsci',
      description: 'What personal data the Nextsci website and our consulting services collect, and what we do with it.',
    },
  } satisfies Record<PageId, Meta>,

  announcement: {
    text: 'Next Router, our open-source route planner, is being built in the open.',
    link: { label: 'Follow on GitHub →', href: REPO_URL },
  },

  nav: {
    label: 'Sections',
    language: 'Language',
    links: [
      { label: 'Work', href: '/#work' },
      { label: 'Approach', href: '/#approach' },
      { label: 'Services', href: '/#services' },
      { label: 'Industries', href: '/#industries' },
      { label: 'Open source', href: '/#open-source' },
    ] satisfies Link[],
  },

  contact: { label: 'Get in touch', href: SERVICES_CONTACT } satisfies Link,

  hero: {
    title: ['Operations,', 'optimised.'],
    lead: 'Nextsci designs and builds AI and optimisation software that makes business operations faster, leaner and more reliable.',
    secondary: { label: 'See what we optimise', href: '#work' },
    scenesLabel: 'Hero animation',
    scenes: [
      { id: 'routing', label: 'Routing' },
      { id: 'forecast', label: 'Forecasting' },
      { id: 'hexagons', label: 'Demand map' },
    ] satisfies { id: SceneId; label: string }[],
    today: 'today',
    forecast: 'forecast',
    capabilitiesLabel: 'What we build',
    capabilities: ['Optimisation', 'Forecasting', 'AI agents', 'Automation', 'Integrations', 'Dashboards', 'Self-hosted'],
  },

  work: {
    title: 'What we optimise',
    previous: 'Previous',
    next: 'Next',
    cards: [
      {
        tag: 'Case study · Open source ↗',
        title: 'Delivery routes planned in minutes',
        body: 'Next Router assigns stops to drivers within time windows, capacity, shifts and breaks.',
        href: REPO_URL,
      },
      {
        tag: 'Use case',
        title: 'Shift rosters that balance cost and coverage',
        body: 'Workforce schedules built around skills, labour rules and demand.',
      },
      {
        tag: 'Use case',
        title: 'Demand forecasts teams can plan on',
        body: 'Models trained on your sales history, seasonality and promotions.',
      },
      {
        tag: 'Use case',
        title: 'Inventory replenished before it runs out',
        body: 'Reorder points and quantities optimised across warehouses and stores.',
      },
      {
        tag: 'Use case',
        title: 'Documents processed without retyping',
        body: 'AI reads invoices, orders and forms, and posts them to your systems.',
      },
      {
        tag: 'Use case',
        title: 'Customer requests resolved by AI agents',
        body: 'Agents that answer, look up orders and hand over to people when needed.',
      },
      {
        tag: 'Use case',
        title: 'One live view of operations',
        body: 'Dashboards that compare planned and actual across every process.',
      },
    ] satisfies UseCase[],
  },

  approach: {
    tag: 'How it fits together',
    title: 'From operations data to decisions that run themselves',
    body: 'Every system we build is the same stack. Your data at the bottom, your tools at the top, and the models that turn one into the other in between.',
    cta: { label: 'See how we work', href: '#services' },
    layersLabel: 'The layers of a Nextsci system, top to bottom',
    active: 'Optimise',
    layers: [
      { name: 'Your systems', note: 'ERP, WMS, spreadsheets, messaging' },
      { name: 'Agents', note: 'Answer, file, follow up, hand over' },
      { name: 'Optimise', note: 'Routes, rosters, stock, schedules' },
      { name: 'Forecast', note: 'Demand, volume, lead times' },
      { name: 'Guardrails', note: 'Evals, limits, human review' },
      { name: 'Your data', note: 'Orders, history, locations' },
    ] satisfies Layer[],
  },

  services: {
    delivery: {
      tag: 'Delivery',
      title: 'Engineers who build it with you.',
      body: 'We work inside your team, ship a working system on your data, then hand it over and move to the next process.',
      steps: [
        { n: '01', title: 'Discover', body: 'Map the process, the data and the cost of today’s way.' },
        { n: '02', title: 'Prototype', body: 'A working model on your real data within weeks.' },
        { n: '03', title: 'Deploy', body: 'Integrated with your systems, measured against a baseline.' },
        { n: '04', title: 'Hand over', body: 'Your team owns it; we move to the next use case.' },
      ] satisfies Step[],
    },
    strategy: {
      tag: 'Strategy',
      title: 'Strategy that starts from operations.',
      body: 'Which processes to fix first, what data you already have, and where AI pays back fastest. No slideware: every recommendation ends in something we can build.',
      offers: [
        { title: 'Operations audit', body: 'Find where time, money and capacity are lost.' },
        { title: 'AI roadmap', body: 'Use cases ranked by payback and effort.' },
        { title: 'Build & integrate', body: 'Software connected to your ERP and tools.' },
        { title: 'Managed hosting', body: 'We run it, with monitoring and updates.' },
      ] satisfies Service[],
    },
  },

  industries: {
    title: ['Built for the teams', 'that keep things moving'],
    tabsLabel: 'Industries',
    cta: { label: 'Talk to us', href: SERVICES_CONTACT },
    list: [
      { name: 'Logistics', tag: 'Routing · dispatch · fleet', line: 'Routes, loads and schedules planned by a solver, not a spreadsheet.' },
      { name: 'Retail & distribution', tag: 'Forecasting · replenishment', line: 'Stock in the right place before customers ask for it.' },
      { name: 'Manufacturing', tag: 'Scheduling · quality', line: 'Production plans that respect machines, people and orders.' },
      { name: 'Field service', tag: 'Workforce · skills', line: 'The right technician at the right job, inside the promised window.' },
      { name: 'Back office', tag: 'Documents · agents', line: 'Invoices, forms and requests handled end to end by AI, checked by people.' },
    ] satisfies Industry[],
  },

  openSource: {
    tag: 'Open source',
    title: 'We publish what we build.',
    body: 'Next Router is our open-source route planner for delivery and field-service teams: self-hosted, no per-driver fees, and built in the open. It is the first of the tools we are releasing from our operations work.',
    primary: { label: 'Next Router on GitHub', href: REPO_URL },
    secondary: { label: 'Browse issues', href: `${REPO_URL}/issues` },
    commands: COMMANDS,
    comment: '# PostgreSQL, API server, web app and driver app',
  },

  footer: {
    title: 'Have a process that should run itself? Let’s talk.',
    tagline: 'Applied AI and optimisation for business operations.',
    columns: [
      {
        title: 'What we do',
        links: [
          { label: 'Use cases', href: '/#work' },
          { label: 'Approach', href: '/#approach' },
          { label: 'Services', href: '/#services' },
        ],
      },
      {
        title: 'Industries',
        links: [
          { label: 'Logistics', href: '/#industries' },
          { label: 'Retail', href: '/#industries' },
          { label: 'Manufacturing', href: '/#industries' },
        ],
      },
      {
        title: 'Open source',
        links: [
          { label: 'Next Router', href: REPO_URL },
          { label: 'Issues', href: `${REPO_URL}/issues` },
        ],
      },
      {
        title: 'Company',
        links: [
          { label: 'Contact', href: SERVICES_CONTACT },
          { label: 'Terms of service', href: '/terms/' },
          { label: 'Privacy policy', href: '/privacy/' },
        ],
      },
    ] satisfies { title: string; links: Link[] }[],
    note: '© 2026 Nextsci',
  },
}

export type Content = typeof en

const id: Content = {
  meta: {
    home: {
      title: 'Nextsci · AI terapan untuk operasional',
      description:
        'Nextsci merancang dan membangun perangkat lunak AI dan optimasi yang membuat operasional bisnis lebih cepat, lebih efisien, dan lebih andal.',
    },
    terms: {
      title: 'Ketentuan layanan · Nextsci',
      description: 'Ketentuan untuk situs web Nextsci, perangkat lunak open source Nextsci, dan layanan konsultasi kami.',
    },
    privacy: {
      title: 'Kebijakan privasi · Nextsci',
      description: 'Data pribadi apa yang dikumpulkan situs web Nextsci dan layanan konsultasi kami, serta apa yang kami lakukan dengannya.',
    },
  },

  announcement: {
    text: 'Next Router, perencana rute open source kami, sedang dikembangkan secara terbuka.',
    link: { label: 'Ikuti di GitHub →', href: REPO_URL },
  },

  nav: {
    label: 'Bagian halaman',
    language: 'Bahasa',
    links: [
      { label: 'Solusi', href: '/#work' },
      { label: 'Pendekatan', href: '/#approach' },
      { label: 'Layanan', href: '/#services' },
      { label: 'Industri', href: '/#industries' },
      { label: 'Open source', href: '/#open-source' },
    ],
  },

  contact: { label: 'Hubungi kami', href: SERVICES_CONTACT },

  hero: {
    title: ['Operasional,', 'lebih optimal.'],
    lead: 'Nextsci merancang dan membangun perangkat lunak AI dan optimasi yang membuat operasional bisnis lebih cepat, lebih efisien, dan lebih andal.',
    secondary: { label: 'Lihat apa yang kami optimalkan', href: '#work' },
    scenesLabel: 'Animasi utama',
    scenes: [
      { id: 'routing', label: 'Rute' },
      { id: 'forecast', label: 'Peramalan' },
      { id: 'hexagons', label: 'Peta permintaan' },
    ],
    today: 'hari ini',
    forecast: 'ramalan',
    capabilitiesLabel: 'Yang kami bangun',
    capabilities: ['Optimasi', 'Peramalan', 'Agen AI', 'Otomasi', 'Integrasi', 'Dasbor', 'Server sendiri'],
  },

  work: {
    title: 'Apa yang kami optimalkan',
    previous: 'Sebelumnya',
    next: 'Berikutnya',
    cards: [
      {
        tag: 'Studi kasus · Open source ↗',
        title: 'Rute pengiriman tersusun dalam hitungan menit',
        body: 'Next Router membagi titik pengiriman ke setiap pengemudi sesuai jendela waktu, kapasitas, shift, dan jam istirahat.',
        href: REPO_URL,
      },
      {
        tag: 'Contoh penerapan',
        title: 'Jadwal shift yang seimbang antara biaya dan cakupan',
        body: 'Jadwal kerja yang disusun berdasarkan keahlian, aturan ketenagakerjaan, dan permintaan.',
      },
      {
        tag: 'Contoh penerapan',
        title: 'Ramalan permintaan yang bisa jadi dasar perencanaan',
        body: 'Model yang dilatih dari riwayat penjualan, pola musiman, dan promosi Anda.',
      },
      {
        tag: 'Contoh penerapan',
        title: 'Stok terisi ulang sebelum habis',
        body: 'Titik dan jumlah pemesanan ulang dioptimalkan di seluruh gudang dan toko.',
      },
      {
        tag: 'Contoh penerapan',
        title: 'Dokumen diproses tanpa input ulang',
        body: 'AI membaca faktur, pesanan, dan formulir, lalu memasukkannya ke sistem Anda.',
      },
      {
        tag: 'Contoh penerapan',
        title: 'Permintaan pelanggan ditangani agen AI',
        body: 'Agen yang menjawab, mengecek pesanan, dan meneruskan ke tim Anda saat diperlukan.',
      },
      {
        tag: 'Contoh penerapan',
        title: 'Satu tampilan langsung untuk seluruh operasional',
        body: 'Dasbor yang membandingkan rencana dan realisasi di setiap proses.',
      },
    ],
  },

  approach: {
    tag: 'Cara semuanya terhubung',
    title: 'Dari data operasional ke keputusan yang berjalan sendiri',
    body: 'Setiap sistem yang kami bangun memakai susunan yang sama. Data Anda di lapisan bawah, alat kerja Anda di lapisan atas, dan di antaranya model yang mengubah data menjadi keputusan.',
    cta: { label: 'Lihat cara kami bekerja', href: '#services' },
    layersLabel: 'Lapisan sistem Nextsci, dari atas ke bawah',
    active: 'Optimasi',
    layers: [
      { name: 'Sistem Anda', note: 'ERP, WMS, spreadsheet, aplikasi pesan' },
      { name: 'Agen', note: 'Menjawab, mencatat, menindaklanjuti, meneruskan' },
      { name: 'Optimasi', note: 'Rute, shift, stok, jadwal' },
      { name: 'Peramalan', note: 'Permintaan, volume, lead time' },
      { name: 'Pengaman', note: 'Evaluasi, batasan, tinjauan manusia' },
      { name: 'Data Anda', note: 'Pesanan, riwayat, lokasi' },
    ],
  },

  services: {
    delivery: {
      tag: 'Implementasi',
      title: 'Engineer yang membangunnya bersama Anda.',
      body: 'Kami bekerja di dalam tim Anda, menghadirkan sistem yang berjalan di atas data Anda, lalu menyerahkannya dan beralih ke proses berikutnya.',
      steps: [
        { n: '01', title: 'Pemetaan', body: 'Petakan proses, data, dan biaya cara kerja saat ini.' },
        { n: '02', title: 'Prototipe', body: 'Model yang berjalan di atas data nyata Anda dalam hitungan minggu.' },
        { n: '03', title: 'Penerapan', body: 'Terhubung ke sistem Anda, diukur terhadap kondisi awal.' },
        { n: '04', title: 'Serah terima', body: 'Tim Anda yang memegangnya; kami lanjut ke kasus berikutnya.' },
      ],
    },
    strategy: {
      tag: 'Strategi',
      title: 'Strategi yang berangkat dari operasional.',
      body: 'Proses mana yang perlu dibenahi lebih dulu, data apa yang sudah Anda miliki, dan di mana AI paling cepat balik modal. Bukan sekadar presentasi: setiap rekomendasi berujung pada sesuatu yang bisa kami bangun.',
      offers: [
        { title: 'Audit operasional', body: 'Temukan di mana waktu, biaya, dan kapasitas terbuang.' },
        { title: 'Peta jalan AI', body: 'Peluang penerapan diurutkan menurut imbal hasil dan upaya.' },
        { title: 'Pembangunan & integrasi', body: 'Perangkat lunak yang terhubung ke ERP dan alat kerja Anda.' },
        { title: 'Hosting terkelola', body: 'Kami yang menjalankannya, lengkap dengan pemantauan dan pembaruan.' },
      ],
    },
  },

  industries: {
    title: ['Dibangun untuk tim', 'yang menjaga semuanya tetap berjalan'],
    tabsLabel: 'Industri',
    cta: { label: 'Bicara dengan kami', href: SERVICES_CONTACT },
    list: [
      { name: 'Logistik', tag: 'Rute · dispatch · armada', line: 'Rute, muatan, dan jadwal disusun oleh solver, bukan spreadsheet.' },
      { name: 'Ritel & distribusi', tag: 'Peramalan · pengisian stok', line: 'Stok sudah ada di tempat yang tepat sebelum pelanggan mencarinya.' },
      { name: 'Manufaktur', tag: 'Penjadwalan · mutu', line: 'Rencana produksi yang memperhitungkan mesin, tenaga kerja, dan pesanan.' },
      { name: 'Layanan lapangan', tag: 'Tenaga kerja · keahlian', line: 'Teknisi yang tepat untuk pekerjaan yang tepat, dalam rentang waktu yang dijanjikan.' },
      { name: 'Back office', tag: 'Dokumen · agen', line: 'Faktur, formulir, dan permintaan ditangani AI dari awal sampai akhir, lalu diperiksa oleh tim Anda.' },
    ],
  },

  openSource: {
    tag: 'Open source',
    title: 'Kami merilis apa yang kami bangun.',
    body: 'Next Router adalah perencana rute open source kami untuk tim pengiriman dan layanan lapangan: berjalan di server Anda sendiri, tanpa biaya per pengemudi, dan dikembangkan secara terbuka. Ini alat pertama yang kami rilis dari pekerjaan operasional kami.',
    primary: { label: 'Next Router di GitHub', href: REPO_URL },
    secondary: { label: 'Lihat daftar issue', href: `${REPO_URL}/issues` },
    commands: COMMANDS,
    comment: '# PostgreSQL, server API, aplikasi web, dan aplikasi pengemudi',
  },

  footer: {
    title: 'Punya proses yang seharusnya bisa berjalan sendiri? Mari bicara.',
    tagline: 'AI terapan dan optimasi untuk operasional bisnis.',
    columns: [
      {
        title: 'Yang kami kerjakan',
        links: [
          { label: 'Contoh penerapan', href: '/#work' },
          { label: 'Pendekatan', href: '/#approach' },
          { label: 'Layanan', href: '/#services' },
        ],
      },
      {
        title: 'Industri',
        links: [
          { label: 'Logistik', href: '/#industries' },
          { label: 'Ritel', href: '/#industries' },
          { label: 'Manufaktur', href: '/#industries' },
        ],
      },
      {
        title: 'Open source',
        links: [
          { label: 'Next Router', href: REPO_URL },
          { label: 'Issue', href: `${REPO_URL}/issues` },
        ],
      },
      {
        title: 'Perusahaan',
        links: [
          { label: 'Kontak', href: SERVICES_CONTACT },
          { label: 'Ketentuan layanan', href: '/terms/' },
          { label: 'Kebijakan privasi', href: '/privacy/' },
        ],
      },
    ],
    note: '© 2026 Nextsci',
  },
}

export const content: Record<Locale, Content> = { en, id }
