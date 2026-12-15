/* Runs after `npm run build` (postbuild), which makes the site (dist/) and a
   server copy of it (dist-ssr/, src/entry-server.jsx).
   Writes one static HTML file per route, both languages, with the whole page
   in it: the right <title>, description, canonical and social tags (LinkedIn,
   WhatsApp and Slack don't run JavaScript), and the page itself (headings,
   text, links), so it's there before any JavaScript runs. In the browser,
   React takes over that HTML (hydration, src/main.jsx):
     /work                   -> dist/work.html (and dist/work/index.html, see below)
     /work/pentis            -> dist/work/pentis.html
     /de/work/pentis         -> dist/de/work/pentis.html
   (GitHub Pages serves /work from work.html without a redirect.)
   Each file also gets its <html lang> and hreflang links to the page in the
   other language (src/seo/pages.js).
   It also writes dist/sitemap.xml from the same route list, and small
   redirect pages for old addresses (/collection/<id>, /impressum, /datenschutz). */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { execSync } from 'node:child_process'
import { seoFor, allRoutes, SITE_URL, LEGACY_ROUTES, workPath } from '../src/seo/pages.js'
import { LANGS, OG_LOCALES, langOfPath, stripLang } from '../src/i18n/languages.js'
import { render as renderPage } from '../dist-ssr/entry-server.js'

const root = new URL('..', import.meta.url).pathname
const dist = join(root, 'dist')
const readJson = file => JSON.parse(readFileSync(join(root, file), 'utf8'))
// per language: the dictionary (src/i18n) and the projects
const content = Object.fromEntries(LANGS.map(l => [l, {
  dict: readJson(`src/i18n/${l}.json`),
  projects: readJson(`src/data/projects.${l}.json`),
}]))
const projects = content.en.projects
const imageSizes = JSON.parse(readFileSync(join(root, 'src/data/image-sizes.json'), 'utf8'))
const template = readFileSync(join(dist, 'index.html'), 'utf8')

const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Replace the content/href of one existing tag; fail loudly if index.html lost it
function setAttr(html, tagMatch, attr, value) {
  const re = new RegExp(`(<(?:meta|link)[^>]*${tagMatch}[^>]*\\s${attr}=")[^"]*(")`)
  if (!re.test(html)) throw new Error(`prerender: no tag matching ${tagMatch} in index.html`)
  return html.replace(re, `$1${esc(value)}$2`)
}

// the page's head (s: its tags from seoFor) and body (the app at that route)
function render(s, route) {
  let html = template.replace(/<title>[^<]*<\/title>/, `<title>${esc(s.title)}</title>`)
  if (!html.includes('<div id="root"></div>')) throw new Error('prerender: no empty <div id="root"> in index.html')
  // data-route: src/main.jsx hydrates only when it matches the address
  html = html.replace('<div id="root"></div>', () => `<div id="root" data-route="${esc(route)}">${renderPage(route)}</div>`)
  const tags = [
    ['name="description"', 'content', s.description],
    ['rel="canonical"', 'href', s.url],
    ['property="og:title"', 'content', s.title],
    ['property="og:description"', 'content', s.ogDescription],
    ['property="og:url"', 'content', s.url],
    ['property="og:image"', 'content', s.image.url],
    ['property="og:image:width"', 'content', s.image.width],
    ['property="og:image:height"', 'content', s.image.height],
    ['property="og:image:alt"', 'content', s.image.alt],
    ['name="twitter:title"', 'content', s.title],
    ['name="twitter:description"', 'content', s.ogDescription],
    ['name="twitter:image"', 'content', s.image.url],
  ]
  for (const [match, attr, value] of tags) html = setAttr(html, match, attr, value)
  html = html.replace(/<html lang="[^"]*"/, `<html lang="${s.lang}"`)
  html = setAttr(html, 'property="og:locale"', 'content', s.ogLocale)
  // hreflang: the page in each language (not on the legal and 404 pages)
  const head = []
  for (const a of s.alternates) head.push(`<link rel="alternate" hreflang="${a.hreflang}" href="${esc(a.href)}" />`)
  if (s.alternates.length) {
    for (const l of Object.values(OG_LOCALES)) {
      if (l !== s.ogLocale) head.push(`<meta property="og:locale:alternate" content="${l}" />`)
    }
  }
  if (head.length) html = html.replace(/(<link rel="canonical"[^>]*>)/, `$1\n    ${head.join('\n    ')}`)
  if (s.robots) html = html.replace('</head>', `    <meta name="robots" content="${esc(s.robots)}" />\n  </head>`)
  return html
}

// Last change to each page's content, from git (falls back to today)
function lastmod(files) {
  try {
    const d = execSync(`git log -1 --format=%cs -- ${files.join(' ')}`, { cwd: root }).toString().trim()
    if (d) return d
  } catch { /* not a git checkout */ }
  return new Date().toISOString().slice(0, 10)
}

// pages whose component isn't named after the path
const PAGE_FILES = { '/': 'Home', '/explorations/room': 'Room', '/legal-notice': 'Impressum', '/privacy': 'Datenschutz' }
const LEGAL_TEXTS = {
  '/legal-notice': { en: 'impressum.en.md', de: 'impressum.md' },
  '/privacy': { en: 'privacy.en.md', de: 'datenschutz.md' },
}

const routes = allRoutes(projects)
const urls = []
for (const route of routes) {
  const s = seoFor(route, content, imageSizes)
  const html = render(s, route)
  const file = route === '/' ? join(dist, 'index.html') : join(dist, `${route.slice(1)}.html`)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)

  // noindex pages (the legal pages) get their HTML file but no sitemap entry
  if (s.robots?.includes('noindex')) continue

  const lang = langOfPath(route)
  const base = stripLang(route)
  const isCase = base.startsWith('/work/')
  const pageFile = PAGE_FILES[base] ?? (isCase ? 'ProjectPage' : base.slice(1)[0].toUpperCase() + base.slice(2))
  const sources = [
    `src/pages/${pageFile}.jsx`, `src/i18n/${lang}.json`,
    ...(LEGAL_TEXTS[base] ? [`src/content/${LEGAL_TEXTS[base][lang]}`] : []),
    ...(isCase || base === '/work' ? [`src/data/projects.${lang}.json`] : []),
    ...(isCase ? [`src/data/case-studies/${lang}/${base.slice(6)}.js`] : []),
  ]
  const alternates = s.alternates.map(a => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${esc(a.href)}" />`)
  urls.push(`  <url>\n    <loc>${s.url}</loc>\n${alternates.map(a => a + '\n').join('')}    <lastmod>${lastmod(sources)}</lastmod>\n  </url>`)
}

// /work, /de and /de/work are pages and also folders (/work/<case study>,
// /de/<page>). If GitHub Pages treats one as the folder, it serves its
// index.html: make that the page too.
for (const route of ['/work', '/de', '/de/work']) {
  writeFileSync(join(dist, route.slice(1), 'index.html'), render(seoFor(route, content, imageSizes), route))
}

// Old addresses: a tiny page that forwards straight away (keeping #section)
// and tells search engines where the page lives now.
//   /collection/<id> -> /work/<id>
//   /impressum, /datenschutz (German only before) -> /de/impressum, /de/datenschutz
const REDIRECTS = [
  ...LEGACY_ROUTES.map(oldId => [`/collection/${oldId}`, workPath(oldId)]),
  ['/impressum', '/de/impressum'],
  ['/datenschutz', '/de/datenschutz'],
]
for (const [from, path] of REDIRECTS) {
  const to = SITE_URL + path
  const file = join(dist, `${from.slice(1)}.html`)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Moved – Samaia Gahramanov</title>
<link rel="canonical" href="${to}">
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0; url=${to}">
<script>location.replace(${JSON.stringify(to)} + location.hash)</script>
</head>
<body><p>This page has moved to <a href="${to}">${to}</a>.</p></body>
</html>
`)
}

writeFileSync(join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`)

console.log(`prerender: ${routes.length} pages + sitemap.xml + ${REDIRECTS.length} redirects (${SITE_URL})`)
