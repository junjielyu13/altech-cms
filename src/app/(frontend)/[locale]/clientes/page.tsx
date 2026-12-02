import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { PageShell } from '@/components/page/PageShell'
import { Container } from '@/components/ui/Container'
import { clientList } from '@/content/clients'
import { getDictionary, isLocale } from '@/content/i18n'
import { pageMetadata } from '@/lib/pageMeta'

export const dynamic = 'force-dynamic'
type Params = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const t = getDictionary(locale).pages.clientes
  return pageMetadata(locale, '/clientes', t.title, t.subtitle)
}

export default async function ClientsPage({ params }: Params) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const t = getDictionary(locale).pages.clientes
  return (
    <PageShell locale={locale} title={t.title} subtitle={t.subtitle}>
      <section className="bg-white py-14 lg:py-20">
        <Container>
          <ul className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {clientList.map((c) => (
              <li key={c.logo} className="flex aspect-[3/2] items-center justify-center rounded-[20px] border border-line bg-white p-5">
                <div className="relative h-full w-full">
                  <Image src={c.logo} alt={c.name} title={c.name} fill className="object-contain" sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw" />
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </PageShell>
  )
}
