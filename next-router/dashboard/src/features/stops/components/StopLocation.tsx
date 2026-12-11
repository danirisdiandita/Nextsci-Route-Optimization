import { Link } from '@tanstack/react-router'
import type { Order } from '@/api/types'
import { RouteMap } from '@/components/RouteMap'
import { Badge } from '@/components/ui/badge'
import { stopsMessages } from '@/features/stops/messages'
import { stopStatusOf, type StopStatus } from '@/features/stops/stopList'
import { useMessages } from '@/hooks/useMessages'

const tone: Record<StopStatus, string> = { ready: 'var(--success)', check: 'var(--warning)', not_found: 'var(--danger)' }

/** Where the stop's address landed on the map, and a way to fix it when it needs a check. */
export function StopLocation({ order }: { order: Order }) {
  const t = useMessages(stopsMessages).location
  const { geocode } = order
  const status = stopStatusOf(geocode)
  return (
    <aside aria-label={t.heading} className="grid content-start gap-3 rounded-lg border bg-card p-4 text-sm">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-semibold">{t.heading}</h3>
        <StopStatusBadge status={status} />
      </div>
      {geocode.status === 'not_found' ? (
        <p className="text-muted-foreground">{t.notOnMap(order.addressRaw)}</p>
      ) : (
        <>
          <p data-testid="geocoded-address">{geocode.address}</p>
          {geocode.status === 'check' && <p className="text-muted-foreground">{t.bestGuess(geocode.reason)}</p>}
          {geocode.status === 'manual' && <p className="text-muted-foreground">{t.manual}</p>}
          <RouteMap
            label={t.mapOf(order.customer)}
            depot={null}
            stops={[{ id: order.id, location: geocode.location, label: order.customer, color: null, warning: geocode.status === 'check' }]}
            className="h-48 rounded-md"
          />
        </>
      )}
      {status !== 'ready' && (
        <Link to="/stops/review" className="text-brand">
          {t.fixInReview}
        </Link>
      )}
    </aside>
  )
}

export function StopStatusBadge({ status }: { status: StopStatus }) {
  const t = useMessages(stopsMessages)
  return (
    <Badge variant="outline" className="gap-1.5">
      <span aria-hidden="true" className="size-1.5 rounded-full" style={{ background: tone[status] }} />
      {t.status[status]}
    </Badge>
  )
}
