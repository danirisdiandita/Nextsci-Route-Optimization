import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { useId, useRef, useState } from 'react'
import { HeroScene } from './HeroScene'
import './landing.css'
import type { Locale } from '../i18n'
import { Nav } from './Site'
import { content } from './content'

function Chevron({ dir }: { dir: 'left' | 'right' }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" strokeWidth="1.6" aria-hidden="true">
      <path d={dir === 'left' ? 'M15 6l-6 6 6 6' : 'M9 6l6 6-6 6'} />
    </svg>
  )
}

const rise = (i: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const, delay: 0.1 + i * 0.06 },
})

const index = (i: number) => String(i + 1).padStart(2, '0')

function Hero({ locale }: { locale: Locale }) {
  const { hero, contact } = content[locale]
  return (
    <MotionConfig reducedMotion="user">
      <section className="hero ink-grid" id="top">
        <HeroScene locale={locale} />
        <Nav tone="media" locale={locale} page="home" />
        <div className="gut hero-copy">
          <motion.h1 className="display-xl" {...rise(0)}>
            {hero.title[0]}
            <br />
            <span className="hero-accent">{hero.title[1]}</span>
          </motion.h1>
          <motion.p className="body-l hero-lead" {...rise(1)}>
            {hero.lead}
          </motion.p>
          <motion.div className="actions" {...rise(2)}>
            <a className="btn btn-signal" href={contact.href}>
              {contact.label}
            </a>
            <a className="btn btn-ghost-light" href={hero.secondary.href}>
              {hero.secondary.label}
            </a>
          </motion.div>
        </div>
        <ul className="gut hero-capabilities" aria-label={hero.capabilitiesLabel}>
          {hero.capabilities.map((c, i) => (
            <motion.li key={c} {...rise(3 + i)}>
              {c}
            </motion.li>
          ))}
        </ul>
      </section>
    </MotionConfig>
  )
}

function Work({ locale }: { locale: Locale }) {
  const { work } = content[locale]
  const rail = useRef<HTMLDivElement>(null)
  const scroll = (dir: 1 | -1) => {
    const el = rail.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: dir * (320 + 12), behavior: reduce ? 'auto' : 'smooth' })
  }
  return (
    <section className="gut section work" id="work">
      <div className="section-head">
        <h2 className="display-m">{work.title}</h2>
        <div className="rail-controls">
          <button type="button" className="rail-btn" aria-label={work.previous} onClick={() => scroll(-1)}>
            <Chevron dir="left" />
          </button>
          <button type="button" className="rail-btn" aria-label={work.next} onClick={() => scroll(1)}>
            <Chevron dir="right" />
          </button>
        </div>
      </div>
      <div className="rail" ref={rail}>
        {work.cards.map((c, i) => {
          const body = (
            <>
              <div className="card-top">
                <span className="mono-tag signal-tag">{index(i)}</span>
                <span className="mono-tag card-tag">{c.tag}</span>
              </div>
              <div>
                <h3 className="display-s">{c.title}</h3>
                <p className="body-s card-body">{c.body}</p>
              </div>
            </>
          )
          return 'href' in c ? (
            <a key={c.title} className="story-card" href={c.href}>
              {body}
            </a>
          ) : (
            <article key={c.title} className="story-card">
              {body}
            </article>
          )
        })}
      </div>
    </section>
  )
}

function Approach({ locale }: { locale: Locale }) {
  const { approach } = content[locale]
  return (
    <section className="gut approach ink-grid" id="approach">
      <div className="approach-copy">
        <span className="mono-tag signal-tag">{approach.tag}</span>
        <h2 className="display-m">{approach.title}</h2>
        <p className="approach-body">{approach.body}</p>
        <a className="btn btn-signal" href={approach.cta.href}>
          {approach.cta.label}
        </a>
      </div>
      <ol className="stack" aria-label={approach.layersLabel}>
        {approach.layers.map((l, i) => (
          <li key={l.name} className={l.name === approach.active ? 'layer is-active' : 'layer'}>
            <span className="mono-tag layer-index">L{approach.layers.length - i}</span>
            <span className="layer-name">{l.name}</span>
            <span className="layer-note">{l.note}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Services({ locale }: { locale: Locale }) {
  const { delivery, strategy } = content[locale].services
  return (
    <section className="gut services" id="services">
      <div className="two-up">
        <div className="panel panel-dark">
          <span className="mono-tag signal-tag">{delivery.tag}</span>
          <h2 className="display-panel">{delivery.title}</h2>
          <p className="panel-body">{delivery.body}</p>
          <ol className="steps">
            {delivery.steps.map((s) => (
              <li key={s.n}>
                <span className="mono-tag">{s.n}</span>
                <span className="step-title">{s.title}</span>
                <span className="body-s">{s.body}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="panel panel-light">
          <span className="mono-tag signal-tag">{strategy.tag}</span>
          <h2 className="display-panel">{strategy.title}</h2>
          <p className="panel-body">{strategy.body}</p>
          <ul className="offers">
            {strategy.offers.map((o) => (
              <li key={o.title}>
                <p className="step-title">{o.title}</p>
                <p className="offer-body">{o.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Industries({ locale }: { locale: Locale }) {
  const { industries } = content[locale]
  const [selected, setSelected] = useState(0)
  const active = industries.list[selected]
  const panelId = useId()
  return (
    <section className="gut section industries" id="industries">
      <h2 className="display-m">
        {industries.title[0]}
        <br />
        {industries.title[1]}
      </h2>
      <div className="segmented" role="group" aria-label={industries.tabsLabel}>
        {industries.list.map((t, i) => (
          <button
            key={t.name}
            type="button"
            aria-pressed={i === selected}
            aria-controls={panelId}
            onClick={() => setSelected(i)}
          >
            {t.name}
          </button>
        ))}
      </div>
      <div className="industry-panel ink-grid" id={panelId} aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.name}
            className="industry-content"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mono-tag signal-tag">{active.tag}</p>
            <h3 className="display-xl">{active.name}</h3>
            <p className="body-l industry-line">{active.line}</p>
            <a className="btn btn-signal" href={industries.cta.href}>
              {industries.cta.label}
            </a>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

function OpenSource({ locale }: { locale: Locale }) {
  const { openSource } = content[locale]
  return (
    <section className="gut open-source" id="open-source">
      <div className="open-source-grid">
        <div className="open-source-copy">
          <span className="mono-tag signal-tag">{openSource.tag}</span>
          <h2 className="display-m">{openSource.title}</h2>
          <p className="body-l muted">{openSource.body}</p>
          <div className="actions">
            <a className="btn btn-ink" href={openSource.primary.href}>
              {openSource.primary.label}
            </a>
            <a className="btn btn-ghost-dark" href={openSource.secondary.href}>
              {openSource.secondary.label}
            </a>
          </div>
        </div>
        <pre className="terminal">
          {openSource.commands.map((c) => `$ ${c}\n`).join('')}
          {'\n'}
          <span className="terminal-comment">{openSource.comment}</span>
        </pre>
      </div>
    </section>
  )
}

export default function Landing({ locale }: { locale: Locale }) {
  return (
    <main>
      <Hero locale={locale} />
      <Work locale={locale} />
      <Approach locale={locale} />
      <Services locale={locale} />
      <Industries locale={locale} />
      <OpenSource locale={locale} />
    </main>
  )
}
