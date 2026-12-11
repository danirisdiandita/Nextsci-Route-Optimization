import { Link, useNavigate } from '@tanstack/react-router'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { StopForm } from '@/features/stops/components/StopForm'
import { useCreateOrder } from '@/features/stops/hooks/useCreateOrder'
import { emptyDraft } from '@/features/stops/stopForm'
import { stopsMessages } from '@/features/stops/messages'
import { stopStatusOf } from '@/features/stops/stopList'
import { useMessages } from '@/hooks/useMessages'

/** Adds one stop by hand. Its page opens next, showing where the address landed. */
export function NewStopPage() {
  const navigate = useNavigate()
  const create = useCreateOrder()
  const m = useMessages(stopsMessages)
  const t = m.newStop
  return (
    <section className="mx-auto w-full max-w-[640px] p-4 sm:p-6">
      <h2 className="text-xl font-semibold tracking-[-0.012em]">{t.heading}</h2>
      <p className="mt-1 mb-6 text-sm text-muted-foreground">{t.intro}</p>
      <StopForm
        initial={emptyDraft}
        error={create.error}
        onSubmit={(input) =>
          create.mutate(input, {
            onSuccess: (order) => {
              toast.success(t.added(order.customer), { description: t.addressStatus(m.status[stopStatusOf(order.geocode)]) })
              void navigate({ to: '/stops/$orderId', params: { orderId: order.id } })
            },
          })
        }
        actions={
          <>
            <Button variant="outline" nativeButton={false} render={<Link to="/stops" />}>
              {t.cancel}
            </Button>
            <Button type="submit" disabled={create.isPending}>
              {create.isPending ? t.adding : m.addStop}
            </Button>
          </>
        }
      />
    </section>
  )
}
