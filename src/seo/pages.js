/* Page titles, descriptions and social preview tags for every route.
   Used in two places so they always match:
   - src/seo/Seo.jsx updates the tags while you click around the site
   - scripts/prerender-head.mjs writes them into a static HTML file per route
     at build time, because LinkedIn, WhatsApp and Slack don't run JavaScript */

export const SITE_URL = 'https://samaiagahramanov.de'
export const SITE_NAME = 'Samaia Gahramanov'
// Link preview image: public/og-image.jpg (1200 × 630), made from Preview_Image/
export const DEFAULT_IMAGE = { url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630, alt: 'Samaia Gahramanov, UX/UI Designer' }

const HOME = {
  title: 'Samaia Gahramanov – UX/UI Designer',
  description: 'UX/UI designer near Cologne. I take projects from first research to a live product: user research, prototyping, usability testing and Webflow builds.',
  ogDescription: 'From first research to a live product. Case studies, process and results.',
}

const PAGES = {
  '/': HOME,
  '/work': {
    title: `Work – ${SITE_NAME}`,
    description: 'Case studies: a live website redesign for an animal shelter, a released desktop game and a mobile app concept.',
  },
  '/explorations': {
    title: `Explorations – ${SITE_NAME}`,
    description: 'Small things I made with HTML and CSS: illustrations, animations and experiments.',
  },
  '/about': {
    title: `About – ${SITE_NAME}`,
    description: 'UX/UI designer with a background in applied computer science and software testing, based near Cologne.',
  },
  '/contact': {
    title: `Contact – ${SITE_NAME}`,
    description: 'Get in touch about a project, a role or a collaboration.',
  },
  // Legal pages (German): reachable, but kept out of search results (and out
  // of the sitemap) so they don't show up instead of the portfolio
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

// Case study titles (the description comes from the project's shortDescription)
const CASE_TITLES = {
  'tierheim-helenenhof': 'Tierheim Helenenhof: website redesign',
  'pentis': 'Pentis: game UX and release',
  'side-by-side': 'SideBySide: mobile app redesign',
}

const NOT_FOUND = {
  title: `Page not found – ${SITE_NAME}`,
  description: 'This page does not exist. Go back to the home page or see the work.',
  robots: 'noindex',
}

// Keep descriptions under ~155 characters: use the first sentence if the text is longer
function shorten(text = '') {
  if (text.length <= 155) return text
  const first = text.match(/^.*?[.!?](\s|$)/)?.[0].trim()
  return first && first.length <= 155 ? first : text.slice(0, 152).replace(/\s+\S*$/, '') + '…'
}

export const liveProjects = projects => projects.filter(p => p.status === 'live')

/* Every route that gets its own static HTML file and a sitemap entry */
export function allRoutes(projects) {
  return [...Object.keys(PAGES), ...liveProjects(projects).map(p => `/work/${p.id}`)]
}

/* Case studies used to live at /collection/<id>; one id changed too.
   Old links are sent to the new address (src/App.jsx, and static redirect
   pages written at build time by scripts/prerender-head.mjs). */
export const LEGACY_IDS = {
  'side-by-side-redesign': 'side-by-side',
}
export const LEGACY_ROUTES = ['tierheim-helenenhof', 'pentis', 'side-by-side-redesign']
export const workPath = oldId => `/work/${LEGACY_IDS[oldId] || oldId}`

/* Tags for one path. imageSizes is src/data/image-sizes.json ({ path: [w, h] }) */
export function seoFor(pathname, projects, imageSizes = {}) {
  const path = pathname.replace(/\/+$/, '') || '/'
  let page = PAGES[path]
  let image = DEFAULT_IMAGE

  const slug = path.match(/^\/work\/([^/]+)$/)?.[1]
  if (slug) {
    const p = liveProjects(projects).find(x => x.id === slug)
    if (p) {
      page = { title: `${CASE_TITLES[p.id] || p.title} – ${SITE_NAME}`, description: shorten(p.shortDescription) }
      // The case study's hero is the preview image when it is big enough
      const hero = p.heroImage || p.cardImage
      const size = imageSizes[hero]
      if (hero && size && size[0] >= 1200) {
        image = { url: SITE_URL + encodeURI(hero), width: size[0], height: size[1], alt: `${p.title}: final design shown on screen` }
      }
    }
  }

  if (!page) return { ...NOT_FOUND, url: SITE_URL + path, ogDescription: NOT_FOUND.description, image }
  return {
    ...page,
    ogDescription: page.ogDescription || page.description,
    url: path === '/' ? `${SITE_URL}/` : SITE_URL + path,
    image,
  }
}
