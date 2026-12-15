/* Languages and their URLs. Plain functions, no React and no JSON imports,
   so the build script (scripts/prerender-head.mjs) can use them too.

   English lives at the current URLs (/, /work, /work/pentis, …), German
   under /de (/de, /de/work, /de/work/pentis, …). English is the default:
   nothing is remembered and nobody is redirected by browser language.
   A few pages have their own German address: /legal-notice is
   /de/impressum, /privacy is /de/datenschutz (DE_SLUGS). */

export const LANGS = ['en', 'de']
export const DEFAULT_LANG = 'en'

/* How each language names itself (the switch shows these in their own
   language, whatever the page's language is, so they're not translated) */
export const LANG_NAMES = {
  en: { short: 'EN', name: 'English' },
  de: { short: 'DE', name: 'Deutsch' },
}

export const OG_LOCALES = { en: 'en_US', de: 'de_DE' }

/* English path → German path (under /de), where the German page has its
   own name. Every other page has the same path in both languages. */
export const DE_SLUGS = {
  '/legal-notice': '/impressum',
  '/privacy': '/datenschutz',
}
const EN_SLUGS = Object.fromEntries(Object.entries(DE_SLUGS).map(([en, de]) => [de, en]))

const DE_PREFIX = /^\/de(?=\/|$)/

/* "/work/" → "/work", "" → "/" */
export const normalizePath = path => path.replace(/\/+$/, '') || '/'

/* Language of a URL: German under /de, English everywhere else */
export const langOfPath = path => (DE_PREFIX.test(path) ? 'de' : 'en')

/* The page's English path: "/de/work" → "/work", "/de" → "/",
   "/de/impressum" → "/legal-notice" */
export function stripLang(path) {
  const p = normalizePath(path)
  if (!DE_PREFIX.test(p)) return p
  const base = normalizePath(p.replace(DE_PREFIX, ''))
  return EN_SLUGS[base] ?? base
}

/* A site path in one language: localePath('/work', 'de') → "/de/work",
   localePath('/privacy', 'de') → "/de/datenschutz".
   Accepts a path with or without a language prefix, with ?query and #hash. */
export function localePath(to, lang) {
  const at = to.search(/[?#]/)
  const path = at === -1 ? to : to.slice(0, at)
  const rest = at === -1 ? '' : to.slice(at)
  const base = stripLang(path)
  if (lang !== 'de') return base + rest
  const de = DE_SLUGS[base] ?? base
  return (de === '/' ? '/de' : `/de${de}`) + rest
}
