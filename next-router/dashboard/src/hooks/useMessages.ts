import type { Messages } from '@/lib/i18n'
import { useLocale } from '@/hooks/useLocale'

/** The copy of a messages table in the language the user picked. */
export function useMessages<T>(messages: Messages<T>): T {
  return messages[useLocale().locale]
}
