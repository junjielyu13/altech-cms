import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PageShell } from '@/components/page/PageShell'
import { SpanishOnlyNote } from '@/components/page/SpanishOnlyNote'
import { NewsGrid } from '@/components/news/NewsGrid'
import { getDictionary, isLocale } from '@/content/i18n'
import { getNewsList } from '@/lib/data'
import { pageMetadata } from '@/lib/pageMeta'

export const dynamic = 'force-dynamic'
type Params = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const t = getDictionary(locale).pages.noticias
  return pageMetadata(locale, '/noticias', t.title, t.subtitle)
}

export default async function NewsIndexPage({ params }: Params) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const t = getDictionary(locale)
  const items = await getNewsList(locale)
  return (
    <PageShell locale={locale} title={t.pages.noticias.title} subtitle={t.pages.noticias.subtitle}>
      <SpanishOnlyNote locale={locale} />
      <NewsGrid items={items} locale={locale} />
    </PageShell>
  )
}
