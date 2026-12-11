/** Geometry for the hero's animated scenes, in a 700 × 520 viewBox. Every value is deterministic,
 * so the prerendered HTML and the hydrated page draw the same shapes. */

export type SceneId = 'routing' | 'forecast' | 'hexagons'

export type Point = readonly [number, number]

export const VIEW = { width: 700, height: 520 }

const pathOf = (points: readonly Point[]) => points.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ')

const round = (n: number) => Math.round(n * 10) / 10

// Routing: four vehicles leave one depot, visit their stops, and come back.

export const depot: Point = [350, 280]

const loops: Point[][] = [
  [[280, 190], [200, 120], [110, 170], [150, 260]],
  [[440, 170], [560, 110], [650, 190], [560, 250]],
  [[260, 360], [150, 410], [200, 480], [320, 450]],
  [[470, 360], [600, 380], [640, 470], [480, 480]],
]

export type Route = { d: string; stops: Point[]; xs: number[]; ys: number[]; times: number[] }

/** A vehicle's keyframes along its loop, timed by distance so it moves at a constant speed. */
function keyframes(points: Point[]) {
  const lengths = points.slice(1).map((p, i) => Math.hypot(p[0] - points[i][0], p[1] - points[i][1]))
  const total = lengths.reduce((a, b) => a + b, 0)
  let run = 0
  const times = [0, ...lengths.map((l) => round(((run += l) / total) * 1000) / 1000)]
  return { xs: points.map((p) => p[0]), ys: points.map((p) => p[1]), times }
}

export const routes: Route[] = loops.map((stops) => {
  const loop = [depot, ...stops, depot]
  return { d: pathOf(loop), stops, ...keyframes(loop) }
})

// Forecasting: a demand history up to today, then a forecast with a widening confidence band.

export const today = 420

const demand = (x: number) => 330 - 55 * Math.sin(x / 48) - 0.16 * (x - 40) + 12 * Math.sin(x * 1.7)

const sample = (from: number, to: number, step: number) =>
  Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, i) => from + i * step)

const smooth = (x: number) => 330 - 55 * Math.sin(x / 48) - 0.16 * (x - 40)

export const history = pathOf(sample(40, today, 20).map((x) => [x, round(demand(x))]))

const ahead = sample(today, 660, 20)

export const forecast = pathOf(ahead.map((x) => [x, round(smooth(x))]))

const spread = (x: number) => 8 + (x - today) * 0.28

export const band =
  pathOf([...ahead.map((x): Point => [x, round(smooth(x) - spread(x))]), ...[...ahead].reverse().map((x): Point => [x, round(smooth(x) + spread(x))])]) + ' Z'

// Hexagons: demand per cell on a pointy-top hex grid, brightest where orders cluster.

const R = 30
const W = Math.sqrt(3) * R

export type Hex = { id: string; points: string; demand: number; delay: number }

const corner = (cx: number, cy: number, i: number) => {
  const a = (Math.PI / 180) * (60 * i - 30)
  return `${round(cx + (R - 1.5) * Math.cos(a))},${round(cy + (R - 1.5) * Math.sin(a))}`
}

const heat = (x: number, y: number) =>
  Math.exp(-((x - 230) ** 2 + (y - 200) ** 2) / 14000) + 0.8 * Math.exp(-((x - 520) ** 2 + (y - 330) ** 2) / 11000) + 0.12

export const hexes: Hex[] = sample(0, 11, 1).flatMap((row) =>
  sample(0, 13, 1).map((col) => {
    const cx = 30 + col * W + (row % 2 ? W / 2 : 0)
    const cy = 30 + row * R * 1.5
    return {
      id: `${row}-${col}`,
      points: sample(0, 5, 1).map((i) => corner(cx, cy, i)).join(' '),
      demand: round(Math.min(1, heat(cx, cy)) * 100) / 100,
      delay: round(Math.hypot(cx - VIEW.width / 2, cy - VIEW.height / 2) / 900 * 100) / 100,
    }
  }),
)

/** The hottest cells pulse after the grid fills in. */
export const hotThreshold = 0.75
