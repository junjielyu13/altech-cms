import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PageShell } from '@/components/page/PageShell'
import { Container } from '@/components/ui/Container'
import { ChevronRight } from '@/components/ui/icons'
import { getDictionary, isLocale, localizeHref } from '@/content/i18n'
import { pageMetadata } from '@/lib/pageMeta'

export const dynamic = 'force-dynamic'
type Params = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const t = getDictionary(locale).pages.sobreNosotros
  return pageMetadata(locale, '/sobre-nosotros', t.title, t.subtitle)
}

/** "Sobre nosotros" hub: links to the pages in the About dropdown. */
export default async function AboutPage({ params }: Params) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const t = getDictionary(locale)
  return (
    <PageShell locale={locale} title={t.pages.sobreNosotros.title} subtitle={t.pages.sobreNosotros.subtitle}>
      <section className="bg-white py-14 lg:py-20">
        <Container>
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {t.aboutMenu.map((item) => (
              <li key={item.href}>
                <Link
                  href={localizeHref(item.href, locale)}
                  className="flex items-center justify-between gap-4 rounded-[30px] bg-surface px-8 py-10 text-[clamp(20px,1.8vw,28px)] font-extrabold text-ink shadow-[var(--shadow-card)] transition-transform hover:-translate-y-1"
                >
                  {item.label}
                  <span className="flex size-[36px] shrink-0 items-center justify-center rounded-full bg-brand text-white">
                    <ChevronRight className="h-[11px] w-[6px]" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </PageShell>
  )
}
