import { componentMessages } from '@/components/messages'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useLocale } from '@/hooks/useLocale'
import { useMessages } from '@/hooks/useMessages'
import { flagSrc, isLocale, localeNames, locales, type Locale } from '@/lib/i18n'

// The name beside it says the language, so the flag is decorative. The outline keeps Indonesia's white half visible on white.
function Flag({ locale }: { locale: Locale }) {
  return (
    <img
      src={flagSrc(locale)}
      alt=""
      width={16}
      height={12}
      className="h-3 w-4 shrink-0 rounded-[2px] object-cover outline-1 -outline-offset-1 outline-[var(--border-strong)]"
    />
  )
}

function LocaleLabel({ locale }: { locale: Locale }) {
  return (
    <span lang={locale} className="flex items-center gap-2">
      <Flag locale={locale} />
      {localeNames[locale]}
    </span>
  )
}

export function LanguageToggle({ className }: { className?: string }) {
  const t = useMessages(componentMessages).languageToggle
  const { locale, setLocale } = useLocale()
  return (
    <Select value={locale} onValueChange={(value) => isLocale(value) && setLocale(value)}>
      <SelectTrigger size="sm" aria-label={t.label} className={className}>
        <SelectValue>{(value: Locale) => <LocaleLabel locale={value} />}</SelectValue>
      </SelectTrigger>
      <SelectContent align="end" alignItemWithTrigger={false}>
        {locales.map((value) => (
          <SelectItem key={value} value={value} lang={value}>
            <LocaleLabel locale={value} />
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
