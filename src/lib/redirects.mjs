/**
 * Permanent redirects. Plain JS so `next.config.mjs` can import it.
 *  - Old WordPress URLs (altech.es before the migration) → new routes.
 *  - Placeholder news slugs created by `src/seed.ts` → the real migrated article.
 */

/** Seed placeholder news slug → migrated article slug (see src/content/news.ts). */
export const newsSlugAliases = {
  'its-grua-municipal-malaga': 'sistema-its-gestion-grua-malaga',
  'reconocimiento-future-fast-forward': 'altech-recognition-future-fast-forwar',
  'plataforma-dum-municipios-catalanes': 'nueva-plataforma-dum',
  sgsi: 'altech-implementa-con-exito-un-sistema-de-gestion-de-seguridad-de-la-informacion-sgsi',
}

/** Old WordPress article URLs lived at the site root: /<slug>/ */
export const legacyNewsSlugs = [
  'plataforma-logistica-park-guell',
  'app-park-guell-visita-inclusiva',
  'sistema-its-gestion-grua-malaga',
  'altech-recognition-future-fast-forwar',
  'nueva-plataforma-dum',
  'altech-implementa-con-exito-un-sistema-de-gestion-de-seguridad-de-la-informacion-sgsi',
  'nuevo-sistema-de-control-de-accesos-para-el-muelle-de-baleares-del-puerto-de-tarragona',
  'altech-equipa-a-la-ume-con-tecnologia-de-vanguardia-en-colaboracion-con-renault-trucks',
  'altech-pone-en-marcha-el-sistema-its-de-gestion-de-gruas-desarrollado-para-la-emt-de-madrid',
  'altech-desarrolla-el-nuevo-sistema-de-posicionamiento-de-los-vehiculos-de-la-ume',
  'altech-actualiza-y-mejora-los-sistemas-de-control-de-acceso-del-puerto-de-tarragona',
  'altech-inaugura-sus-nuevas-oficinas-en-la-calle-alaba',
]

const pageMoves = {
  '/el-equipo': '/sobre-nosotros/equipo',
  '/historia': '/sobre-nosotros/historia',
  '/politica-de-seguridad-de-la-informacion': '/politica-seguridad-informacion',
  '/transporte-y-logistica': '/soluciones/transporte-y-logistica',
  '/emergencia': '/soluciones/emergencias',
  '/defensa-y-seguridad': '/soluciones/defensa-y-seguridad',
  '/servicios-urbanos': '/soluciones/servicios-urbanos',
}

export function buildRedirects() {
  const out = []
  // Next strips trailing slashes first (trailingSlash: false), so the old
  // WordPress "/slug/" form is covered by the bare source.
  const add = (from, to) => out.push({ source: from, destination: to, permanent: true })
  for (const [from, to] of Object.entries(pageMoves)) add(from, to)
  for (const slug of legacyNewsSlugs) add(`/${slug}`, `/noticias/${slug}`)
  for (const [from, to] of Object.entries(newsSlugAliases)) {
    add(`/noticias/${from}`, `/noticias/${to}`)
    add(`/en/noticias/${from}`, `/en/noticias/${to}`)
    add(`/ca/noticias/${from}`, `/ca/noticias/${to}`)
  }
  return out
}
