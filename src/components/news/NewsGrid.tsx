import Image from 'next/image'
import Link from 'next/link'
import { Container } from '@/components/ui/Container'
import { ChevronRight } from '@/components/ui/icons'
import { getDictionary, localizeHref, type Locale } from '@/content/i18n'
import type { NewsListItem } from '@/lib/data'

/** Full news listing: same card style as the home "Noticias" strip, plus excerpt. */
export function NewsGrid({ items, locale }: { items: NewsListItem[]; locale: Locale }) {
  const t = getDictionary(locale)
  return (
    <section className="bg-surface py-14 lg:py-20">
      <Container>
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((n) => (
            <li key={n.slug}>
              <Link
                href={localizeHref(n.href, locale)}
                className="group flex h-full flex-col overflow-hidden rounded-[30px] bg-white shadow-[var(--shadow-card)] transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="relative h-[230px] w-full overflow-hidden bg-chip">
                  <Image src={n.image} alt="" fill className="object-cover transition-transform duration-300 group-hover:scale-105" sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw" />
                </div>
                <div className="flex flex-1 flex-col gap-4 px-8 py-7">
                  <p className="text-[14px] tracking-[0.6px] text-muted">{n.date}</p>
                  <h2 className="text-[clamp(18px,1.4vw,22px)] font-extrabold leading-snug text-ink">{n.title}</h2>
                  {n.excerpt && <p className="line-clamp-3 text-[15px] leading-relaxed text-body">{n.excerpt}</p>}
                  <span className="mt-auto flex items-center gap-2 pt-2 text-[15px] font-extrabold text-brand">
                    {t.ui.leerMas}
                    <ChevronRight className="h-[11px] w-[6px]" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
