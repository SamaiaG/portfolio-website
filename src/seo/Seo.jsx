import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import projects from '../data/projects.json'
import imageSizes from '../data/image-sizes.json'
import { seoFor } from './pages'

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

/* Keeps <title>, description, canonical and the social tags in step with the route.
   The same values are written into static HTML at build time (scripts/prerender-head.mjs). */
export default function Seo() {
  const { pathname } = useLocation()

  useEffect(() => {
    const s = seoFor(pathname, projects, imageSizes)
    document.title = s.title
    meta('description', s.description, 'name')
    setTag('link[rel="canonical"]', 'href', s.url, { tag: 'link', attrs: { rel: 'canonical' } })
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

    // The 404 page should not end up in search results
    const robots = document.head.querySelector('meta[name="robots"]')
    if (s.noindex && !robots) meta('robots', 'noindex', 'name')
    if (!s.noindex && robots) robots.remove()
  }, [pathname])

  return null
}
