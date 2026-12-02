import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { PageShell } from '@/components/page/PageShell'
import { SpanishOnlyNote } from '@/components/page/SpanishOnlyNote'
import { Container } from '@/components/ui/Container'
import { Check } from '@/components/ui/icons'
import { careers } from '@/content/careers'
import { getDictionary, isLocale } from '@/content/i18n'
import { getJobs } from '@/lib/data'
import { pageMetadata } from '@/lib/pageMeta'

export const dynamic = 'force-dynamic'
type Params = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  return pageMetadata(locale, '/trabaja-con-nosotros', getDictionary(locale).pages.trabaja, careers.intro.paragraphs[0])
}

export default async function CareersPage({ params }: Params) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const t = getDictionary(locale)
  const jobs = await getJobs(locale)
  const mailto = `mailto:${careers.applyEmail}?subject=${encodeURIComponent('Candidatura – Trabaja con nosotros')}`

  return (
    <PageShell locale={locale} title={t.pages.trabaja} subtitle={careers.about.text} heroImage="/old-site/team/team-2025-wide.jpg" showCta={false}>
      <SpanishOnlyNote locale={locale} />
      <section className="bg-white py-14 lg:py-20">
        <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-[clamp(28px,3vw,44px)] font-extrabold text-ink">{careers.intro.title}</h2>
            {careers.intro.paragraphs.map((p) => (
              <p key={p} className="mt-6 max-w-[620px] text-[clamp(16px,1.2vw,19px)] leading-relaxed text-body">{p}</p>
            ))}
            <div className="mt-9 flex flex-wrap gap-4">
              <a href={mailto} className="flex h-[55px] items-center rounded-[48px] bg-brand px-8 text-[16px] font-extrabold text-white transition-colors hover:bg-brand-dark">
                {careers.applyLabel}
              </a>
              <a href={careers.linkedin} target="_blank" rel="noreferrer" className="flex h-[55px] items-center rounded-[48px] bg-chip px-8 text-[16px] font-extrabold text-ink transition-colors hover:bg-line">
                LinkedIn
              </a>
            </div>
          </div>
          <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[30px]">
            <Image src="/old-site/team/team-2025.jpg" alt="Equipo Altech" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
          </div>
        </Container>
      </section>

      {jobs.length > 0 && (
        <section className="bg-white pb-14 lg:pb-20">
          <Container>
            <ul className="flex flex-col gap-3">
              {jobs.map((j) => (
                <li key={j.title} className="flex flex-wrap items-center justify-between gap-4 rounded-[20px] bg-surface px-6 py-5">
                  <span>
                    <span className="block text-[18px] font-extrabold text-ink">{j.title}</span>
                    {j.location && <span className="text-[15px] text-body">{j.location}</span>}
                  </span>
                  <a href={`mailto:${j.applyEmail || careers.applyEmail}?subject=${encodeURIComponent(j.title)}`} className="text-[15px] font-extrabold text-brand">
                    {careers.applyLabel}
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <section className="bg-surface py-14 lg:py-20">
        <Container>
          <h2 className="text-[clamp(28px,3vw,44px)] font-extrabold text-ink">{careers.benefitsTitle}</h2>
          <ul className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {careers.benefits.map((b) => (
              <li key={b.title} className="rounded-[30px] bg-white px-8 py-8 shadow-[var(--shadow-card)]">
                <span className="flex size-[36px] items-center justify-center rounded-full bg-brand text-white">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <h3 className="mt-5 text-[clamp(18px,1.4vw,22px)] font-extrabold text-ink">{b.title}</h3>
                <p className="mt-3 text-[16px] leading-relaxed text-body">{b.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </PageShell>
  )
}
