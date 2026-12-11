import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { useLocale } from '@/hooks/useLocale'
import { localeNames, locales, type Locale } from '@/lib/i18n'

export function LanguageToggle({ className }: { className?: string }) {
  const { locale, setLocale } = useLocale()
  return (
    <ToggleGroup
      aria-label={locale === 'id' ? 'Bahasa' : 'Language'}
      size="sm"
      spacing={0}
      className={className}
      value={[locale]}
      onValueChange={(value) => {
        const next = value[0] as Locale | undefined
        if (next) setLocale(next)
      }}
    >
      {locales.map((value) => (
        <ToggleGroupItem
          key={value}
          value={value}
          lang={value}
          aria-label={localeNames[value]}
          title={localeNames[value]}
          className="px-2 text-xs font-[560] text-muted-foreground uppercase aria-pressed:text-foreground"
        >
          {value}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}
