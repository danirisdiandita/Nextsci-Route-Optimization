import { Link } from '@tanstack/react-router'
import { Sparkles, TriangleAlert } from 'lucide-react'
import type { PlanGoal } from '@/api/types'
import { planGoals } from '@/api/types'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { goalLabels, type TodayStage } from '@/features/assistant/api'
import { AskButton, Panel, StageActions, StageColumn, StageHeading } from '@/features/assistant/components/TodayParts'
import { useAgentBusy } from '@/features/assistant/hooks/useAgentBusy'
import { useAskAgent } from '@/features/assistant/hooks/useAskAgent'
import { assistantMessages } from '@/features/assistant/messages'
import { useMessages } from '@/hooks/useMessages'
import { formatMinute } from '@/lib/time'

/**
 * Design NS 04: before planning, what the plan aims for and whether the boxes fit. Picking an option tells
 * the agent, so the choice is in the conversation and the plan uses it.
 */
export function GoalsStage({ stage }: { stage: Extract<TodayStage, { kind: 'goals' }> }) {
  const messages = useMessages(assistantMessages)
  const t = messages.goalsStage
  const ask = useAskAgent()
  const busy = useAgentBusy()
  const { capacity, goal, reloads, review, backBy } = stage
  return (
    <StageColumn>
      <StageHeading eyebrow={t.eyebrow} title={t.title} />
      <Panel>
        <h3 className="text-sm font-[560]">{t.goals}</h3>
        <ol className="mt-3 grid gap-2 text-sm text-[var(--text-2)]">
          <li className="flex justify-between gap-4">
            <span>{t.inWindow}</span>
            <span className="text-xs text-muted-foreground">{t.must}</span>
          </li>
          <li className="flex justify-between gap-4">
            <span>{t.backBy(formatMinute(backBy))}</span>
            <span className="text-xs text-muted-foreground">{t.must}</span>
          </li>
        </ol>
        <p id="goal-label" className="mt-4 text-xs text-muted-foreground">
          {t.thenAim}
        </p>
        <RadioGroup aria-labelledby="goal-label" value={goal} disabled={busy} onValueChange={(v) => ask.mutate({ text: `Aim for ${goalLabels[v as PlanGoal]}` })} className="mt-2">
          {planGoals.map((g) => (
            <label key={g} className="flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2 text-sm has-data-checked:border-ring">
              <RadioGroupItem value={g} />
              {messages.goals[g]}
              <span className="ml-auto text-xs text-muted-foreground">{t.prefer}</span>
            </label>
          ))}
        </RadioGroup>
      </Panel>
      {capacity.fits ? (
        <Panel tone="success">
          <p className="text-sm text-[var(--text-2)]">{t.fits(capacity.boxes, capacity.perTrip)}</p>
        </Panel>
      ) : (
        <Panel tone="warning">
          <h3 className="flex items-center gap-2 text-sm font-[560]">
            <TriangleAlert aria-hidden="true" className="size-4 text-[var(--warning)]" />
            {t.noFit}
          </h3>
          <p id="capacity-label" className="mt-2 text-sm text-[var(--text-2)]">
            {t.needs(capacity.boxes, capacity.vehicles, capacity.vehicleNoun, capacity.perTrip)}
          </p>
          <RadioGroup
            aria-labelledby="capacity-label"
            value={reloads ? 'reload' : 'one'}
            disabled={busy}
            onValueChange={(v) => ask.mutate({ text: v === 'reload' ? 'Drivers return to reload' : 'One trip per driver' })}
            className="mt-3"
          >
            <label className="flex cursor-pointer items-center gap-3 rounded-lg border bg-card px-3 py-2 text-sm has-data-checked:border-ring">
              <RadioGroupItem value="reload" />
              {t.reload(capacity.tripsEach)}
              <span className="ml-auto text-xs text-muted-foreground">{t.recommended}</span>
            </label>
            <label className="flex cursor-pointer items-center gap-3 rounded-lg border bg-card px-3 py-2 text-sm has-data-checked:border-ring">
              <RadioGroupItem value="one" />
              {t.oneTrip}
            </label>
          </RadioGroup>
          <Link to="/stops" className="mt-3 inline-block text-sm text-brand hover:underline">
            {t.fixCounts}
          </Link>
        </Panel>
      )}
      <StageActions>
        <AskButton say={`Plan ${review.total} orders`}>
          <Sparkles aria-hidden="true" />
          {t.planOrders(review.total)}
        </AskButton>
      </StageActions>
    </StageColumn>
  )
}
