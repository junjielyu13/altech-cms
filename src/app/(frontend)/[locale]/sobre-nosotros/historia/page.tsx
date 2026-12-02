import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PageShell } from '@/components/page/PageShell'
import { SpanishOnlyNote } from '@/components/page/SpanishOnlyNote'
import { HistoryTimeline } from '@/components/about/HistoryTimeline'
import { history } from '@/content/about'
import { getDictionary, isLocale } from '@/content/i18n'
import { pageMetadata } from '@/lib/pageMeta'

export const dynamic = 'force-dynamic'
type Params = { params: Promise<{ locale: string }> }
const PATH = '/sobre-nosotros/historia'

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  return pageMetadata(locale, PATH, getDictionary(locale).pages.historia, history.intro[0])
}

export default async function HistoryPage({ params }: Params) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const t = getDictionary(locale)
  return (
    <PageShell locale={locale} eyebrow={t.nav.sobreNosotros} title={t.pages.historia}>
      <SpanishOnlyNote locale={locale} />
      <HistoryTimeline history={history} />
    </PageShell>
  )
}
