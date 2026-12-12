import { useRef } from 'react'
import { useDismiss } from '../hooks/useDismiss'
import { useLocalePreference } from '../hooks/useLocalePreference'
import { flagSrc, type Locale, localeHref, localeNames, locales } from '../i18n'
import { type PageId, pathIn } from '../pages'
import { content } from './content'

export function Announcement({ locale }: { locale: Locale }) {
  const { announcement } = content[locale]
  return (
    <div className="announcement">
      {announcement.text} <a href={announcement.link.href}>{announcement.link.label}</a>
    </div>
  )
}

function LanguageMenu({ locale, page }: { locale: Locale; page: PageId }) {
  const ref = useRef<HTMLDetailsElement>(null)
  useDismiss(ref)
  const { setLocale } = useLocalePreference()
  return (
    <nav className="lang-menu" aria-label={content[locale].nav.language}>
      <details ref={ref}>
        <summary>
          <img className="flag" src={flagSrc(locale)} width={16} height={12} alt="" />
          {locale.toUpperCase()}
        </summary>
        <ul>
          {locales.map((l) => (
            <li key={l}>
              <a href={pathIn(page, l)} hrefLang={l} lang={l} aria-current={l === locale ? 'page' : undefined} onClick={() => setLocale(l)}>
                <img className="flag" src={flagSrc(l)} width={16} height={12} alt="" />
                {localeNames[l]}
              </a>
            </li>
          ))}
        </ul>
      </details>
    </nav>
  )
}

/** "media" sits over a dark hero with white text. "light" sits on the white page. */
export function Nav({ tone, locale, page }: { tone: 'media' | 'light'; locale: Locale; page: PageId }) {
  const { nav, contact } = content[locale]
  return (
    <header className={`gut nav nav-${tone}`}>
      <div className="nav-left">
        <a href={localeHref(locale, '/#top')} className="wordmark">
          <img src={tone === 'media' ? '/wordmark-light.svg' : '/wordmark.svg'} width={115} height={24} alt="Nextsci" />
        </a>
        <nav className="nav-links" aria-label={nav.label}>
          {nav.links.map((n) => (
            <a key={n.href} href={localeHref(locale, n.href)}>
              {n.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="nav-right">
        <LanguageMenu locale={locale} page={page} />
        <a className="btn btn-sm btn-signal" href={contact.href}>
          {contact.label}
        </a>
      </div>
    </header>
  )
}

export function Footer({ locale }: { locale: Locale }) {
  const { footer, contact } = content[locale]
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
            <img src="/wordmark.svg" width={106} height={22} alt="Nextsci" />
          </p>
          <p className="footer-tagline">{footer.tagline}</p>
        </div>
        {footer.columns.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h2 className="mono-tag footer-heading">{c.title}</h2>
            <ul>
              {c.links.map((l) => (
                <li key={l.label}>
                  <a href={localeHref(locale, l.href)}>{l.label}</a>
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
