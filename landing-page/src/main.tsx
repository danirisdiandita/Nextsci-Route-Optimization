import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './site.css'
import App from './App.tsx'
import { pageFromPath } from './pages'

const root = document.getElementById('root')!
const { page, locale } = pageFromPath(location.pathname)
const app = (
  <StrictMode>
    <App page={page} locale={locale} />
  </StrictMode>
)

// The production build ships prerendered HTML to hydrate. The dev server serves an empty root and index.html's English <html lang>.
if (root.firstElementChild) hydrateRoot(root, app)
else {
  document.documentElement.lang = locale
  createRoot(root).render(app)
}
