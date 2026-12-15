import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import imageSizes from '../data/image-sizes.json'
import { DICTS, PROJECTS, useLang } from '../i18n'
import { LANGS, OG_LOCALES } from '../i18n/languages'
import { seoFor } from './pages'

const CONTENT = Object.fromEntries(LANGS.map(l => [l, { dict: DICTS[l], projects: PROJECTS[l] }]))

/* Sets the head tag `selector` (already in index.html) to `value`; creates it if missing */
function setTag(selector, attr, value, create) {
  let el = document.head.querySelector(selector)
  if (!el) {
    if (!create) return
    el = document.createElement(create.tag)
    Object.entries(create.attrs).forEach(([k, v]) => el.setAttribute(k, v))
    document.head.appendChild(el)
  }
  el.setAttribute(attr, value)
}
const meta = (key, value, by = 'property') =>
  setTag(`meta[${by}="${key}"]`, 'content', String(value), { tag: 'meta', attrs: { [by]: key } })

/* Replaces every tag matching `selector` with one per item (left as they
   are when they're the same already, e.g. in the prerendered HTML) */
function replaceTags(selector, items, make) {
  const old = [...document.head.querySelectorAll(selector)]
  const tags = items.map(make)
  if (old.length === tags.length && old.every((el, i) => el.isEqualNode(tags[i]))) return
  old.forEach(el => el.remove())
  tags.forEach(el => document.head.appendChild(el))
}

/* Keeps <html lang>, <title>, description, canonical, the hreflang links and
   the social tags in step with the route.
   The same values are written into static HTML at build time (scripts/prerender.mjs). */
export default function Seo() {
  const { pathname } = useLocation()
  const lang = useLang()

  useEffect(() => {
    const s = seoFor(pathname, CONTENT, imageSizes)
    document.documentElement.lang = lang
    document.title = s.title
    meta('description', s.description, 'name')
    setTag('link[rel="canonical"]', 'href', s.url, { tag: 'link', attrs: { rel: 'canonical' } })
    replaceTags('link[rel="alternate"][hreflang]', s.alternates, a => {
      const link = document.createElement('link')
      link.rel = 'alternate'
      link.hreflang = a.hreflang
      link.href = a.href
      return link
    })
    meta('og:locale', s.ogLocale)
    replaceTags('meta[property="og:locale:alternate"]',
      s.alternates.length ? Object.values(OG_LOCALES).filter(l => l !== s.ogLocale) : [],
      locale => {
        const el = document.createElement('meta')
        el.setAttribute('property', 'og:locale:alternate')
        el.setAttribute('content', locale)
        return el
      })
    meta('og:title', s.title)
    meta('og:description', s.ogDescription)
    meta('og:url', s.url)
    meta('og:image', s.image.url)
    meta('og:image:width', s.image.width)
    meta('og:image:height', s.image.height)
    meta('og:image:alt', s.image.alt)
    meta('twitter:title', s.title, 'name')
    meta('twitter:description', s.ogDescription, 'name')
    meta('twitter:image', s.image.url, 'name')

    // Pages that should not end up in search results (404, legal pages)
    const robots = document.head.querySelector('meta[name="robots"]')
    if (s.robots) meta('robots', s.robots, 'name')
    else if (robots) robots.remove()
  }, [pathname, lang])

  return null
}
