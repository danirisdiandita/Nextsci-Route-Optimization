import { Link, useNavigate } from '@tanstack/react-router'
import { Plus, Warehouse } from 'lucide-react'
import { EmptyState } from '@/components/EmptyState'
import { ErrorNotice } from '@/components/ErrorNotice'
import { HeaderSlot } from '@/components/HeaderSlot'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { depotsMessages } from '@/features/depots/messages'
import { useDepots } from '@/hooks/useDepots'
import { useMessages } from '@/hooks/useMessages'
import { useVehicles } from '@/hooks/useVehicles'
import { formatWindow } from '@/lib/time'

/** Every depot, with where it is, when it opens, and how many vehicles start there. */
export function DepotsPage() {
  const { list: t, common } = useMessages(depotsMessages)
  const { data: depots, error } = useDepots()
  const { data: vehicles = [] } = useVehicles()
  const navigate = useNavigate()
  const newDepot = (
    <Button nativeButton={false} render={<Link to="/depots/new" />}>
      <Plus aria-hidden="true" />
      {t.newDepot}
    </Button>
  )
  if (error) return <ErrorNotice error={error} className="m-6" />
  if (!depots) return null
  if (!depots.length) {
    return (
      <EmptyState icon={Warehouse} title={t.emptyTitle}>
        <p className="mt-2 max-w-sm text-sm text-muted-foreground">{t.emptyBody}</p>
        <div className="mt-6">{newDepot}</div>
      </EmptyState>
    )
  }
  return (
    <section className="p-6">
      <HeaderSlot slot="actions">{newDepot}</HeaderSlot>
      <p className="text-sm text-muted-foreground">{t.count(depots.length)}</p>
      <div className="mt-4 overflow-hidden rounded-lg border bg-card">
        <Table>
          <TableHeader className="bg-inset">
            <TableRow>
              <TableHead>{t.name}</TableHead>
              <TableHead>{t.address}</TableHead>
              <TableHead>{t.hours}</TableHead>
              <TableHead>{t.loading}</TableHead>
              <TableHead className="text-right">{t.vehicles}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {depots.map((d) => (
              <TableRow key={d.id} className="cursor-pointer" onClick={() => void navigate({ to: '/depots/$depotId', params: { depotId: d.id } })}>
                <TableCell className="font-[560]">
                  <Link to="/depots/$depotId" params={{ depotId: d.id }} className="hover:underline" onClick={(e) => e.stopPropagation()}>
                    {d.name}
                  </Link>
                </TableCell>
                <TableCell className="text-muted-foreground">{d.address}</TableCell>
                <TableCell className="tabular-nums">{formatWindow(d.hours)}</TableCell>
                <TableCell className="tabular-nums">{`${d.loadMinutes} ${common.minutes}`}</TableCell>
                <TableCell className="text-right tabular-nums">{vehicles.filter((v) => v.depotId === d.id).length}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </section>
  )
}
