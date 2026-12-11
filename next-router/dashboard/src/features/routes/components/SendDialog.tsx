import { CircleAlert, MessageSquare, Send, Smartphone } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import type { Driver, PlanView } from '@/api/types'
import { RouteDot } from '@/components/RouteDot'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { routesMessages } from '@/features/routes/messages'
import { useDrivers } from '@/hooks/useDrivers'
import { useMessages } from '@/hooks/useMessages'
import { useSendPlan } from '@/hooks/useSendPlan'
import { stopCount } from '@/lib/route'

type LinkChannel = 'sms' | 'whatsapp'
const channelName: Record<LinkChannel, string> = { sms: 'SMS', whatsapp: 'WhatsApp' }

/** Sends each route: to the Next Router app, or as a link by SMS or WhatsApp. Drivers with neither cannot get one. */
export function SendDialog({ view, open, onOpenChange }: { view: PlanView; open: boolean; onOpenChange: (open: boolean) => void }) {
  const { data: drivers = [] } = useDrivers()
  const send = useSendPlan()
  const m = useMessages(routesMessages)
  const t = m.sendDialog
  const [linkChannel, setLinkChannel] = useState<LinkChannel>('sms')
  const [notifyCustomers, setNotifyCustomers] = useState(view.plan.notify.customers)
  const [notifyOnChange, setNotifyOnChange] = useState(view.plan.notify.onChange)
  const rows = view.routes.map((route) => ({ route, driver: drivers.find((d) => d.id === route.driverId) }))
  const reachable = rows.filter((r) => r.driver && (r.driver.hasApp || r.driver.phone)).length
  const submit = () =>
    send.mutate(
      { planId: view.plan.id, linkChannel, notifyCustomers, notifyOnChange },
      {
        onSuccess: ({ dispatches, unreachable }) => {
          onOpenChange(false)
          toast.success(t.sent(dispatches.length))
          const names = unreachable.map((id) => drivers.find((d) => d.id === id)?.name ?? t.aDriver)
          if (names.length) toast.warning(t.unreachable(names.join(', ')))
        },
      },
    )
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="gap-4 sm:max-w-[560px]">
        <DialogHeader>
          <DialogTitle>{t.title(view.routes.length)}</DialogTitle>
          <DialogDescription>
            {t.description}
          </DialogDescription>
        </DialogHeader>
        <div className="max-h-[280px] overflow-y-auto rounded-lg border">
          <table className="w-full text-sm">
            <thead className="sticky top-0 bg-inset text-left text-xs text-muted-foreground">
              <tr>
                <th className="px-3 py-2 font-medium">{m.common.driver}</th>
                <th className="px-3 py-2 font-medium">{m.common.stops}</th>
                <th className="px-3 py-2 font-medium">{t.sentBy}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ route, driver }) => (
                <tr key={route.id} className="border-t">
                  <td className="px-3 py-2">
                    <span className="flex items-center gap-2 font-[560]">
                      <RouteDot color={route.color} />
                      {driver?.name.split(' ')[0] ?? m.common.driver}
                    </span>
                  </td>
                  <td className="px-3 py-2 tabular-nums">{stopCount(route)}</td>
                  <td className="px-3 py-2">{driver && <Channel driver={driver} linkChannel={linkChannel} />}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span id="link-channel" className="text-sm">
            {t.sendLinksBy}
          </span>
          <ToggleGroup
            aria-labelledby="link-channel"
            variant="outline"
            size="sm"
            value={[linkChannel]}
            onValueChange={(v: string[]) => v[0] && setLinkChannel(v[0] as LinkChannel)}
          >
            <ToggleGroupItem value="sms">SMS</ToggleGroupItem>
            <ToggleGroupItem value="whatsapp">WhatsApp</ToggleGroupItem>
          </ToggleGroup>
        </div>
        <div className="grid gap-2">
          <Label className="font-normal">
            <Checkbox checked={notifyCustomers} onCheckedChange={setNotifyCustomers} />
            {t.notifyCustomers}
          </Label>
          <Label className="font-normal">
            <Checkbox checked={notifyOnChange} onCheckedChange={setNotifyOnChange} />
            {t.notifyOnChange}
          </Label>
        </div>
        {send.error && <p className="text-sm text-[var(--danger-text)]">{send.error.message}</p>}
        <DialogFooter className="items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">{t.canEditAfter}</p>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              {m.common.cancel}
            </Button>
            <Button disabled={send.isPending || reachable === 0} onClick={submit}>
              <Send aria-hidden="true" />
              {t.send(reachable)}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function Channel({ driver, linkChannel }: { driver: Driver; linkChannel: LinkChannel }) {
  const t = useMessages(routesMessages).sendDialog
  if (driver.hasApp)
    return (
      <span className="flex items-center gap-1.5 text-[var(--text-2)]">
        <Smartphone aria-hidden="true" className="size-3.5 text-[var(--success)]" />
        {t.app}
      </span>
    )
  if (driver.phone)
    return (
      <span className="flex items-center gap-1.5 text-[var(--text-2)]">
        <MessageSquare aria-hidden="true" className="size-3.5" />
        {t.linkBy(channelName[linkChannel], driver.phone)}
      </span>
    )
  return (
    <span className="flex items-center gap-1.5 text-[var(--danger-text)]">
      <CircleAlert aria-hidden="true" className="size-3.5" />
      {t.noPhone}
    </span>
  )
}
