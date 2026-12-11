import type { ReactNode } from 'react'
import type { Locale } from './i18n'
import Landing from './landing/Landing'
import LegalPage from './landing/LegalPage'
import { Announcement, Footer, Nav } from './landing/Site'
import type { PageId } from './pages'

const body: Record<PageId, (locale: Locale) => ReactNode> = {
  home: (locale) => <Landing locale={locale} />,
  terms: (locale) => (
    <>
      <Nav tone="light" locale={locale} page="terms" />
      <LegalPage locale={locale} doc="terms" />
    </>
  ),
  privacy: (locale) => (
    <>
      <Nav tone="light" locale={locale} page="privacy" />
      <LegalPage locale={locale} doc="privacy" />
    </>
  ),
}

export default function App({ page, locale }: { page: PageId; locale: Locale }) {
  return (
    <>
      <Announcement locale={locale} />
      {body[page](locale)}
      <Footer locale={locale} />
    </>
  )
}
