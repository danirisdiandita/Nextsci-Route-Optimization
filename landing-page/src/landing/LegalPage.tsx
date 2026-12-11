import type { Locale } from '../i18n'
import './legal.css'
import { legal } from './legal'

export default function LegalPage({ locale, doc }: { locale: Locale; doc: 'terms' | 'privacy' }) {
  const { tag, updatedLabel, [doc]: page } = legal[locale]
  return (
    <main className="gut legal">
      <article className="legal-inner">
        <span className="mono-tag">{tag}</span>
        <h1 className="display-l">{page.title}</h1>
        <p className="caption legal-updated">
          {updatedLabel} {page.updated}
        </p>
        <p className="body-l">{page.intro}</p>
        {page.sections.map((s) => (
          <section key={s.heading}>
            <h2 className="heading-xs">{s.heading}</h2>
            {s.body.map((b) => (
              <p key={b}>{b}</p>
            ))}
            {s.list && (
              <ul>
                {s.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </article>
    </main>
  )
}
