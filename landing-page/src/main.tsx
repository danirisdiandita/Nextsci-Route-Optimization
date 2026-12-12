import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './site.css'
import App from './App.tsx'
import { useLocalePreference } from './hooks/useLocalePreference'
import { pageFromPath, pathIn } from './pages'

const root = document.getElementById('root')!
const { page, locale, chosen } = pageFromPath(location.pathname)
const saved = useLocalePreference.getState().locale
const app = (
  <StrictMode>
    <App page={page} locale={locale} />
  </StrictMode>
)

// An unprefixed path is English only by default, so it sends a visitor who picked another language to that language.
// /en/ and /id/ paths name their language and never redirect.
if (!chosen && saved && saved !== locale) location.replace(pathIn(page, saved) + location.search + location.hash)
// The production build ships prerendered HTML to hydrate. The dev server serves an empty root and index.html's English <html lang>.
else if (root.firstElementChild) hydrateRoot(root, app)
else {
  document.documentElement.lang = locale
  createRoot(root).render(app)
}
