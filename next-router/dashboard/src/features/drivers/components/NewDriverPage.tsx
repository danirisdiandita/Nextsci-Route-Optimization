import { Link, useNavigate } from '@tanstack/react-router'
import { toast } from 'sonner'
import { ErrorNotice } from '@/components/ErrorNotice'
import { Button } from '@/components/ui/button'
import { DriverForm } from '@/features/drivers/components/DriverForm'
import { useCreateFleetDrivers } from '@/features/drivers/hooks/useCreateFleetDrivers'
import { driversMessages } from '@/features/drivers/messages'
import { useDrivers } from '@/hooks/useDrivers'
import { useMessages } from '@/hooks/useMessages'
import { useVehicles } from '@/hooks/useVehicles'
import { deriveDefaults } from '@/lib/driverDefaults'

/** Adds one driver. It starts from the defaults most drivers share. */
export function NewDriverPage() {
  const drivers = useDrivers()
  const vehicles = useVehicles()
  const create = useCreateFleetDrivers()
  const navigate = useNavigate()
  const { newDriverPage: t, common } = useMessages(driversMessages)
  const error = drivers.error ?? vehicles.error
  if (error) return <ErrorNotice error={error} className="m-6" />
  if (!drivers.data || !vehicles.data) return null
  return (
    <DriverForm
      heading={t.heading}
      driver={null}
      vehicles={vehicles.data}
      defaults={deriveDefaults(drivers.data, vehicles.data)}
      submitLabel={t.submit}
      pending={create.isPending}
      error={create.error}
      onSubmit={(input) =>
        create.mutate([input], {
          onSuccess: ([driver]) => {
            toast.success(t.added(driver.name))
            void navigate({ to: '/drivers' })
          },
        })
      }
      secondary={
        <Button variant="outline" nativeButton={false} render={<Link to="/drivers" />}>
          {common.back}
        </Button>
      }
    />
  )
}
