import { getDictionary, type Locale } from '@/content/i18n'

/** Banner shown on en/ca pages whose body copy exists only in Spanish. */
export function SpanishOnlyNote({ locale }: { locale: Locale }) {
  const text = getDictionary(locale).ui.soloEspanol
  if (!text) return null
  return <p className="bg-chip px-5 py-3 text-center text-[14px] text-body">{text}</p>
}
