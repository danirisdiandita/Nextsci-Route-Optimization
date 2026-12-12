import type { FormEvent, ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { LanguageToggle } from '@/components/LanguageToggle'
import { ThemeToggle } from '@/components/ThemeToggle'
import { SignInBrand } from '@/features/auth/components/SignInBrand'

type Props = {
  title: string
  heading: string
  intro: string
  /** The fields, above the error and the submit button. */
  children: ReactNode
  error: string | null
  submitLabel: string
  submitting: boolean
  onSubmit: (data: FormData) => void
}

/** The signed-out screen: a form column with the logo and a heading, beside the brand panel from 1024px. */
export function AuthFormPage({ title, heading, intro, children, error, submitLabel, submitting, onSubmit }: Props) {
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    onSubmit(new FormData(e.currentTarget))
  }

  return (
    <main className="relative grid min-h-screen lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      <title>{title}</title>
      <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
        <LanguageToggle />
        <ThemeToggle />
      </div>
      <section className="relative grid place-items-center overflow-hidden px-4 py-16 sm:px-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-[40%] h-[900px] bg-[radial-gradient(ellipse_40%_35%_at_50%_40%,var(--accent-soft),transparent_70%)] lg:hidden"
        />
        <div className="relative flex w-full max-w-[360px] flex-col items-center text-center lg:items-start lg:text-left">
          <img src="/favicon.svg" width={40} height={40} alt="" />
          <h1 className="mt-6 text-2xl font-semibold tracking-[-0.02em]">{heading}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{intro}</p>
          <form className="mt-8 flex w-full flex-col gap-4 text-left" onSubmit={submit}>
            {children}
            {error && (
              <p
                role="alert"
                className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2.5 text-sm text-[var(--danger-text)]"
              >
                {error}
              </p>
            )}
            <Button type="submit" size="lg" className="mt-2 h-10" disabled={submitting}>
              {submitLabel}
            </Button>
          </form>
        </div>
      </section>
      <SignInBrand />
    </main>
  )
}
