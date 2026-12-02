import type { Metadata } from 'next'
import { localizeHref, type Locale } from '@/content/i18n'
import { siteUrl } from '@/lib/siteConfig'

/** Metadata for a static inner page: title, description, canonical URL and
 *  hreflang alternates (es at the root, en/ca prefixed) — same pattern as the
 *  solution detail pages. `path` is the unprefixed (Spanish) path. */
export function pageMetadata(locale: Locale, path: string, title: string, description?: string): Metadata {
  const url = `${siteUrl}${localizeHref(path, locale)}`
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        es: localizeHref(path, 'es'),
        en: localizeHref(path, 'en'),
        ca: localizeHref(path, 'ca'),
        'x-default': localizeHref(path, 'es'),
      },
    },
    openGraph: { title: `${title} — Altech`, description, url, type: 'website' },
  }
}
