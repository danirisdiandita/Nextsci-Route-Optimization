import type { Workspace } from '../api/types.ts'

export type SetupKey = keyof Workspace['setup']

/** The four setup steps in order. The checklist lists them, and each step's screen sends the dispatcher to the next. */
export const setupSteps = [
  { key: 'depot', to: '/depots/new' },
  { key: 'drivers', to: '/drivers' },
  { key: 'stops', to: '/stops/import' },
  { key: 'plan', to: '/routes/new' },
] as const satisfies readonly { key: SetupKey; to: string }[]

export type SetupStep = (typeof setupSteps)[number]

/** The first step not done yet, or null when setup is done. */
export function nextSetupStep(setup: Workspace['setup']): SetupStep | null {
  return setupSteps.find((s) => !setup[s.key]) ?? null
}
