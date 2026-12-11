import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.tsx'
import type { Page } from './pages'

export { locales } from './i18n'
export { pages, pathIn } from './pages'

/** Renders one page to HTML at build time. scripts/prerender.mjs writes each into dist/<path>/index.html. */
export function render(page: Page) {
  return renderToString(
    <StrictMode>
      <App page={page.id} locale={page.locale} />
    </StrictMode>,
  )
}
