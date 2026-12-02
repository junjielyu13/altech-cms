import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PageShell } from '@/components/page/PageShell'
import { Container } from '@/components/ui/Container'
import { getDictionary, isLocale, localizeHref } from '@/content/i18n'
import { getSiteSettings } from '@/lib/data'
import { pageMetadata } from '@/lib/pageMeta'

export const dynamic = 'force-dynamic'
type Params = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const t = getDictionary(locale).pages.contacto
  return pageMetadata(locale, '/contacto', t.title, t.subtitle)
}

/** Contact details only (mailto / tel). The old site's contact form needs a
 *  backend that does not exist yet, so no form is rendered. */
export default async function ContactPage({ params }: Params) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const t = getDictionary(locale)
  const { contact, social } = await getSiteSettings(locale)
  const tel = contact.phone.replace(/[^\d+]/g, '')
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`
  const privacy = t.footer.legal.find((l) => l.href === '/politica-de-privacidad')

  const card = 'flex flex-col gap-3 rounded-[30px] bg-surface px-8 py-9 shadow-[var(--shadow-card)]'
  const label = 'text-[13px] font-bold uppercase tracking-[0.18em] text-brand'
  const value = 'text-[clamp(18px,1.4vw,22px)] font-extrabold text-ink'

  return (
    <PageShell locale={locale} title={t.pages.contacto.title} subtitle={t.pages.contacto.subtitle} showCta={false}>
      <section className="bg-white py-14 lg:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <a href={`mailto:${contact.email}`} className={card}>
              <span className={label}>{t.footer.email}</span>
              <span className={value}>{contact.email}</span>
            </a>
            <a href={`tel:${tel}`} className={card}>
              <span className={label}>{t.footer.telefono}</span>
              <span className={value}>{contact.phone.replace(/^T\.\s*/, '')}</span>
            </a>
            <a href={mapsHref} target="_blank" rel="noreferrer" className={card}>
              <span className={label}>{t.footer.direccion}</span>
              <span className={value}>{contact.address}</span>
            </a>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <span className="text-[15px] font-bold text-ink">{t.footer.redes}:</span>
            {social.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="rounded-[48px] bg-chip px-5 py-2 text-[15px] font-bold text-ink hover:bg-line">
                {s.label}
              </a>
            ))}
          </div>
          {privacy && (
            <p className="mt-10 max-w-[900px] text-[14px] leading-relaxed text-muted">
              Altech Solutions and Consulting S.L. ·{' '}
              <Link href={localizeHref(privacy.href, locale)} className="underline hover:text-ink">
                {privacy.label}
              </Link>
            </p>
          )}
        </Container>
      </section>
    </PageShell>
  )
}
