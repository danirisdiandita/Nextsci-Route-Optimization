import { onboardingMessages } from '@/features/onboarding/messages'
import { useDepots } from '@/hooks/useDepots'
import { useMessages } from '@/hooks/useMessages'
import { useWorkspace } from '@/hooks/useWorkspace'
import { nextSetupStep, setupSteps } from '@/lib/setupSteps'
import { formatWindow } from '@/lib/time'

/**
 * The four setup steps, with their copy, whether each is done, and a line about what it holds, derived from the
 * workspace. `current` is the first step not done, or null when setup is done.
 */
export function useSetupSteps() {
  const t = useMessages(onboardingMessages)
  const workspace = useWorkspace()
  const { data: depots } = useDepots()
  const setup = workspace.data?.setup
  const counts = workspace.data?.counts
  const depot = depots?.[0]
  const summary = {
    depot: depot && `${depot.address} · ${formatWindow(depot.hours)}`,
    drivers: counts && t.summary.fleet(counts.drivers, counts.vehicles),
    stops: counts && t.summary.stops(counts.orders),
    plan: counts && t.summary.plans(counts.plans),
  }
  const steps = setupSteps.map((step) => {
    const copy = t.steps[step.key]
    const done = setup?.[step.key] ?? false
    return { ...step, ...copy, done, detail: (done && summary[step.key]) || copy.body }
  })
  return {
    ...workspace,
    steps,
    doneCount: steps.filter((s) => s.done).length,
    current: setup ? nextSetupStep(setup) : null,
    /** The depot to edit from the first step, when there is one. */
    depotId: depot?.id ?? null,
  }
}
