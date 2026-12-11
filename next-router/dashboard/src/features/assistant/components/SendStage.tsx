import { Mail, MessageCircle, Send, Smartphone, TriangleAlert } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import type { Day, Driver, PlanView } from '@/api/types'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import type { SendSummary } from '@/features/assistant/api'
import { AskButton, Panel, StageActions, StageColumn, StageHeading } from '@/features/assistant/components/TodayParts'
import { useSaveDriverPhone } from '@/features/assistant/hooks/useSaveDriverPhone'
import { assistantMessages } from '@/features/assistant/messages'
import { useLocale } from '@/hooks/useLocale'
import { useMessages } from '@/hooks/useMessages'
import { formatDay } from '@/lib/time'

/** Design NS 07: what sending does, who cannot be reached, and the dispatcher's approval. */
export function SendStage({ view, send, day }: { view: PlanView; send: SendSummary; day: Day }) {
  const t = useMessages(assistantMessages).send
  const { locale } = useLocale()
  const reachable = send.app.length + send.link.length
  return (
    <StageColumn>
      <StageHeading eyebrow={t.eyebrow} title={t.title(view.routes.length, formatDay(day, locale))} />
      <Panel>
        <h3 className="text-sm font-[560]">{t.willDo}</h3>
        <ul className="mt-3 grid gap-2.5 text-sm text-[var(--text-2)]">
          {send.app.length > 0 && (
            <SendLine icon={Smartphone} text={t.push(send.app.length)} detail={t.names(send.app.map((d) => d.name))} />
          )}
          {send.link.length > 0 && <SendLine icon={MessageCircle} text={t.text(send.link.length)} detail="WhatsApp" />}
          {reachable === 0 && <SendLine icon={MessageCircle} text={t.noneReachable} detail="" />}
          <SendLine icon={Mail} text={t.tellCustomers} detail={t.off} />
        </ul>
      </Panel>
      {send.unreachable.length > 0 && (
        <Panel tone="warning">
          <h3 className="flex items-center gap-2 text-sm font-[560]">
            <TriangleAlert aria-hidden="true" className="size-4 text-[var(--warning)]" />
            {t.noPhone(send.unreachable.length)}
          </h3>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {send.unreachable.map((d) => (
              <PhoneField key={d.id} driver={d} />
            ))}
          </div>
          <p className="mt-2 text-xs text-muted-foreground">{t.withoutNumber}</p>
        </Panel>
      )}
      <StageActions note={reachable === 0 ? t.addPhone : undefined}>
        <AskButton variant="outline" say="Not yet">
          {t.notYet}
        </AskButton>
        <AskButton say="Send now" disabled={reachable === 0}>
          <Send aria-hidden="true" />
          {t.sendNow}
        </AskButton>
      </StageActions>
    </StageColumn>
  )
}

function SendLine({ icon: Icon, text, detail }: { icon: typeof Mail; text: string; detail: string }) {
  return (
    <li className="flex items-start gap-2.5">
      <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand" />
      <span className="flex-1">{text}</span>
      <span className="text-xs text-muted-foreground">{detail}</span>
    </li>
  )
}

function PhoneField({ driver }: { driver: Driver }) {
  const t = useMessages(assistantMessages).send
  const save = useSaveDriverPhone()
  const [phone, setPhone] = useState('')
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (phone.trim()) save.mutate({ driverId: driver.id, phone })
  }
  return (
    <form onSubmit={submit} className="flex gap-2">
      <Input aria-label={t.phoneFor(driver.name)} type="tel" placeholder={`${driver.name} · +62…`} value={phone} onChange={(e) => setPhone(e.target.value)} />
      <Button type="submit" variant="outline" disabled={!phone.trim() || save.isPending}>
        {t.save}
      </Button>
    </form>
  )
}
