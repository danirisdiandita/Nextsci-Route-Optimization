import type { ReactNode } from 'react'
import Landing from './landing/Landing'
import LegalPage from './landing/LegalPage'
import { Announcement, Footer, Nav } from './landing/Site'
import { privacy, terms } from './landing/legal'
import type { PageId } from './pages'

const body: Record<PageId, ReactNode> = {
  home: <Landing />,
  terms: (
    <>
      <Nav tone="light" />
      <LegalPage doc={terms} />
    </>
  ),
  privacy: (
    <>
      <Nav tone="light" />
      <LegalPage doc={privacy} />
    </>
  ),
}

export default function App({ page }: { page: PageId }) {
  return (
    <>
      <Announcement />
      {body[page]}
      <Footer />
    </>
  )
}
