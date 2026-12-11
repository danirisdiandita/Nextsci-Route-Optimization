import { Link, useNavigate } from '@tanstack/react-router'
import { Trash2 } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import type { DepotId } from '@/api/types'
import { ConfirmDialog } from '@/components/ConfirmDialog'
import { ErrorNotice } from '@/components/ErrorNotice'
import { Button } from '@/components/ui/button'
import { DepotForm } from '@/features/depots/components/DepotForm'
import { useDeleteDepot } from '@/features/depots/hooks/useDeleteDepot'
import { useDepot } from '@/features/depots/hooks/useDepot'
import { useUpdateDepot } from '@/features/depots/hooks/useUpdateDepot'
import { depotsMessages } from '@/features/depots/messages'
import { useMessages } from '@/hooks/useMessages'
import { useVehicles } from '@/hooks/useVehicles'

/** Edits a depot, or deletes it when nothing still depends on it. */
export function DepotPage({ depotId }: { depotId: DepotId }) {
  const { edit: t, common } = useMessages(depotsMessages)
  const { data: depot, error } = useDepot(depotId)
  const { data: vehicles = [] } = useVehicles()
  const update = useUpdateDepot()
  const remove = useDeleteDepot()
  const navigate = useNavigate()
  const [confirming, setConfirming] = useState(false)
  if (error) {
    return (
      <section className="grid gap-4 p-6">
        <ErrorNotice error={error} />
        <Link to="/depots" className="text-sm text-brand">{t.backToDepots}</Link>
      </section>
    )
  }
  if (!depot) return null
  const vehicleCount = vehicles.filter((v) => v.depotId === depotId).length
  return (
    <>
      <DepotForm
        key={depot.id}
        heading={depot.name}
        depot={depot}
        submitLabel={t.submit}
        pending={update.isPending}
        error={update.error ?? remove.error}
        onSubmit={(patch) =>
          update.mutate({ depotId, patch }, { onSuccess: (d) => toast.success(common.saved(d.name)) })
        }
        secondary={
          <>
            <Button variant="outline" nativeButton={false} render={<Link to="/depots" />}>
              {common.back}
            </Button>
            <Button variant="outline" className="text-destructive" onClick={() => { remove.reset(); setConfirming(true) }}>
              <Trash2 aria-hidden="true" />
              {t.delete}
            </Button>
          </>
        }
      />
      <ConfirmDialog
        open={confirming}
        onOpenChange={setConfirming}
        title={t.confirmTitle(depot.name)}
        description={vehicleCount ? t.vehiclesStillHere(vehicleCount) : t.deletesDrafts}
        confirmLabel={t.confirm}
        destructive
        pending={remove.isPending}
        onConfirm={() =>
          remove.mutate(depotId, {
            onSuccess: () => {
              toast.success(t.deleted(depot.name))
              void navigate({ to: '/depots' })
            },
            onSettled: () => setConfirming(false),
          })
        }
      />
    </>
  )
}
