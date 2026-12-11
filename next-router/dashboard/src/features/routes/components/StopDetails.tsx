import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import type { DriverId, Order, Route, RouteColor } from '@/api/types'
import { RouteDot } from '@/components/RouteDot'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { routesMessages } from '@/features/routes/messages'
import { useMessages } from '@/hooks/useMessages'
import { formatMinute, formatWindow } from '@/lib/time'

type Props = {
  order: Order | undefined
  route: Route
  driverName: string
  targets: { driverId: DriverId; name: string; color: RouteColor }[]
  editable: boolean
  onMoveTo: (driverId: DriverId) => void
  onShift: (step: -1 | 1) => void
  onClose: () => void
}

/** The stop picked on the timeline, with the moves a mouse-free dispatcher needs: another driver, earlier, later. */
export function StopDetails({ order, route, driverName, targets, editable, onMoveTo, onShift, onClose }: Props) {
  const t = useMessages(routesMessages).stopDetails
  const stop = route.trips.flatMap((t) => t.stops).find((s) => s.orderId === order?.id)
  if (!order || !stop) return null
  return (
    <section aria-label={t.label(order.customer)} className="grid gap-3 rounded-lg border bg-card p-4 text-sm sm:grid-cols-[1fr_auto]">
      <div className="min-w-0">
        <h2 className="flex items-center gap-2 font-[560]">
          <RouteDot color={route.color} />
          {order.customer}
        </h2>
        <p className="mt-1 truncate text-muted-foreground">{order.geocode.status === 'not_found' ? order.addressRaw : order.geocode.address}</p>
        <p className="mt-1 text-[var(--text-2)]">
          {t.times(driverName, formatMinute(stop.eta), formatMinute(stop.etd))}
          {order.window && t.window(formatWindow(order.window))}
          {stop.lateMinutes > 0 && <span className="text-[var(--danger-text)]">{t.late(stop.lateMinutes)}</span>}
        </p>
      </div>
      <div className="flex flex-wrap items-start gap-2">
        {editable && (
          <>
            <Select
              value={null}
              onValueChange={(v) => v && onMoveTo(v as DriverId)}
              items={targets.map((t) => ({ value: t.driverId, label: t.name }))}
            >
              <SelectTrigger size="sm" aria-label={t.moveToDriver} className="w-[160px]">
                <SelectValue placeholder={t.moveToDriver} />
              </SelectTrigger>
              <SelectContent>
                {targets.map((t) => (
                  <SelectItem key={t.driverId} value={t.driverId}>
                    <RouteDot color={t.color} />
                    {t.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm" onClick={() => onShift(-1)}>
              <ArrowLeft aria-hidden="true" />
              {t.earlier}
            </Button>
            <Button variant="outline" size="sm" onClick={() => onShift(1)}>
              {t.later}
              <ArrowRight aria-hidden="true" />
            </Button>
          </>
        )}
        <Button variant="ghost" size="icon-sm" aria-label={t.close} onClick={onClose}>
          <X aria-hidden="true" />
        </Button>
      </div>
    </section>
  )
}
