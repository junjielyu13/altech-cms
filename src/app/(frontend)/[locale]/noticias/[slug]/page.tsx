import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { PageShell } from '@/components/page/PageShell'
import { Prose } from '@/components/page/Prose'
import { SpanishOnlyNote } from '@/components/page/SpanishOnlyNote'
import { Container } from '@/components/ui/Container'
import { getDictionary, isLocale, localizeHref } from '@/content/i18n'
import { getNewsDetail } from '@/lib/data'
import { pageMetadata } from '@/lib/pageMeta'

export const dynamic = 'force-dynamic'
type Params = { params: Promise<{ locale: string; slug: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params
  if (!isLocale(locale)) return {}
  const n = await getNewsDetail(slug, locale)
  if (!n) return {}
  const meta = pageMetadata(locale, `/noticias/${slug}`, n.title, n.excerpt)
  return { ...meta, openGraph: { ...meta.openGraph, type: 'article', images: [{ url: n.image }] } }
}

export default async function NewsArticlePage({ params }: Params) {
  const { locale, slug } = await params
  if (!isLocale(locale)) notFound()
  const n = await getNewsDetail(slug, locale)
  if (!n) notFound()
  const t = getDictionary(locale)

  const back = (
    <Link
      href={localizeHref('/noticias', locale)}
      className="mt-12 flex h-[50px] w-fit items-center rounded-[48px] bg-chip px-7 text-[15px] font-extrabold text-ink transition-colors hover:bg-line"
    >
      ← {t.ui.volverNoticias}
    </Link>
  )

  return (
    <PageShell locale={locale} eyebrow={`${t.pages.noticias.title} · ${n.date}`} title={n.title}>
      {n.blocks && <SpanishOnlyNote locale={locale} />}
      <section className="bg-white pt-14 lg:pt-20">
        <Container>
          <div className="relative aspect-[16/9] w-full max-w-[900px] overflow-hidden rounded-[30px] bg-chip">
            <Image src={n.image} alt="" fill priority className="object-cover" sizes="(max-width: 960px) 100vw, 900px" />
          </div>
        </Container>
      </section>
      {n.blocks ? (
        <Prose blocks={n.blocks} footer={back} />
      ) : (
        <section className="bg-white py-14 lg:py-20">
          <Container>
            <div className="max-w-[900px] text-[clamp(15px,1.1vw,18px)] leading-relaxed text-body [&_h2]:mt-10 [&_h2]:text-[26px] [&_h2]:font-extrabold [&_h2]:text-ink [&_li]:ml-6 [&_li]:list-disc [&_p]:mt-5">
              {n.richText ? <RichText data={n.richText as never} /> : n.excerpt && <p>{n.excerpt}</p>}
              {back}
            </div>
          </Container>
        </section>
      )}
    </PageShell>
  )
}
