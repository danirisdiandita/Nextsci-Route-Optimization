import { Play } from 'lucide-react'
import type { Dispatch, PlanView } from '@/api/types'
import { RouteDot } from '@/components/RouteDot'
import type { SendSummary } from '@/features/assistant/api'
import { AskButton, Panel, StageActions, StageColumn, StageHeading, ToneBadge } from '@/features/assistant/components/TodayParts'
import { assistantMessages } from '@/features/assistant/messages'
import { useDrivers } from '@/hooks/useDrivers'
import { useMessages } from '@/hooks/useMessages'
import { formatMinute } from '@/lib/time'

/** Between NS 07 and NS 08: the routes went out, and the day starts when the dispatcher says so. */
export function SentStage({ view, send, dispatches }: { view: PlanView; send: SendSummary; dispatches: Dispatch[] }) {
  const messages = useMessages(assistantMessages)
  const t = messages.sent
  const { data: drivers } = useDrivers()
  const first = Math.min(...view.routes.map((r) => r.start))
  return (
    <StageColumn>
      <StageHeading
        eyebrow={t.eyebrow}
        title={t.title(dispatches.length, view.routes.length)}
        aside={send.unreachable.length ? <ToneBadge tone="warning">{t.notReached(send.unreachable.length)}</ToneBadge> : <ToneBadge tone="success">{t.everyone}</ToneBadge>}
      />
      <Panel className="p-0">
        <ul className="divide-y text-sm">
          {view.routes.map((r) => {
            const sent = dispatches.find((d) => d.driverId === r.driverId)
            return (
              <li key={r.id} className="flex items-center gap-3 px-4 py-2.5">
                <RouteDot color={r.color} />
                <span className="flex-1 truncate font-[560]">{drivers?.find((d) => d.id === r.driverId)?.name ?? messages.driver}</span>
                <span className={`text-xs ${sent ? 'text-muted-foreground' : 'text-[var(--danger-text)]'}`}>{sent ? t.channels[sent.channel] : t.noPhone}</span>
              </li>
            )
          })}
        </ul>
      </Panel>
      <StageActions note={t.firstLeaves(formatMinute(first))}>
        <AskButton say="Start the day">
          <Play aria-hidden="true" />
          {t.startDay}
        </AskButton>
      </StageActions>
    </StageColumn>
  )
}
