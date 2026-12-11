import { Monitor, Moon, Sun } from 'lucide-react'
import { componentMessages } from '@/components/messages'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { useMessages } from '@/hooks/useMessages'
import { type ThemePreference, useTheme } from '@/hooks/useTheme'

const options: { value: ThemePreference; Icon: typeof Sun }[] = [
  { value: 'system', Icon: Monitor },
  { value: 'light', Icon: Sun },
  { value: 'dark', Icon: Moon },
]

export function ThemeToggle({ className }: { className?: string }) {
  const t = useMessages(componentMessages).themeToggle
  const { preference, setPreference } = useTheme()
  return (
    <ToggleGroup
      aria-label={t.label}
      size="sm"
      spacing={0}
      className={className}
      value={[preference]}
      onValueChange={(value) => {
        const next = value[0] as ThemePreference | undefined
        if (next) setPreference(next)
      }}
    >
      {options.map(({ value, Icon }) => (
        <ToggleGroupItem key={value} value={value} aria-label={t[value]} title={t[value]} className="text-muted-foreground aria-pressed:text-foreground">
          <Icon />
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}
