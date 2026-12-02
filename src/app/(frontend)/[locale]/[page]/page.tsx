import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PageShell } from '@/components/page/PageShell'
import { Prose } from '@/components/page/Prose'
import { SpanishOnlyNote } from '@/components/page/SpanishOnlyNote'
import { Download } from '@/components/ui/icons'
import { legalPages, qualityPolicy, type TextPage } from '@/content/pages'
import { getDictionary, isLocale, type Locale } from '@/content/i18n'
import { pageMetadata } from '@/lib/pageMeta'

export const dynamic = 'force-dynamic'
type Params = { params: Promise<{ locale: string; page: string }> }

/** Long-form text pages living at the site root: the legal texts (footer) and
 *  the quality policy (About dropdown). Unknown slugs 404. */
function resolve(slug: string, locale: Locale): (TextPage & { eyebrow?: string; quality?: boolean }) | null {
  if (slug === 'politica-de-calidad') {
    const t = getDictionary(locale)
    return { ...qualityPolicy, title: t.pages.calidad, eyebrow: t.nav.sobreNosotros, quality: true }
  }
  const legal = legalPages[slug]
  if (!legal) return null
  // Localized title from the footer dictionary; body stays Spanish.
  const label = getDictionary(locale).footer.legal.find((l) => l.href === `/${slug}`)?.label
  return { ...legal, title: label ?? legal.title }
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, page } = await params
  if (!isLocale(locale)) return {}
  const doc = resolve(page, locale)
  if (!doc) return {}
  const first = doc.blocks.find((b) => b.type === 'p')
  return pageMetadata(locale, `/${page}`, doc.title, first && 'text' in first ? first.text.slice(0, 160) : undefined)
}

export default async function TextPageRoute({ params }: Params) {
  const { locale, page } = await params
  if (!isLocale(locale)) notFound()
  const doc = resolve(page, locale)
  if (!doc) notFound()
  const t = getDictionary(locale)

  const footer = (
    <>
      {doc.quality && (
        <ul className="mt-10 flex flex-col gap-3">
          {qualityPolicy.downloads.map((d) => (
            <li key={d.href}>
              <a
                href={d.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-4 rounded-[20px] bg-surface px-6 py-4 text-[16px] font-bold text-ink transition-colors hover:bg-chip"
              >
                {d.label}
                <Download className="h-4 w-4 shrink-0 text-brand" />
              </a>
            </li>
          ))}
        </ul>
      )}
      {doc.updated && (
        <p className="mt-12 text-[14px] text-muted">
          {t.ui.ultimaActualizacion}: {doc.updated}
        </p>
      )}
    </>
  )

  return (
    <PageShell locale={locale} eyebrow={doc.eyebrow} title={doc.title} showCta={doc.quality}>
      <SpanishOnlyNote locale={locale} />
      <Prose blocks={doc.blocks} footer={footer} />
    </PageShell>
  )
}
