import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { AuthFormPage } from '@/features/auth/components/AuthFormPage'
import { useCreateFirstAdmin } from '@/features/auth/hooks/useCreateFirstAdmin'
import { authMessages } from '@/features/auth/messages'
import { useMessages } from '@/hooks/useMessages'

export function CreateAdminPage() {
  const t = useMessages(authMessages).createAdmin
  const createAdmin = useCreateFirstAdmin()
  const [mismatch, setMismatch] = useState(false)
  const submitting = createAdmin.isPending

  function submit(data: FormData) {
    const password = String(data.get('password'))
    const mismatched = password !== data.get('confirm')
    setMismatch(mismatched)
    if (mismatched) createAdmin.reset()
    else createAdmin.mutate({ email: String(data.get('email')), password })
  }

  return (
    <AuthFormPage
      title={t.pageTitle}
      heading={t.heading}
      intro={t.intro}
      error={mismatch ? t.mismatch : createAdmin.isError ? createAdmin.error.message : null}
      submitLabel={submitting ? t.submitting : t.submit}
      submitting={submitting}
      onSubmit={submit}
    >
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="email" className="text-[var(--text-2)]">{t.email}</Label>
        <Input id="email" name="email" type="email" autoComplete="username" required autoFocus disabled={submitting} />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="password" className="text-[var(--text-2)]">{t.password}</Label>
        <Input id="password" name="password" type="password" autoComplete="new-password" required disabled={submitting} />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="confirm" className="text-[var(--text-2)]">{t.confirm}</Label>
        <Input id="confirm" name="confirm" type="password" autoComplete="new-password" required disabled={submitting} />
      </div>
    </AuthFormPage>
  )
}
