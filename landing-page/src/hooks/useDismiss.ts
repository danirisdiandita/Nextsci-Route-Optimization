import { type RefObject, useEffect } from 'react'

/** Closes an open <details> when the visitor presses outside it or presses Escape. Without JavaScript it still opens and closes. */
export function useDismiss(ref: RefObject<HTMLDetailsElement | null>) {
  useEffect(() => {
    const close = (e: PointerEvent | KeyboardEvent) => {
      const details = ref.current
      if (!details?.open) return
      if (e instanceof KeyboardEvent) {
        if (e.key !== 'Escape') return
        details.open = false
        details.querySelector('summary')?.focus()
      } else if (!details.contains(e.target as Node)) details.open = false
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', close)
    }
  }, [ref])
}
