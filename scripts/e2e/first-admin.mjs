// Drives the dashboard's first visit on a server with no admin, in Chrome over the DevTools protocol.
// Run it through scripts/e2e-dashboard.sh, before any other script, while the database has no users.
//   node scripts/e2e/first-admin.mjs <chrome-debug-port> <dashboard-url> <screenshot-dir> <email> <password>
// Creates the master admin with <email> and <password>, which the later scripts sign in with.
// Set COLOR_SCHEME=light or COLOR_SCHEME=dark to emulate the OS theme, so the screenshots show that theme.
import { writeFileSync } from 'node:fs'

const [port, base, out, email, password] = process.argv.slice(2)
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

// Opens a browser tab and returns helpers that drive it.
async function openTab() {
  const target = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json()
  const ws = new WebSocket(target.webSocketDebuggerUrl)
  await new Promise((r) => ws.addEventListener('open', r, { once: true }))
  let id = 0
  const pending = new Map()
  ws.addEventListener('message', (e) => {
    const m = JSON.parse(e.data)
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id) }
  })
  const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })) })
  const js = async (expr) => (await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result?.result?.value
  // Polls until an expression is truthy. The server's response time varies, so fixed sleeps race it.
  const until = async (expr, ms = 10000) => {
    for (const end = Date.now() + ms; Date.now() < end; await sleep(100)) if (await js(`!!(${expr})`)) return true
    return false
  }
  await send('Page.enable'); await send('Runtime.enable')
  if (process.env.COLOR_SCHEME) await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: process.env.COLOR_SCHEME }] })
  const tab = {
    send, js, until,
    viewport: (width, height, phone = false) => send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: phone ? 2 : 1, mobile: phone }),
    // Waits until the guards settle on a form or the signed-in shell.
    go: async (path) => { await send('Page.navigate', { url: `${base}${path}` }); await sleep(300); await until('document.querySelector("form, [data-slot=sidebar-wrapper]")') },
    url: () => js('location.pathname + location.search'),
    atUrl: (path) => until(`location.pathname + location.search === ${JSON.stringify(path)}`),
    // Waits until the page shows a heading, since the address bar changes before the new screen renders.
    showing: (heading) => until(`document.querySelector("h1, h2")?.textContent === ${JSON.stringify(heading)}`),
    heading: () => js('document.querySelector("h1, h2")?.textContent'),
    alert: () => js('document.querySelector("[role=alert]")?.textContent'),
    create: (pw, confirm = pw) => js(`(() => { const f = document.querySelector('form'); f.email.value = ${JSON.stringify(email)}; f.password.value = ${JSON.stringify(pw)}; f.confirm.value = ${JSON.stringify(confirm)}; f.requestSubmit(); return true })()`),
    shot: async (name) => { const r = await send('Page.captureScreenshot', { format: 'png' }); writeFileSync(`${out}/${name}.png`, Buffer.from(r.result.data, 'base64')) },
    // Clicks the element an expression returns with real mouse events.
    click: async (expr) => {
      const at = await js(`(() => { const r = (${expr})?.getBoundingClientRect(); return r && { x: r.x + r.width / 2, y: r.y + r.height / 2 } })()`)
      if (!at) return
      await send('Input.dispatchMouseEvent', { type: 'mouseMoved', ...at })
      for (const type of ['mousePressed', 'mouseReleased']) await send('Input.dispatchMouseEvent', { type, ...at, button: 'left', clickCount: 1 })
    },
    close: async () => { ws.close(); await fetch(`http://127.0.0.1:${port}/json/close/${target.id}`) },
  }
  await tab.viewport(1280, 800)
  return tab
}

let failed = 0
const check = (label, cond, detail) => {
  if (!cond) failed++
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${label}${cond || !detail ? '' : `  [${detail}]`}`)
}
const CREATE = 'Create the master admin'
const SIGN_IN = 'Sign in to Next Router'

const page = await openTab()
await page.go('')
await page.js('localStorage.clear(), true')

for (const path of ['', 'sign-in', 'drivers']) {
  await page.go(path); await page.showing(CREATE)
  check(`/${path} on a server with no admin opens create-admin`, (await page.url()) === '/create-admin' && (await page.heading()) === CREATE, `${await page.url()} ${await page.heading()}`)
}
check('create-admin has its own document title', (await page.js('document.title')) === 'Create the master admin · Next Router', await page.js('document.title'))
await page.shot('dash-create-admin')

await page.viewport(390, 844, true); await sleep(400)
check('create-admin has no horizontal scroll at 390px', !(await page.js('document.documentElement.scrollWidth > innerWidth')))
await page.shot('dash-create-admin-phone')
await page.viewport(1280, 800); await sleep(400)

await page.create(password, `${password}-typo`); await page.until('document.querySelector("[role=alert]")')
check('a confirmation that does not match shows an error', (await page.alert()) === 'The passwords do not match.', await page.alert())

await page.create('short'); await page.until('document.querySelector("[role=alert]")?.textContent.includes("too short")')
check('a password the server refuses shows its reason', (await page.alert())?.includes('This password is too short.'), await page.alert())
check('a refused password leaves the form on create-admin', (await page.url()) === '/create-admin', await page.url())
await page.shot('dash-create-admin-error')

// A second visitor opens create-admin before the first one finishes.
const late = await openTab()
await late.go('create-admin')
check('a second visitor also sees create-admin', (await late.heading()) === CREATE, await late.heading())

await page.create(password); await page.until('document.querySelector("[data-slot=sidebar-wrapper]")'); await page.atUrl('/onboarding')
check('creating the admin signs in and opens the dashboard', (await page.url()) === '/onboarding' && (await page.js(`document.body.innerText.includes(${JSON.stringify(email)})`)), await page.url())

await late.create(password); await late.showing(SIGN_IN)
check('the second visitor is sent to sign-in instead', (await late.url()) === '/sign-in' && (await late.heading()) === SIGN_IN, `${await late.url()} ${await late.heading()}`)
const status = await late.js(`fetch('/api/v1/auth/first-admin/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: 'late@example.com', password: ${JSON.stringify(password)} }) }).then((r) => r.status)`)
check('the server refuses a second admin', status === 409, status)
// A background tab pauses animation frames, which the account menu waits for.
await late.close(); await page.send('Page.bringToFront')

await page.go('create-admin'); await page.atUrl('/onboarding')
check('signed in, /create-admin goes to the start screen', (await page.url()) === '/onboarding', await page.url())

await page.click('document.querySelector("[data-slot=sidebar-footer] [data-sidebar=menu-button]")'); await sleep(400)
await page.click(`[...document.querySelectorAll('[role=menuitem]')].find((i) => i.textContent.trim() === 'Sign out')`); await page.showing(SIGN_IN)
check('signing out opens sign-in, not create-admin', (await page.url()) === '/sign-in' && (await page.heading()) === SIGN_IN, `${await page.url()} ${await page.heading()}`)
await page.go('create-admin'); await page.showing(SIGN_IN)
check('once an admin exists, /create-admin goes to sign-in', (await page.url()) === '/sign-in' && (await page.heading()) === SIGN_IN, `${await page.url()} ${await page.heading()}`)

await page.close()
process.exit(failed ? 1 : 0)
