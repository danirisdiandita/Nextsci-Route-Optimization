import { AnimatePresence, type Transition, motion, useReducedMotion } from 'motion/react'
import { type ReactNode, useId } from 'react'
import { useAutoAdvance } from '../hooks/useAutoAdvance'
import type { Locale } from '../i18n'
import { content } from './content'
import { type SceneId, VIEW, band, depot, forecast, hexes, history, hotThreshold, routes, today } from './heroScenes'

const SCENE_MS = 6500
const ease = [0.22, 1, 0.36, 1] as const

type Timing = (t: Transition) => Transition

type SceneProps = { timing: Timing; labels: { today: string; forecast: string } }

function Routing({ timing }: SceneProps) {
  return (
    <>
      {routes.flatMap((r, ri) =>
        r.stops.map(([x, y], si) => (
          <motion.rect
            key={`${ri}-${si}`}
            className="scene-stop"
            x={x - 4}
            y={y - 4}
            width="8"
            height="8"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={timing({ duration: 0.4, ease, delay: 0.05 * (ri * 4 + si) })}
          />
        )),
      )}
      {routes.map((r, ri) => (
        <motion.path
          key={r.d}
          className={`scene-route scene-route-${ri}`}
          d={r.d}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={timing({ duration: 1.3, ease, delay: 0.8 + ri * 0.25 })}
        />
      ))}
      <rect className="scene-depot" x={depot[0] - 8} y={depot[1] - 8} width="16" height="16" />
      {routes.map((r, ri) => (
          <motion.circle
            key={`v-${r.d}`}
            className="scene-vehicle"
            r="5"
            cx={depot[0]}
            cy={depot[1]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, cx: r.xs, cy: r.ys }}
            transition={{
              opacity: { delay: 2.2 + ri * 0.3, duration: 0.3 },
              default: { duration: 6, times: r.times, ease: 'linear', repeat: Infinity, delay: 2.2 + ri * 0.3 },
            }}
          />
        ))}
    </>
  )
}

function Forecast({ timing, labels }: SceneProps) {
  const clip = useId()
  return (
    <>
      {[140, 240, 340, 440].map((y) => (
        <line key={y} className="scene-grid" x1="40" x2="660" y1={y} y2={y} />
      ))}
      <motion.path
        className="scene-history"
        d={history}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={timing({ duration: 1.8, ease })}
      />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={timing({ delay: 1.5, duration: 0.4 })}>
        <line className="scene-today" x1={today} x2={today} y1="90" y2="470" />
        <text className="scene-label" x={today + 10} y="104">
          {labels.today}
        </text>
        <text className="scene-label" x="660" y="104" textAnchor="end">
          {labels.forecast}
        </text>
      </motion.g>
      <clipPath id={clip}>
        <motion.rect
          x={today}
          y="0"
          height={VIEW.height}
          initial={{ width: 0 }}
          animate={{ width: 260 }}
          transition={timing({ duration: 1.6, ease, delay: 1.8 })}
        />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        <path className="scene-band" d={band} />
        <path className="scene-forecast" d={forecast} />
      </g>
    </>
  )
}

function Hexagons({ timing }: SceneProps) {
  return (
    <>
      {hexes.map((h) => (
        <motion.polygon
          key={h.id}
          className="scene-hex"
          points={h.points}
          style={{ fillOpacity: 0.03 + h.demand * 0.4 }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={timing({ duration: 0.5, ease, delay: h.delay })}
        />
      ))}
      {hexes
          .filter((h) => h.demand >= hotThreshold)
          .map((h, i) => (
            <motion.polygon
              key={`hot-${h.id}`}
              className="scene-hex-hot"
              points={h.points}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.9, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, delay: 1.4 + (i % 5) * 0.35, ease: 'easeInOut' }}
            />
          ))}
    </>
  )
}

const scenes: Record<SceneId, (p: SceneProps) => ReactNode> = {
  routing: Routing,
  forecast: Forecast,
  hexagons: Hexagons,
}

/** The hero's animated picture: routing, forecasting, and a hex demand map, in turn.
 * The markup never depends on reduced motion, because the server cannot know it and hydration must match.
 * landing.css hides the looping parts under prefers-reduced-motion instead. */
export function HeroScene({ locale }: { locale: Locale }) {
  const { hero } = content[locale]
  const reduce = useReducedMotion() ?? false
  const { index, run, select } = useAutoAdvance(hero.scenes.length, SCENE_MS, !reduce)
  const active = hero.scenes[index]
  const Scene = scenes[active.id]
  const timing: Timing = (t) => (reduce ? { duration: 0 } : t)
  return (
    <>
      <div className="hero-art" aria-hidden="true">
        <AnimatePresence mode="wait">
          <motion.svg
            key={active.id}
            className="hero-scene"
            viewBox={`0 0 ${VIEW.width} ${VIEW.height}`}
            fill="none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={timing({ duration: 0.45 })}
          >
            <Scene timing={timing} labels={hero} />
          </motion.svg>
        </AnimatePresence>
      </div>
      <div className="hero-nodes" role="group" aria-label={hero.scenesLabel}>
        {hero.scenes.map((s, i) => (
          <button key={s.id} type="button" className="hero-node" aria-pressed={i === index} onClick={() => select(i)}>
            {s.label}
            {i === index && (
              <motion.span
                key={run}
                className="hero-node-progress"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: SCENE_MS / 1000, ease: 'linear' }}
              />
            )}
          </button>
        ))}
      </div>
    </>
  )
}
