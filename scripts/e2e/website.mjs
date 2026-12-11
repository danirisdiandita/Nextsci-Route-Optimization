#!/usr/bin/env node
// End-to-end test of the project website in a running build or dev server.
//   node scripts/e2e/website.mjs <url>      e.g. http://localhost:5173
// Checks the home page, its animated hero, its industry tabs and story rail, the legal pages, and the Indonesian pages
// under /id/ with the language switch. Exits 1 if any check fails.
// Set CHROME to the browser binary if it is not in the default location.
import { spawn } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const [base] = process.argv.slice(2)
if (!base) {
  console.error('usage: node scripts/e2e/website.mjs <url>')
  process.exit(1)
}
const origin = base.replace(/\/$/, '')
const chrome =
  process.env.CHROME ??
  (process.platform === 'darwin' ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : 'google-chrome')
const profile = mkdtempSync(join(tmpdir(), 'website-'))
const port = 9300 + Math.floor(Math.random() * 500)
const browser = spawn(chrome, ['--headless=new', '--disable-gpu', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
let failed = 0

try {
  let target
  for (let i = 0; i < 50 && !target; i++) {
    target = await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' }).then((r) => r.json()).catch(() => null)
    if (!target) await sleep(100)
  }
  if (!target) throw new Error(`Chrome did not start. Set CHROME to the browser binary (tried ${chrome}).`)
  const ws = new WebSocket(target.webSocketDebuggerUrl)
  await new Promise((r) => ws.addEventListener('open', r, { once: true }))
  let id = 0
  const pending = new Map()
  const errors = []
  ws.addEventListener('message', (e) => {
    const m = JSON.parse(e.data)
    pending.get(m.id)?.(m)
    if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description ?? 'exception')
    if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errors.push(m.params.args.map((a) => a.value ?? a.description).join(' '))
  })
  const send = (method, params = {}) =>
    new Promise((r) => {
      pending.set(++id, r)
      ws.send(JSON.stringify({ id, method, params }))
    })
  const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result.result.value
  const open = async (path) => {
    await send('Page.navigate', { url: origin + path })
    await sleep(2000)
  }
  const check = (name, ok, got) => {
    if (!ok) failed++
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : `  got ${JSON.stringify(got)}`}`)
  }
  const text = (selector) => evaluate(`document.querySelector(${JSON.stringify(selector)})?.textContent ?? null`)

  await send('Page.enable')
  await send('Runtime.enable')
  await open('/')
  const h1 = await text('h1')
  check('home shows the hero heading', h1 === 'Operations,optimised.', h1)
  const sections = await evaluate(`['work', 'approach', 'services', 'industries', 'open-source'].filter((id) => !document.getElementById(id))`)
  check('every nav link has a section', sections.length === 0, sections)

  const scene = () => evaluate(`[...document.querySelectorAll('.hero-node[aria-pressed="true"]')].map((b) => b.textContent.replace(' ■', '')).join()`)
  const first = await scene()
  check('the hero opens on the routing scene', first === 'Routing', first)
  await sleep(6000)
  const next = await scene()
  check('the hero moves on to forecasting by itself', next === 'Forecasting', next)
  await evaluate(`[...document.querySelectorAll('.hero-node')].find((b) => b.textContent.startsWith('Demand map')).click()`)
  await sleep(1200)
  const picked = await scene()
  const hexes = await evaluate(`document.querySelectorAll('.hero-scene .scene-hex').length`)
  check('choosing a scene shows it', picked === 'Demand map' && hexes > 0, { picked, hexes })

  const before = await text('.industry-panel h3')
  await evaluate(`[...document.querySelectorAll('.segmented button')].find((b) => b.textContent === 'Manufacturing').click()`)
  await sleep(800)
  const after = await text('.industry-panel h3')
  const pressed = await evaluate(`[...document.querySelectorAll('.segmented [aria-pressed="true"]')].map((b) => b.textContent)`)
  check('an industry tab swaps the panel', before === 'Logistics' && after === 'Manufacturing', { before, after })
  check('only the chosen tab is pressed', JSON.stringify(pressed) === '["Manufacturing"]', pressed)

  await evaluate(`document.querySelector('[aria-label="Next"]').click()`)
  await sleep(800)
  const scrolled = await evaluate(`document.querySelector('.rail').scrollLeft`)
  check('the next arrow scrolls the story rail', scrolled > 0, scrolled)
  await evaluate(`document.querySelector('[aria-label="Previous"]').click()`)
  await sleep(800)
  const back = await evaluate(`document.querySelector('.rail').scrollLeft`)
  check('the previous arrow scrolls it back', back === 0, back)

  const wide = await evaluate(`document.documentElement.scrollWidth > innerWidth`)
  check('the page does not scroll sideways', !wide, wide)

  for (const [path, title] of [['/terms/', 'Terms of service'], ['/privacy/', 'Privacy policy']]) {
    await open(path)
    const got = await text('h1')
    check(`${path} shows ${title}`, got === title, got)
    const footer = await evaluate(`[...document.querySelectorAll('footer a')].map((a) => a.getAttribute('href')).filter((h) => h.startsWith('/'))`)
    check(`${path} footer links back to the home sections`, footer.includes('/#work') && footer.includes(path), footer)
  }

  const until = async (expression, ms = 5000) => {
    for (const end = Date.now() + ms; Date.now() < end; await sleep(100)) {
      if (await evaluate(`document.readyState === 'complete' && (${expression})`)) return true
    }
    return false
  }
  const follow = async (selector, path) => {
    await evaluate(`document.querySelector(${JSON.stringify(selector)}).click()`)
    return until(`location.pathname === ${JSON.stringify(path)}`)
  }
  const sitePaths = (selector) => evaluate(`[...document.querySelectorAll(${JSON.stringify(selector)})].map((a) => a.getAttribute('href')).filter((h) => h.startsWith('/'))`)

  await open('/id/')
  const lang = await evaluate('document.documentElement.lang')
  check('/id/ declares Indonesian', lang === 'id', lang)
  const idH1 = await text('h1')
  check('/id/ shows the Indonesian hero heading', idH1 === 'Operasional,lebih optimal.', idH1)
  const idTitle = await evaluate('document.title')
  check('/id/ has an Indonesian title', idTitle === 'Nextsci · AI terapan untuk operasional', idTitle)
  const idScene = await scene()
  check('/id/ labels the hero scenes in Indonesian', idScene === 'Rute', idScene)
  const idLinks = await sitePaths('.nav-links a, footer a, a.wordmark')
  check('/id/ nav and footer links stay under /id/', idLinks.length > 0 && idLinks.every((h) => h.startsWith('/id/')), idLinks)
  const idWide = await evaluate(`document.documentElement.scrollWidth > innerWidth`)
  check('/id/ does not scroll sideways', !idWide, idWide)
  await evaluate(`[...document.querySelectorAll('.nav-links a')].find((a) => a.textContent === 'Layanan').click()`)
  const anchored = await until(`location.pathname === '/id/' && location.hash === '#services'`)
  check('a nav anchor on /id/ stays on /id/', anchored, await evaluate('location.href'))

  check('the language switch goes from /id/ to /', await follow('.lang-switch a[hreflang="en"]', '/'), await evaluate('location.pathname'))
  const enLang = await evaluate('document.documentElement.lang')
  const current = await evaluate(`document.querySelector('.lang-switch [aria-current]')?.textContent`)
  check('/ is English and its switch marks EN', enLang === 'en' && current === 'EN', { enLang, current })
  check('the language switch goes back to /id/', await follow('.lang-switch a[hreflang="id"]', '/id/'), await evaluate('location.pathname'))

  await open('/id/terms/')
  const idTerms = await text('h1')
  check('/id/terms/ shows Ketentuan layanan', idTerms === 'Ketentuan layanan', idTerms)
  check('the switch on /id/terms/ opens /terms/', await follow('.lang-switch a[hreflang="en"]', '/terms/'), await evaluate('location.pathname'))

  await open('/en/privacy/')
  const alias = { lang: await evaluate('document.documentElement.lang'), h1: await text('h1') }
  check('/en/privacy/ serves the English page', alias.lang === 'en' && alias.h1 === 'Privacy policy', alias)
  check('the switch on /en/privacy/ opens /id/privacy/', await follow('.lang-switch a[hreflang="id"]', '/id/privacy/'), await evaluate('location.pathname'))
  const idPrivacy = await text('h1')
  check('/id/privacy/ shows Kebijakan privasi', idPrivacy === 'Kebijakan privasi', idPrivacy)

  check('no errors in the console', errors.length === 0, errors)
  await send('Browser.close')
} finally {
  if (browser.exitCode === null) {
    const exited = new Promise((r) => browser.once('exit', r))
    browser.kill()
    await exited
  }
  for (const wait of [0, 1000]) {
    await sleep(wait)
    try {
      rmSync(profile, { recursive: true, force: true })
      break
    } catch {}
  }
}
process.exit(failed ? 1 : 0)
