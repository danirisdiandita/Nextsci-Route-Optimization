import { Link } from '@tanstack/react-router'
import { SearchX } from 'lucide-react'
import { shellMessages } from '@/app/shell/messages'
import { EmptyState } from '@/components/EmptyState'
import { Button } from '@/components/ui/button'
import { useMessages } from '@/hooks/useMessages'

export function NotFound() {
  const t = useMessages(shellMessages)
  return (
    <EmptyState icon={SearchX} title={t.pageNotFound}>
      <p className="mt-2 max-w-[440px] text-balance text-muted-foreground">
        {t.notFoundBody}
      </p>
      <Button className="mt-6" nativeButton={false} render={<Link to="/routes" />}>
        {t.goToRoutes}
      </Button>
    </EmptyState>
  )
}
