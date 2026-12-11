import { announcement, contact, footer, nav } from './content'

export function Announcement() {
  return (
    <div className="announcement">
      {announcement.text} <a href={announcement.link.href}>{announcement.link.label}</a>
    </div>
  )
}

/** "media" sits over a dark hero with white text. "light" sits on the white page. */
export function Nav({ tone }: { tone: 'media' | 'light' }) {
  return (
    <header className={`gut nav nav-${tone}`}>
      <div className="nav-left">
        <a href="/#top" className="wordmark">
          <img src="/favicon.svg" width={26} height={26} alt="" />
          nextsci
        </a>
        <nav className="nav-links" aria-label="Sections">
          {nav.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
      </div>
      <a className="btn btn-sm btn-signal" href={contact.href}>
        {contact.label}
      </a>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="gut footer">
      <div className="footer-cta">
        <h2 className="display-m">{footer.title}</h2>
        <a className="btn btn-signal" href={contact.href}>
          {contact.label}
        </a>
      </div>
      <div className="footer-grid">
        <div>
          <p className="wordmark footer-wordmark">
            <img src="/favicon.svg" width={22} height={22} alt="" />
            nextsci
          </p>
          <p className="footer-tagline">{footer.tagline}</p>
        </div>
        {footer.columns.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h2 className="mono-tag footer-heading">{c.title}</h2>
            <ul>
              {c.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <p className="caption footer-note">{footer.note}</p>
    </footer>
  )
}
