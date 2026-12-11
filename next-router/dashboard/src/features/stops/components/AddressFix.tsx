import { Link } from '@tanstack/react-router'
import { MapPin } from 'lucide-react'
import { useState } from 'react'
import type { Order } from '@/api/types'
import { ErrorNotice } from '@/components/ErrorNotice'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { useDeleteOrder } from '@/features/stops/hooks/useDeleteOrder'
import { useFixOrderLocation } from '@/features/stops/hooks/useFixOrderLocation'
import { useUpdateOrder } from '@/features/stops/hooks/useUpdateOrder'
import { stopsMessages } from '@/features/stops/messages'
import { useMessages } from '@/hooks/useMessages'

type Props = {
  order: Order
  /** True while the next click on the map places this stop. */
  pinning: boolean
  onPinningChange: (pinning: boolean) => void
}

/** The ways to fix one address: pick a match, retype it, keep the street, drop a pin, or skip the stop. */
export function AddressFix({ order, pinning, onPinningChange }: Props) {
  const t = useMessages(stopsMessages).addressFix
  const fix = useFixOrderLocation()
  const update = useUpdateOrder()
  const remove = useDeleteOrder()
  const [address, setAddress] = useState(order.addressRaw)
  const { geocode } = order
  const busy = fix.isPending || update.isPending || remove.isPending

  if (geocode.status === 'ok' || geocode.status === 'manual') {
    return (
      <div className="grid gap-2 text-sm">
        <p className="text-muted-foreground">{t.placedAt(geocode.status === 'manual', geocode.address)}</p>
        <Link to="/stops/$orderId" params={{ orderId: order.id }} className="text-brand">
          {t.openStop}
        </Link>
      </div>
    )
  }

  return (
    <div className="grid gap-3 text-sm">
      <p className="text-muted-foreground">{t.source(!order.importId, order.addressRaw)}</p>
      {geocode.status === 'check' && geocode.candidates.length > 0 && (
        <RadioGroup
          aria-label={t.matchesFor(order.customer)}
          value={null}
          disabled={busy}
          onValueChange={(value) => fix.mutate({ orderId: order.id, fix: { kind: 'candidate', index: Number(value) } })}
        >
          {geocode.candidates.map((c, i) => (
            <label key={c.address} className="flex cursor-pointer items-center gap-2 rounded-lg border bg-background px-3 py-2 hover:border-[var(--border-strong)]">
              <RadioGroupItem value={String(i)} />
              {c.address}
            </label>
          ))}
        </RadioGroup>
      )}
      {geocode.status === 'check' && geocode.candidates.length === 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-muted-foreground">{t.bestGuess(geocode.address)}</span>
          <Button size="sm" variant="secondary" disabled={busy} onClick={() => fix.mutate({ orderId: order.id, fix: { kind: 'pin', location: geocode.location, address: geocode.address } })}>
            {t.keepPlace}
          </Button>
        </div>
      )}
      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          update.mutate({ orderId: order.id, patch: { addressRaw: address } })
        }}
      >
        <Input aria-label={t.addressFor(order.customer)} value={address} onChange={(e) => setAddress(e.target.value)} className="h-8" />
        <Button type="submit" size="sm" variant="outline" disabled={busy || address.trim() === order.addressRaw}>
          {t.findAgain}
        </Button>
      </form>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Button size="sm" variant={pinning ? 'default' : 'ghost'} aria-pressed={pinning} disabled={busy} onClick={() => onPinningChange(!pinning)}>
          <MapPin data-icon="inline-start" />
          {pinning ? t.pinning : t.dropPin}
        </Button>
        {geocode.status === 'not_found' && (
          <Button size="sm" variant="ghost" className="text-muted-foreground" disabled={busy} onClick={() => remove.mutate(order.id)}>
            {t.skipStop}
          </Button>
        )}
      </div>
      <ErrorNotice error={fix.error ?? update.error ?? remove.error} />
    </div>
  )
}
