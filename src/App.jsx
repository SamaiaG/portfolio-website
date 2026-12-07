import { BrowserRouter, Routes, Route, Navigate, useParams, useLocation } from 'react-router-dom'
import { useEffect, useRef } from 'react'

/* New page: start at the top, or at #section when the link has one
   (e.g. the room's shelf links to /about#skills).
   After a link to another page (not on the first load), focus moves to the
   new page's <main>, so keyboard users continue there and screen readers
   start reading the new page. */
function ScrollToTop() {
  const { pathname, hash } = useLocation()
  const firstLoad = useRef(true)
  useEffect(() => {
    const isFirst = firstLoad.current
    firstLoad.current = false
    if (!hash) {
      window.scrollTo(0, 0)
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
  }, [pathname, hash])
  return null
}
import Home from './pages/Home'
import Work from './pages/Work'
import Explorations from './pages/Explorations'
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
import projects from './data/projects.json'

function ProjectRoute() {
  const { slug } = useParams()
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

export default function App() {
  return (
    <BrowserRouter>
      <SkipLink to="main">Skip to content</SkipLink>
      <ScrollToTop />
      <Seo />
      <PageViews />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work" element={<Work />} />
        <Route path="/explorations" element={<Explorations />} />
        <Route path="/about" element={<About />} />
        <Route path="/work/:slug" element={<ProjectRoute />} />
        <Route path="/collection/:slug" element={<LegacyProjectRoute />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/datenschutz" element={<Datenschutz />} />
        <Route path="/impressum" element={<Impressum />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
