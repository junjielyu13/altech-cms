import { getPayload } from 'payload'
import config from '@payload-config'
import * as fallback from '@/content/home'
import * as siteFallback from '@/content/site'
import { solutionDetails, type SolutionDetail } from '@/content/solutions'
import { newsArticles, getNewsArticle, type NewsArticle } from '@/content/news'
import { newsSlugAliases } from '@/lib/redirects.mjs'
import { formatNewsDate } from '@/lib/format'
import type {
  ClientLogo,
  NewsCardContent,
  SolutionArea,
  SolutionCardContent,
  StatContent,
} from '@/content/home'

export type { Locale } from '@/content/i18n'
import type { Locale } from '@/content/i18n'

// Decorative, design-owned assets that are NOT editable content: each solution
// area keeps a fixed icon, and the "Emergencias" card is the highlighted one.
const ICON_BY_AREA: Record<SolutionArea, string> = {
  'transport-logistics': '/figma/icon-transporte.svg',
  'emergency-management': '/figma/icon-emergencias.svg',
  'defense-security': '/figma/icon-defensa.svg',
  'urban-services': '/figma/icon-servicios.svg',
}

const SOCIAL_ICON: Record<string, string> = {
  linkedin: '/figma/social-linkedin.svg',
  youtube: '/figma/social-youtube.svg',
}

async function payload() {
  return getPayload({ config })
}

function mediaUrl(media: unknown): string | undefined {
  if (media && typeof media === 'object' && 'url' in media) {
    const url = (media as { url?: string | null }).url
    return url || undefined
  }
  return undefined
}

const formatDate = formatNewsDate

export interface HomeContent {
  hero: { titleLines: string[]; subtitle: string; stats: StatContent[] }
  solutionsIntro: { eyebrow: string; title: string; subtitle: string }
  contactCta: { title: string; subtitle: string; buttonLabel: string; href: string }
}

export async function getHomeContent(locale: Locale): Promise<HomeContent> {
  try {
    const p = await payload()
    const home = (await p.findGlobal({ slug: 'home', locale, fallbackLocale: 'es' })) as any
    const lines = (home?.hero?.headline as string | undefined)
      ?.split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
    const stats = (home?.hero?.stats as Array<{ value?: string; label?: string }> | undefined)
      ?.filter((s) => s?.value)
      .map((s) => ({ value: s.value || '', label: s.label || '' }))
    return {
      hero: {
        titleLines: lines?.length ? lines : fallback.hero.titleLines,
        subtitle: home?.hero?.subtitle || fallback.hero.subtitle,
        stats: stats?.length ? stats : fallback.hero.stats,
      },
      solutionsIntro: {
        eyebrow: home?.solutionsSection?.eyebrow || fallback.solutionsIntro.eyebrow,
        title: home?.solutionsSection?.title || fallback.solutionsIntro.title,
        subtitle: home?.solutionsSection?.subtitle || fallback.solutionsIntro.subtitle,
      },
      contactCta: {
        title: home?.contactCta?.title || fallback.contactCta.title,
        subtitle: home?.contactCta?.subtitle || fallback.contactCta.subtitle,
        buttonLabel: home?.contactCta?.buttonLabel || fallback.contactCta.buttonLabel,
        href: home?.contactCta?.link || fallback.contactCta.href,
      },
    }
  } catch {
    return {
      hero: fallback.hero,
      solutionsIntro: fallback.solutionsIntro,
      contactCta: fallback.contactCta,
    }
  }
}

export async function getSolutions(locale: Locale): Promise<SolutionCardContent[]> {
  try {
    const p = await payload()
    const res = await p.find({
      collection: 'solutions',
      locale,
      fallbackLocale: 'es',
      limit: 8,
      sort: 'order',
    })
    if (!res.docs.length) return fallback.solutions
    return res.docs.map((s: any) => ({
      area: s.area as SolutionArea,
      icon: ICON_BY_AREA[s.area as SolutionArea] || '/figma/icon-transporte.svg',
      title: s.title,
      description: s.excerpt || '',
      href: `/soluciones/${s.slug}`,
      featured: s.area === 'emergency-management',
    }))
  } catch {
    return fallback.solutions
  }
}

/**
 * Full detail page for one solution. Reads the CMS `solutions` doc (hero +
 * repeatable sections) and maps it to the presentation shape; falls back to the
 * static `solutionDetails` entry, and returns null when neither exists (→ 404).
 */
export async function getSolutionDetail(
  slug: string,
  locale: Locale,
): Promise<SolutionDetail | null> {
  const staticDetail = solutionDetails[slug] ?? null
  try {
    const p = await payload()
    const res = await p.find({
      collection: 'solutions',
      locale,
      fallbackLocale: 'es',
      where: { slug: { equals: slug } },
      limit: 1,
      depth: 1,
    })
    const doc = res.docs[0] as any
    if (!doc) return staticDetail

    const sections = (doc.sections as any[] | undefined)
      ?.map((s, i) => ({
        title: (s?.title as string) || '',
        body: (s?.body as string) || '',
        features: ((s?.features as Array<{ text?: string }>) || [])
          .map((f) => f?.text || '')
          .filter(Boolean),
        advantages: ((s?.advantages as Array<{ text?: string }>) || [])
          .map((a) => a?.text || '')
          .filter(Boolean),
        image: mediaUrl(s?.image) || staticDetail?.sections[i]?.image || '/figma/sol-transporte-1.png',
        imageAlt: (s?.title as string) || '',
        imageSide: (i % 2 === 0 ? 'left' : 'right') as 'left' | 'right',
      }))
      .filter((s) => s.title)

    // If the CMS doc has no detail content yet, prefer the static page.
    if (!doc.heroHeadline && !sections?.length) return staticDetail

    return {
      slug,
      area: doc.area as SolutionArea,
      eyebrow: doc.title || staticDetail?.eyebrow || '',
      title: doc.heroHeadline || staticDetail?.title || doc.title || '',
      subtitle: doc.heroSubtitle || staticDetail?.subtitle || doc.excerpt || '',
      heroImage: mediaUrl(doc.heroImage) || staticDetail?.heroImage || '/figma/sol-hero-transporte.png',
      pdfHref: mediaUrl(doc.pdf) || staticDetail?.pdfHref,
      sections: sections?.length ? sections : staticDetail?.sections ?? [],
    }
  } catch {
    return staticDetail
  }
}

/** A news item as listed on the home page and /noticias. */
export interface NewsListItem extends NewsCardContent {
  slug: string
  isoDate: string
  excerpt?: string
}

const ALIASED = new Set(Object.keys(newsSlugAliases as Record<string, string>))

function staticNewsItem(a: NewsArticle, locale: Locale): NewsListItem {
  return {
    slug: a.slug,
    title: a.title,
    isoDate: a.date,
    date: formatDate(a.date, locale) || '',
    image: a.image,
    href: `/noticias/${a.slug}`,
    excerpt: a.excerpt,
  }
}

/**
 * All news, newest first: the articles migrated from the old site
 * (`content/news.ts`) merged with any CMS `news` docs. Seed placeholder docs
 * that duplicate a migrated article (see `newsSlugAliases`) are skipped.
 */
export async function getNewsList(locale: Locale): Promise<NewsListItem[]> {
  const items = newsArticles.map((a) => staticNewsItem(a, locale))
  const known = new Set(items.map((i) => i.slug))
  try {
    const p = await payload()
    const res = await p.find({ collection: 'news', locale, fallbackLocale: 'es', limit: 100, sort: '-date', depth: 1 })
    for (const n of res.docs as any[]) {
      if (!n?.slug || ALIASED.has(n.slug) || known.has(n.slug)) continue
      known.add(n.slug)
      items.push({
        slug: n.slug,
        title: n.title,
        isoDate: n.date || '',
        date: formatDate(n.date, locale) || '',
        image: mediaUrl(n.coverImage) || '/figma/news-thumb.png',
        href: `/noticias/${n.slug}`,
        excerpt: n.excerpt || undefined,
      })
    }
  } catch {
    // CMS unavailable: migrated articles only.
  }
  return items.sort((a, b) => (a.isoDate < b.isoDate ? 1 : a.isoDate > b.isoDate ? -1 : 0))
}

export async function getNews(locale: Locale): Promise<NewsCardContent[]> {
  const list = await getNewsList(locale)
  return list.length ? list.slice(0, 4) : fallback.news
}

export interface NewsDetail {
  slug: string
  title: string
  date: string
  isoDate: string
  image: string
  /** Migrated article body (static). */
  blocks?: NewsArticle['blocks']
  /** CMS article body (Payload lexical rich text). */
  richText?: unknown
  excerpt?: string
}

/** One article by slug: migrated static article first, then the CMS. */
export async function getNewsDetail(slug: string, locale: Locale): Promise<NewsDetail | null> {
  const a = getNewsArticle(slug)
  if (a) {
    return { slug, title: a.title, date: formatDate(a.date, locale) || '', isoDate: a.date, image: a.image, blocks: a.blocks, excerpt: a.excerpt }
  }
  try {
    const p = await payload()
    const res = await p.find({ collection: 'news', locale, fallbackLocale: 'es', where: { slug: { equals: slug } }, limit: 1, depth: 1 })
    const n = res.docs[0] as any
    if (!n) return null
    return {
      slug,
      title: n.title,
      date: formatDate(n.date, locale) || '',
      isoDate: n.date || '',
      image: mediaUrl(n.coverImage) || '/figma/news-thumb.png',
      richText: n.body || undefined,
      excerpt: n.excerpt || undefined,
    }
  } catch {
    return null
  }
}

export async function getClients(locale: Locale): Promise<ClientLogo[]> {
  try {
    const p = await payload()
    const res = await p.find({ collection: 'clients', locale, fallbackLocale: 'es', limit: 12 })
    const mapped = res.docs
      .map((c: any) => ({ src: mediaUrl(c.logo), alt: c.name as string }))
      .filter((c): c is ClientLogo => Boolean(c.src))
    return mapped.length ? mapped : fallback.clients
  } catch {
    return fallback.clients
  }
}

export interface SiteSettingsContent {
  contact: { address: string; email: string; phone: string }
  social: Array<{ label: string; href: string; icon: string }>
}

export async function getSiteSettings(locale: Locale): Promise<SiteSettingsContent> {
  try {
    const p = await payload()
    const s = (await p.findGlobal({ slug: 'site-settings', locale, fallbackLocale: 'es' })) as any
    const social = (s?.social as Array<{ platform?: string; url?: string }> | undefined)
      ?.filter((x) => x?.url && x?.platform)
      .map((x) => ({
        label: x.platform || '',
        href: x.url || '#',
        icon: SOCIAL_ICON[(x.platform || '').toLowerCase()] || '/figma/social-linkedin.svg',
      }))
    return {
      contact: {
        address: s?.address || siteFallback.contact.address,
        email: s?.email || siteFallback.contact.email,
        phone: s?.phone || siteFallback.contact.phone,
      },
      social: social?.length ? social : siteFallback.social,
    }
  } catch {
    return { contact: siteFallback.contact, social: siteFallback.social }
  }
}

export interface JobListing {
  title: string
  location?: string
  applyEmail?: string
}

/** Active job openings from the CMS (empty when none or CMS unavailable). */
export async function getJobs(locale: Locale): Promise<JobListing[]> {
  try {
    const p = await payload()
    const res = await p.find({ collection: 'jobs', locale, fallbackLocale: 'es', where: { active: { equals: true } }, limit: 50 })
    return (res.docs as any[]).map((j) => ({ title: j.title, location: j.location || undefined, applyEmail: j.applyEmail || undefined }))
  } catch {
    return []
  }
}
