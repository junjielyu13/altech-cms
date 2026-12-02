import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PageShell } from '@/components/page/PageShell'
import { Solutions } from '@/components/home/Solutions'
import { getDictionary, isLocale } from '@/content/i18n'
import { getHomeContent, getSolutions } from '@/lib/data'
import { pageMetadata } from '@/lib/pageMeta'

export const dynamic = 'force-dynamic'
type Params = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const t = getDictionary(locale).pages.soluciones
  return pageMetadata(locale, '/soluciones', t.title, t.subtitle)
}

/** Solutions hub: the four solution-area cards, linking to each detail page. */
export default async function SolutionsIndexPage({ params }: Params) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const t = getDictionary(locale).pages.soluciones
  const [home, solutions] = await Promise.all([getHomeContent(locale), getSolutions(locale)])
  return (
    <PageShell locale={locale} title={t.title} subtitle={t.subtitle}>
      <Solutions locale={locale} intro={home.solutionsIntro} solutions={solutions} />
    </PageShell>
  )
}
