import { Link, useNavigate } from '@tanstack/react-router'
import { Trash2 } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import type { DriverId } from '@/api/types'
import { ConfirmDialog } from '@/components/ConfirmDialog'
import { ErrorNotice } from '@/components/ErrorNotice'
import { Button } from '@/components/ui/button'
import { DriverForm } from '@/features/drivers/components/DriverForm'
import { useDeleteDriver } from '@/features/drivers/hooks/useDeleteDriver'
import { useDriver } from '@/features/drivers/hooks/useDriver'
import { useUpdateFleetDriver } from '@/features/drivers/hooks/useUpdateFleetDriver'
import { driversMessages } from '@/features/drivers/messages'
import { useDrivers } from '@/hooks/useDrivers'
import { useMessages } from '@/hooks/useMessages'
import { useVehicles } from '@/hooks/useVehicles'
import { deriveDefaults } from '@/lib/driverDefaults'

/** Edits a driver, or deletes them when no sent route depends on them. */
export function DriverPage({ driverId }: { driverId: DriverId }) {
  const driver = useDriver(driverId)
  const drivers = useDrivers()
  const vehicles = useVehicles()
  const update = useUpdateFleetDriver()
  const remove = useDeleteDriver()
  const navigate = useNavigate()
  const [confirming, setConfirming] = useState(false)
  const { driverPage: t, common } = useMessages(driversMessages)
  const error = driver.error ?? drivers.error ?? vehicles.error
  if (error) {
    return (
      <section className="grid gap-4 p-6">
        <ErrorNotice error={error} />
        <Link to="/drivers" className="text-sm text-brand">{t.backToDrivers}</Link>
      </section>
    )
  }
  if (!driver.data || !drivers.data || !vehicles.data) return null
  const d = driver.data
  return (
    <>
      <DriverForm
        key={d.id}
        heading={d.name}
        driver={d}
        vehicles={vehicles.data}
        defaults={deriveDefaults(drivers.data, vehicles.data)}
        submitLabel={t.saveChanges}
        pending={update.isPending}
        error={update.error ?? remove.error}
        onSubmit={(patch) => update.mutate({ driverId, patch }, { onSuccess: (saved) => toast.success(common.saved(saved.name)) })}
        secondary={
          <>
            <Button variant="outline" nativeButton={false} render={<Link to="/drivers" />}>
              {common.back}
            </Button>
            <Button variant="outline" className="text-destructive" onClick={() => { remove.reset(); setConfirming(true) }}>
              <Trash2 aria-hidden="true" />
              {common.delete}
            </Button>
          </>
        }
      />
      <ConfirmDialog
        open={confirming}
        onOpenChange={setConfirming}
        title={t.confirmTitle(d.name)}
        description={t.confirmDescription}
        confirmLabel={t.confirmLabel}
        destructive
        pending={remove.isPending}
        onConfirm={() =>
          remove.mutate(driverId, {
            onSuccess: () => {
              toast.success(common.deleted(d.name))
              void navigate({ to: '/drivers' })
            },
            onSettled: () => setConfirming(false),
          })
        }
      />
    </>
  )
}
