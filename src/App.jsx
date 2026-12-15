import { BrowserRouter, Routes, Route, Navigate, useParams, useLocation } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import { useLang, useT, useProjects } from './i18n'

/* New page: start at the top, or at #section when the link has one
   (e.g. the room's shelf links to /about#skills).
   After a link to another page (not on the first load), focus moves to the
   new page's <main>, so keyboard users continue there and screen readers
   start reading the new page.
   Switching language counts as a new page too (on Impressum and Datenschutz
   only the language changes, not the address). */
function ScrollToTop() {
  const { pathname, hash } = useLocation()
  const lang = useLang()
  const firstLoad = useRef(true)
  useEffect(() => {
    const isFirst = firstLoad.current
    firstLoad.current = false
    if (!hash) {
      // instant: html has scroll-behavior: smooth (for #links on a page),
      // which would otherwise scroll up through the new page
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      if (!isFirst) document.getElementById('main')?.focus({ preventScroll: true })
      return
    }
    // wait a frame so the page has rendered its sections
    const id = decodeURIComponent(hash.slice(1))
    const frame = requestAnimationFrame(() => {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ block: 'start' })
      else window.scrollTo(0, 0)
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash, lang])
  return null
}
import Home from './pages/Home'
import Work from './pages/Work'
import Explorations from './pages/Explorations'
import Room from './pages/Room'
import About from './pages/About'
import Contact from './pages/Contact'
import ProjectPage from './pages/ProjectPage'
import PageNotFound from './pages/PageNotFound'
import Datenschutz from './pages/Datenschutz'
import Impressum from './pages/Impressum'
import PageViews from './components/PageViews'
import SkipLink from './components/SkipLink'
import Seo from './seo/Seo'
import { workPath } from './seo/pages'

function ProjectRoute() {
  const { slug } = useParams()
  const projects = useProjects()
  const project = projects.find(p => p.id === slug)
  if (!project || project.status !== 'live') return <PageNotFound />
  return <ProjectPage project={project} />
}

/* Old case study links (/collection/...), e.g. ones already shared: send to /work/... */
function LegacyProjectRoute() {
  const { slug } = useParams()
  const { search, hash } = useLocation()
  // keep ?ref= / utm_source, so GoatCounter still sees where the visit came from
  return <Navigate to={workPath(slug) + search + hash} replace />
}

function MainSkipLink() {
  const t = useT()
  return <SkipLink to="main">{t('common.skipToContent')}</SkipLink>
}

/* Pages that exist in both languages: English at /<path>, German at
   /de/<path> (src/i18n/languages.js). Each page takes its language from the
   URL (useLang in src/i18n). */
const PAGES = [
  ['', <Home />],
  ['work', <Work />],
  ['work/:slug', <ProjectRoute />],
  ['explorations', <Explorations />],
  ['explorations/room', <Room />],
  ['about', <About />],
  ['contact', <Contact />],
]

export default function App() {
  return (
    <BrowserRouter>
      <MainSkipLink />
      <ScrollToTop />
      <Seo />
      <PageViews />
      <Routes>
        {PAGES.map(([path, page]) => <Route key={path} path={`/${path}`} element={page} />)}
        <Route path="/de">
          {PAGES.map(([path, page]) => path
            ? <Route key={path} path={path} element={page} />
            : <Route key="index" index element={page} />)}
          {/* unknown /de/... addresses: the 404 page in German */}
          <Route path="*" element={<PageNotFound />} />
        </Route>
        <Route path="/collection/:slug" element={<LegacyProjectRoute />} />
        {/* one address for both languages (they're German already) */}
        <Route path="/datenschutz" element={<Datenschutz />} />
        <Route path="/impressum" element={<Impressum />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
