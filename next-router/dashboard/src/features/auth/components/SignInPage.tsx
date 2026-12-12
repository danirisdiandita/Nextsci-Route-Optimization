import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { AuthFormPage } from '@/features/auth/components/AuthFormPage'
import { useSignIn } from '@/features/auth/hooks/useSignIn'
import { authMessages } from '@/features/auth/messages'
import { useMessages } from '@/hooks/useMessages'

export function SignInPage() {
  const t = useMessages(authMessages).signIn
  const signIn = useSignIn()
  const submitting = signIn.isPending

  return (
    <AuthFormPage
      title={t.pageTitle}
      heading={t.heading}
      intro={t.intro}
      error={signIn.isError ? signIn.error.message : null}
      submitLabel={submitting ? t.submitting : t.submit}
      submitting={submitting}
      onSubmit={(data) => signIn.mutate({ email: String(data.get('email')), password: String(data.get('password')) })}
    >
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="email" className="text-[var(--text-2)]">{t.email}</Label>
        <Input id="email" name="email" type="email" autoComplete="username" required autoFocus disabled={submitting} />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="password" className="text-[var(--text-2)]">{t.password}</Label>
        <Input id="password" name="password" type="password" autoComplete="current-password" required disabled={submitting} />
      </div>
    </AuthFormPage>
  )
}
