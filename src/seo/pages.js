/* Page titles, descriptions and social preview tags for every route.
   Used in two places so they always match:
   - src/seo/Seo.jsx updates the tags while you click around the site
   - scripts/prerender-head.mjs writes them into a static HTML file per route
     at build time, because LinkedIn, WhatsApp and Slack don't run JavaScript */

/* Page titles, descriptions and social preview tags for every route, in
   both languages. Used in two places so they always match:
   - src/seo/Seo.jsx updates the tags while you click around the site
   - scripts/prerender-head.mjs writes them into a static HTML file per route
     at build time, because LinkedIn, WhatsApp and Slack don't run JavaScript
   The texts are seo.* in src/i18n/<lang>.json; only the legal pages (German,
   one address for both languages) keep theirs here.
   Every page in both languages links to its other version (hreflang en, de,
   and x-default → English). */
import { LANGS, DEFAULT_LANG, OG_LOCALES, normalizePath, langOfPath, stripLang, localePath } from '../i18n/languages.js'

export const SITE_URL = 'https://samaiagahramanov.de'
export const SITE_NAME = 'Samaia Gahramanov'

/* Pages in both languages: path without /de → their group in seo.* */
const PAGE_KEYS = {
  '/': 'home',
  '/work': 'work',
  '/explorations': 'explorations',
  '/explorations/room': 'room',
  '/about': 'about',
  '/contact': 'contact',
}

// Legal pages (German, one address): reachable, but kept out of search
// results (and out of the sitemap) so they don't show up instead of the
// portfolio. No hreflang: there is no other language version.
const LEGAL = {
  '/datenschutz': {
    title: `Datenschutzerklärung – ${SITE_NAME}`,
    description: 'Datenschutzerklärung für samaiagahramanov.de.',
    robots: 'noindex, follow',
  },
  '/impressum': {
    title: `Impressum – ${SITE_NAME}`,
    description: 'Impressum (Angaben gemäß § 5 DDG) für samaiagahramanov.de.',
    robots: 'noindex, follow',
  },
}

// Keep descriptions under ~155 characters: use the first sentence if the text is longer
function shorten(text = '') {
  if (text.length <= 155) return text
  const first = text.match(/^.*?[.!?](\s|$)/)?.[0].trim()
  return first && first.length <= 155 ? first : text.slice(0, 152).replace(/\s+\S*$/, '') + '…'
}

export const liveProjects = projects => projects.filter(p => p.status === 'live')

const urlOf = path => (path === '/' ? `${SITE_URL}/` : SITE_URL + path)

/* t() over one dictionary, English as the fallback (the same lookup as
   src/i18n, without React) */
const lookup = (dict, key) => key.split('.').reduce((v, k) => (v == null ? undefined : v[k]), dict)
const translator = (dict, fallback) => (key, vars = {}) => {
  const value = lookup(dict, key) ?? lookup(fallback, key) ?? key
  return value.replace(/\{(\w+)\}/g, (m, name) => (name in vars ? String(vars[name]) : m))
}

/* Every route that gets its own static HTML file: each page in both
   languages, then the legal pages */
export function allRoutes(projects) {
  const bases = [...Object.keys(PAGE_KEYS), ...liveProjects(projects).map(p => `/work/${p.id}`)]
  return [...LANGS.flatMap(lang => bases.map(base => localePath(base, lang))), ...Object.keys(LEGAL)]
}

/* Case studies used to live at /collection/<id>; one id changed too.
   Old links are sent to the new address (src/App.jsx, and static redirect
   pages written at build time by scripts/prerender-head.mjs). */
export const LEGACY_IDS = {
  'side-by-side-redesign': 'side-by-side',
}
export const LEGACY_ROUTES = ['tierheim-helenenhof', 'pentis', 'side-by-side-redesign']
export const workPath = oldId => `/work/${LEGACY_IDS[oldId] || oldId}`

/* Tags for one path.
   content: { en: { dict, projects }, de: { dict, projects } } (src/i18n/<lang>.json
   and src/data/projects.<lang>.json). imageSizes is src/data/image-sizes.json
   ({ path: [w, h] }).
   Returns the tags plus lang (for <html lang>), ogLocale and alternates
   ([{ hreflang, href }], empty on the legal pages and the 404 page). */
export function seoFor(pathname, content, imageSizes = {}) {
  const path = normalizePath(pathname)
  const en = content[DEFAULT_LANG].dict

  if (LEGAL[path]) {
    const page = LEGAL[path]
    return {
      ...page, ogDescription: page.description, url: urlOf(path),
      image: defaultImage(translator(en)), lang: 'de', ogLocale: OG_LOCALES.de, alternates: [],
    }
  }

  const lang = langOfPath(path)
  const base = stripLang(path)
  const { dict, projects } = content[lang]
  const t = translator(dict, en)
  const key = PAGE_KEYS[base]
  let page = key && {
    title: t(`seo.${key}.title`),
    description: t(`seo.${key}.description`),
    // optional (only Home has its own)
    ogDescription: lookup(dict, `seo.${key}.ogDescription`) ?? lookup(en, `seo.${key}.ogDescription`),
  }
  let image = defaultImage(t)

  const slug = base.match(/^\/work\/([^/]+)$/)?.[1]
  if (slug) {
    const p = liveProjects(projects).find(x => x.id === slug)
    if (p) {
      const caseTitle = lookup(dict, `seo.caseTitles.${p.id}`) ?? lookup(en, `seo.caseTitles.${p.id}`) ?? p.title
      page = { title: t('seo.caseTitle', { title: caseTitle }), description: shorten(p.shortDescription) }
      // The case study's hero is the preview image when it is big enough
      const hero = p.heroImage || p.cardImage
      const size = imageSizes[hero]
      if (hero && size && size[0] >= 1200) {
        image = { url: SITE_URL + encodeURI(hero), width: size[0], height: size[1], alt: t('seo.caseImageAlt', { title: p.title }) }
      }
    }
  }

  const shared = { lang, ogLocale: OG_LOCALES[lang], image }
  if (!page) {
    const description = t('seo.notFound.description')
    return { ...shared, title: t('seo.notFound.title'), description, ogDescription: description, robots: 'noindex', url: urlOf(path), alternates: [] }
  }
  return {
    ...page,
    ...shared,
    ogDescription: page.ogDescription || page.description,
    url: urlOf(path),
    alternates: [
      ...LANGS.map(l => ({ hreflang: l, href: urlOf(localePath(base, l)) })),
      { hreflang: 'x-default', href: urlOf(localePath(base, DEFAULT_LANG)) },
    ],
  }
}

/* Link preview image: public/og-image.jpg (1200 × 630), made from Preview_Image/ */
function defaultImage(t) {
  return { url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630, alt: t('seo.defaultImageAlt') }
}
