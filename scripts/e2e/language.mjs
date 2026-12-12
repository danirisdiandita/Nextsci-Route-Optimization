#!/usr/bin/env node
// End-to-end test of the dashboard's language dropdown in a running app.
//   node scripts/e2e/language.mjs <url>
// Works on the dashboard sign-in screen. The website switches language by path, which scripts/e2e/website.mjs tests. Exits 1 if any check fails.
// Set CHROME to the browser binary if it is not in the default location.
import { spawn } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const [url] = process.argv.slice(2)
if (!url) {
  console.error('usage: node scripts/e2e/language.mjs <url>')
  process.exit(1)
}
const chrome =
  process.env.CHROME ??
  (process.platform === 'darwin' ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : 'google-chrome')
const profile = mkdtempSync(join(tmpdir(), 'language-'))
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
  ws.addEventListener('message', (e) => {
    const m = JSON.parse(e.data)
    pending.get(m.id)?.(m)
  })
  const send = (method, params = {}) =>
    new Promise((r) => {
      pending.set(++id, r)
      ws.send(JSON.stringify({ id, method, params }))
    })
  const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result.result.value
  const browserLanguage = (acceptLanguage) => send('Network.setUserAgentOverride', { userAgent: 'Mozilla/5.0 e2e', acceptLanguage })
  // Waits for the form to render. A cold dev server can take longer than any fixed sleep.
  const open = async () => {
    await send('Page.navigate', { url })
    await sleep(300)
    for (const end = Date.now() + 15000; Date.now() < end && !(await evaluate(`!!document.querySelector('button[type="submit"]')`)); ) await sleep(100)
  }
  // Presses like a mouse, since the dropdown opens on pointer events rather than a synthetic click().
  const press = async (selector) => {
    const box = await evaluate(`(() => { const r = document.querySelector('${selector}')?.getBoundingClientRect(); return r && { x: r.x + r.width / 2, y: r.y + r.height / 2 } })()`)
    if (!box) throw new Error(`nothing matches ${selector}`)
    for (const type of ['mouseMoved', 'mousePressed', 'mouseReleased']) await send('Input.dispatchMouseEvent', { type, ...box, button: 'left', clickCount: 1 })
    await sleep(250)
  }
  const options = () =>
    evaluate(`JSON.stringify([...document.querySelectorAll('[role="option"]')].map((o) => ({
      lang: o.getAttribute('lang'), name: o.textContent.trim(), flag: o.querySelector('img')?.naturalWidth > 0,
    })))`).then(JSON.parse)
  const choose = async (locale) => {
    await press('[data-slot="select-trigger"]')
    await press(`[role="option"][lang="${locale}"]`)
  }
  const state = () =>
    evaluate(`JSON.stringify({
      lang: document.documentElement.lang,
      submit: document.querySelector('button[type="submit"]')?.textContent.trim() ?? null,
      saved: JSON.parse(localStorage.getItem('nextsci.locale'))?.state?.locale ?? null,
      shown: document.querySelector('[data-slot="select-trigger"] [lang]')?.getAttribute('lang') ?? null,
      flag: document.querySelector('[data-slot="select-trigger"] img')?.naturalWidth > 0,
    })`).then(JSON.parse)
  const check = async (name, want) => {
    const got = await state()
    const bad = Object.entries(want).filter(([k, v]) => JSON.stringify(got[k]) !== JSON.stringify(v))
    if (bad.length) failed++
    console.log(`${bad.length ? 'FAIL' : 'ok  '} ${name}${bad.length ? `  got ${JSON.stringify(got)}` : ''}`)
  }

  await send('Page.enable')
  await send('Network.enable')
  await browserLanguage('id-ID,id;q=0.9')
  await open()
  const indonesian = await state()
  await check('an Indonesian browser opens in Indonesian, and nothing is saved until the user picks', { lang: 'id', saved: null, shown: 'id', flag: true })
  await press('[data-slot="select-trigger"]')
  const listed = await options()
  const wantListed = [{ lang: 'en', name: 'English', flag: true }, { lang: 'id', name: 'Bahasa Indonesia', flag: true }]
  if (JSON.stringify(listed) !== JSON.stringify(wantListed)) failed++
  console.log(`${JSON.stringify(listed) === JSON.stringify(wantListed) ? 'ok  ' : 'FAIL'} the dropdown lists each language with its flag  got ${JSON.stringify(listed)}`)
  await press('[role="option"][lang="en"]')
  await check('choosing English switches the page', { lang: 'en', saved: 'en', shown: 'en' })
  const english = await state()
  if (english.submit === indonesian.submit) {
    failed++
    console.log(`FAIL the sign-in button changed language  got ${JSON.stringify(english.submit)} both times`)
  } else console.log(`ok   the sign-in button changed language  ${JSON.stringify(indonesian.submit)} → ${JSON.stringify(english.submit)}`)
  await open()
  await check('the English choice survives a reload in an Indonesian browser', { lang: 'en', submit: english.submit, shown: 'en' })
  await choose('id')
  await check('choosing Indonesian switches back', { lang: 'id', saved: 'id', submit: indonesian.submit })
  await evaluate(`localStorage.removeItem('nextsci.locale')`)
  await browserLanguage('ja-JP,ja;q=0.9')
  await open()
  await check('a browser in another language opens in English', { lang: 'en', submit: english.submit, shown: 'en' })
  await evaluate(`localStorage.setItem('nextsci.locale', '{"state":{"locale":"fr"},"version":0}')`)
  await open()
  await check('an invalid saved value falls back to the browser language', { lang: 'en', shown: 'en' })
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
