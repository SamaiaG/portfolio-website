/* Runs after `vite build` (postbuild).
   The site is a single-page app on GitHub Pages, so every route used to get the same
   index.html. LinkedIn, WhatsApp and Slack don't run JavaScript, so they would show the
   home page preview for every link. This writes one static HTML file per route with the
   right <title>, description, canonical and social tags already in it:
     /work                   -> dist/work.html (and dist/work/index.html, see below)
     /work/pentis            -> dist/work/pentis.html
   (GitHub Pages serves /work from work.html without a redirect.)
   It also writes dist/sitemap.xml from the same route list, and small
   redirect pages for the old case study addresses (/collection/<id>). */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { execSync } from 'node:child_process'
import { seoFor, allRoutes, SITE_URL, LEGACY_ROUTES, workPath } from '../src/seo/pages.js'

const root = new URL('..', import.meta.url).pathname
const dist = join(root, 'dist')
const projects = JSON.parse(readFileSync(join(root, 'src/data/projects.json'), 'utf8'))
const imageSizes = JSON.parse(readFileSync(join(root, 'src/data/image-sizes.json'), 'utf8'))
const template = readFileSync(join(dist, 'index.html'), 'utf8')

const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Replace the content/href of one existing tag; fail loudly if index.html lost it
function setAttr(html, tagMatch, attr, value) {
  const re = new RegExp(`(<(?:meta|link)[^>]*${tagMatch}[^>]*\\s${attr}=")[^"]*(")`)
  if (!re.test(html)) throw new Error(`prerender-head: no tag matching ${tagMatch} in index.html`)
  return html.replace(re, `$1${esc(value)}$2`)
}

// Font preloads: only what a page shows above the fold. On the home page
// that is the nav's links (DM Sans), and only where the nav shows them
// (768px and up, src/components/navbar.css); the room on top is its own
// document (an iframe) and can't use this page's preloads, and Playfair
// (headings) only comes further down. Every other page starts with a
// Playfair heading and DM Sans text.
const PLAYFAIR_PRELOAD = /\n\s*<link rel="preload" href="\/fonts\/playfair-display-[^"]+" as="font"[^>]*>/
const DM_SANS_PRELOAD = '<link rel="preload" href="/fonts/dm-sans-latin-wght-normal.woff2" as="font"'
function render(s, route) {
  let html = template.replace(/<title>[^<]*<\/title>/, `<title>${esc(s.title)}</title>`)
  if (route === '/') {
    if (!PLAYFAIR_PRELOAD.test(html) || !html.includes(DM_SANS_PRELOAD)) {
      throw new Error('prerender-head: index.html lost a font preload')
    }
    html = html.replace(PLAYFAIR_PRELOAD, '')
      .replace(DM_SANS_PRELOAD, `${DM_SANS_PRELOAD} media="(min-width: 768px)"`)
  }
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

const routes = allRoutes(projects)
const urls = []
for (const route of routes) {
  const s = seoFor(route, projects, imageSizes)
  const html = render(s, route)
  const file = route === '/' ? join(dist, 'index.html') : join(dist, `${route.slice(1)}.html`)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)

  // noindex pages (Datenschutz, Impressum) get their HTML file but no sitemap entry
  if (s.robots?.includes('noindex')) continue

  const isCase = route.startsWith('/work/')
  const page = route === '/' ? 'Home' : isCase ? 'ProjectPage' : route.slice(1)[0].toUpperCase() + route.slice(2)
  const sources = [`src/pages/${page}.jsx`, ...(isCase || route === '/work' ? ['src/data/projects.json'] : [])]
  urls.push(`  <url>\n    <loc>${s.url}</loc>\n    <lastmod>${lastmod(sources)}</lastmod>\n  </url>`)
}

// /work is a page and also a folder (/work/<case study>). If GitHub Pages treats
// /work as the folder, it serves its index.html: make that the Work page too.
writeFileSync(join(dist, 'work', 'index.html'), render(seoFor('/work', projects, imageSizes), '/work'))

// Old addresses: /collection/<id> -> /work/<id>. A tiny page that forwards
// straight away and tells search engines where the page lives now.
for (const oldId of LEGACY_ROUTES) {
  const to = SITE_URL + workPath(oldId)
  const file = join(dist, 'collection', `${oldId}.html`)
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
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`)

console.log(`prerender-head: ${routes.length} pages + sitemap.xml + ${LEGACY_ROUTES.length} redirects (${SITE_URL})`)
