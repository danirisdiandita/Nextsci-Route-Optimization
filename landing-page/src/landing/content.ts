export const REPO_URL = 'https://github.com/danirisdiandita/Nextsci-Route-Optimization'

export const SERVICES_EMAIL = 'norma.risdiandita@gmail.com'

export const SERVICES_CONTACT = `mailto:${SERVICES_EMAIL}?subject=Nextsci%20services%20inquiry`

import type { SceneId } from './heroScenes'

export type Link = { label: string; href: string }

export const announcement = {
  text: 'Next Router, our open-source route planner, is being built in the open.',
  link: { label: 'Follow on GitHub →', href: REPO_URL },
}

export const nav: Link[] = [
  { label: 'Work', href: '/#work' },
  { label: 'Approach', href: '/#approach' },
  { label: 'Services', href: '/#services' },
  { label: 'Industries', href: '/#industries' },
  { label: 'Open source', href: '/#open-source' },
]

export const contact: Link = { label: 'Get in touch', href: SERVICES_CONTACT }

export const hero = {
  title: ['Operations,', 'optimised.'],
  lead: 'Nextsci designs and builds AI and optimisation software that makes business operations faster, leaner and more reliable.',
  secondary: { label: 'See what we optimise', href: '#work' },
  scenes: [
    { id: 'routing', label: 'Routing' },
    { id: 'forecast', label: 'Forecasting' },
    { id: 'hexagons', label: 'Demand map' },
  ] satisfies { id: SceneId; label: string }[],
  capabilities: ['Optimisation', 'Forecasting', 'AI agents', 'Automation', 'Integrations', 'Dashboards', 'Self-hosted'],
}

export type UseCase = { tag: string; title: string; body: string; href?: string }

export const work = {
  title: 'What we optimise',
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
}

export type Layer = { name: string; note: string }

export const approach = {
  tag: 'How it fits together',
  title: 'From operations data to decisions that run themselves',
  body: 'Every system we build is the same stack. Your data at the bottom, your tools at the top, and the models that turn one into the other in between.',
  cta: { label: 'See how we work', href: '#services' },
  active: 'Optimise',
  layers: [
    { name: 'Your systems', note: 'ERP, WMS, spreadsheets, messaging' },
    { name: 'Agents', note: 'Answer, file, follow up, hand over' },
    { name: 'Optimise', note: 'Routes, rosters, stock, schedules' },
    { name: 'Forecast', note: 'Demand, volume, lead times' },
    { name: 'Guardrails', note: 'Evals, limits, human review' },
    { name: 'Your data', note: 'Orders, history, locations' },
  ] satisfies Layer[],
}

export type Step = { n: string; title: string; body: string }

export type Service = { title: string; body: string }

export const services = {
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
}

export type Industry = { name: string; tag: string; line: string }

export const industries = {
  title: ['Built for the teams', 'that keep things moving'],
  cta: { label: 'Talk to us', href: SERVICES_CONTACT },
  list: [
    { name: 'Logistics', tag: 'Routing · dispatch · fleet', line: 'Routes, loads and schedules planned by a solver, not a spreadsheet.' },
    { name: 'Retail & distribution', tag: 'Forecasting · replenishment', line: 'Stock in the right place before customers ask for it.' },
    { name: 'Manufacturing', tag: 'Scheduling · quality', line: 'Production plans that respect machines, people and orders.' },
    { name: 'Field service', tag: 'Workforce · skills', line: 'The right technician at the right job, inside the promised window.' },
    { name: 'Back office', tag: 'Documents · agents', line: 'Invoices, forms and requests handled end to end by AI, checked by people.' },
  ] satisfies Industry[],
}

export const openSource = {
  tag: 'Open source',
  title: 'We publish what we build.',
  body: 'Next Router is our open-source route planner for delivery and field-service teams: self-hosted, no per-driver fees, and built in the open. It is the first of the tools we are releasing from our operations work.',
  primary: { label: 'Next Router on GitHub', href: REPO_URL },
  secondary: { label: 'Browse issues', href: `${REPO_URL}/issues` },
  commands: [`git clone ${REPO_URL}.git`, 'cd Nextsci-Route-Optimization', 'cp .env.example .env', 'docker compose up --build'],
  comment: '# PostgreSQL, API server, web app and driver app',
}

export const footer = {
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
}
