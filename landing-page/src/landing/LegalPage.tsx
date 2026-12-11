import './legal.css'
import type { LegalDoc } from './legal'

export default function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <main className="gut legal">
      <article className="legal-inner">
        <span className="mono-tag">Legal</span>
        <h1 className="display-l">{doc.title}</h1>
        <p className="caption legal-updated">Last updated {doc.updated}</p>
        <p className="body-l">{doc.intro}</p>
        {doc.sections.map((s) => (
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
