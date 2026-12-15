/* Languages and their URLs. Plain functions, no React and no JSON imports,
   so the build script (scripts/prerender-head.mjs) can use them too.

   English lives at the current URLs (/, /work, /work/pentis, …), German
   under /de (/de, /de/work, /de/work/pentis, …). English is the default:
   nothing is remembered and nobody is redirected by browser language.
   Impressum and Datenschutz exist once (they are German already) and are
   linked from both languages. */

export const LANGS = ['en', 'de']
export const DEFAULT_LANG = 'en'

/* How each language names itself (the switch shows these in their own
   language, whatever the page's language is, so they're not translated) */
export const LANG_NAMES = {
  en: { short: 'EN', name: 'English' },
  de: { short: 'DE', name: 'Deutsch' },
}

export const OG_LOCALES = { en: 'en_US', de: 'de_DE' }

/* Pages that exist once, for both languages */
export const SHARED_PATHS = ['/impressum', '/datenschutz']

const DE_PREFIX = /^\/de(?=\/|$)/

/* "/work/" → "/work", "" → "/" */
export const normalizePath = path => path.replace(/\/+$/, '') || '/'

/* Language of a URL: German under /de, English everywhere else */
export const langOfPath = path => (DE_PREFIX.test(path) ? 'de' : 'en')

/* The path without its language prefix: "/de/work" → "/work", "/de" → "/" */
export const stripLang = path => normalizePath(normalizePath(path).replace(DE_PREFIX, ''))

export const isSharedPath = path => SHARED_PATHS.includes(normalizePath(path))

/* A site path in one language: localePath('/work', 'de') → "/de/work".
   Accepts a path with or without a language prefix, with ?query and #hash.
   Shared pages (Impressum, Datenschutz) keep their one address. */
export function localePath(to, lang) {
  const at = to.search(/[?#]/)
  const path = at === -1 ? to : to.slice(0, at)
  const rest = at === -1 ? '' : to.slice(at)
  const base = stripLang(path)
  if (lang !== 'de' || SHARED_PATHS.includes(base)) return base + rest
  return (base === '/' ? '/de' : `/de${base}`) + rest
}
