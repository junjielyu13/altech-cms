import type { Locale } from '@/content/i18n'

/** "10 DE MAYO DE 2026"-style date used on news cards. */
export function formatNewsDate(value: string | null | undefined, locale: Locale): string | undefined {
  if (!value) return undefined
  try {
    // Date-only ISO strings are parsed as UTC; format in UTC so the day never shifts.
    const d = new Date(value.length === 10 ? `${value}T00:00:00Z` : value)
    return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
      .format(d)
      .toUpperCase()
  } catch {
    return undefined
  }
}
