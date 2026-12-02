import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { ContactCta } from '@/components/home/ContactCta'
import { PageHero } from '@/components/page/PageHero'
import { getHomeContent, getSiteSettings } from '@/lib/data'
import type { Locale } from '@/content/i18n'

/** Chrome shared by the static inner pages: header, red hero, body, the
 *  "Contacta con nosotros" CTA and the footer (CMS-driven where available). */
export async function PageShell({
  locale,
  eyebrow,
  title,
  subtitle,
  heroImage,
  showCta = true,
  children,
}: {
  locale: Locale
  eyebrow?: string
  title: string
  subtitle?: string
  heroImage?: string
  showCta?: boolean
  children: React.ReactNode
}) {
  const [home, site] = await Promise.all([getHomeContent(locale), getSiteSettings(locale)])
  return (
    <>
      <Header locale={locale} />
      <main>
        <PageHero eyebrow={eyebrow} title={title} subtitle={subtitle} image={heroImage} />
        {children}
        {showCta && <ContactCta locale={locale} cta={home.contactCta} />}
      </main>
      <Footer locale={locale} contact={site.contact} social={site.social} />
    </>
  )
}
