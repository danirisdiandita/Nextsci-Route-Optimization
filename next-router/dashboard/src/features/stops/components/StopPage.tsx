import { Link, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { toast } from 'sonner'
import type { OrderId } from '@/api/types'
import { ConfirmDialog } from '@/components/ConfirmDialog'
import { ErrorNotice } from '@/components/ErrorNotice'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { StopForm } from '@/features/stops/components/StopForm'
import { StopLocation } from '@/features/stops/components/StopLocation'
import { useDeleteOrder } from '@/features/stops/hooks/useDeleteOrder'
import { useOrder } from '@/features/stops/hooks/useOrder'
import { useUpdateOrder } from '@/features/stops/hooks/useUpdateOrder'
import { draftOf } from '@/features/stops/stopForm'
import { stopsMessages } from '@/features/stops/messages'
import { stopStatusOf } from '@/features/stops/stopList'
import { useMessages } from '@/hooks/useMessages'

/** One stop: edit its fields, see where its address landed, or delete it. */
export function StopPage({ orderId }: { orderId: OrderId }) {
  const navigate = useNavigate()
  const { data: order, error } = useOrder(orderId)
  const update = useUpdateOrder()
  const remove = useDeleteOrder()
  const [confirmDelete, setConfirmDelete] = useState(false)
  const m = useMessages(stopsMessages)
  const t = m.stopPage

  if (!order) {
    return (
      <section className="mx-auto w-full max-w-[960px] p-4 sm:p-6">
        {error ? (
          <div className="grid justify-items-start gap-4">
            <ErrorNotice error={error} />
            <Button variant="outline" nativeButton={false} render={<Link to="/stops" />}>
              {t.backToStops}
            </Button>
          </div>
        ) : (
          <Skeleton className="h-96" />
        )}
      </section>
    )
  }

  return (
    <section className="mx-auto w-full max-w-[960px] p-4 sm:p-6">
      <h2 className="mb-6 text-xl font-semibold tracking-[-0.012em]">{order.customer}</h2>
      <div className="grid items-start gap-6 lg:grid-cols-[1fr_320px]">
        <StopForm
          key={order.id}
          initial={draftOf(order)}
          error={update.error}
          onSubmit={(patch) =>
            update.mutate(
              { orderId, patch },
              {
                onSuccess: (saved) =>
                  toast.success(t.saved, {
                    description: saved.addressRaw !== order.addressRaw ? t.newAddress(m.status[stopStatusOf(saved.geocode)]) : undefined,
                  }),
              },
            )
          }
          actions={
            <>
              <Button type="button" variant="destructive" onClick={() => setConfirmDelete(true)}>
                {t.deleteStop}
              </Button>
              <Button type="submit" disabled={update.isPending}>
                {update.isPending ? t.saving : t.saveChanges}
              </Button>
            </>
          }
        />
        <StopLocation order={order} />
      </div>
      <ErrorNotice error={remove.error} className="mt-4" />
      <ConfirmDialog
        open={confirmDelete}
        onOpenChange={setConfirmDelete}
        title={t.deleteTitle(order.customer)}
        description={t.deleteBody}
        confirmLabel={t.deleteStop}
        destructive
        pending={remove.isPending}
        onConfirm={() =>
          remove.mutate(orderId, {
            onSuccess: () => {
              toast.success(t.deleted(order.customer))
              void navigate({ to: '/stops' })
            },
          })
        }
      />
    </section>
  )
}
