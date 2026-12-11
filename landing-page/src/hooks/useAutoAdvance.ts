import { useEffect, useState } from 'react'

/** Steps through `count` items every `ms`. Choosing an item restarts the wait. `run` is the key of the current wait. */
export function useAutoAdvance(count: number, ms: number, enabled: boolean) {
  const [state, setState] = useState({ index: 0, run: 0 })
  useEffect(() => {
    if (!enabled) return
    const timer = setTimeout(() => setState((s) => ({ index: (s.index + 1) % count, run: s.run + 1 })), ms)
    return () => clearTimeout(timer)
  }, [state, count, ms, enabled])
  const select = (index: number) => setState((s) => ({ index, run: s.run + 1 }))
  return { ...state, select }
}
