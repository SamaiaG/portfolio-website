import { BrowserRouter, Routes, Route, Navigate, useParams, useLocation } from 'react-router-dom'
import { useEffect } from 'react'

/* New page: start at the top, or at #section when the link has one
   (e.g. the room's shelf links to /about#skills) */
function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) { window.scrollTo(0, 0); return }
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
import { ContactProvider } from './context/ContactContext'
import ContactOverlay from './components/ContactOverlay'
import SayHelloSticky from './components/SayHelloSticky'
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
  const { hash } = useLocation()
  return <Navigate to={workPath(slug) + hash} replace />
}

export default function App() {
  return (
    <ContactProvider>
<BrowserRouter>
        <ScrollToTop />
        <Seo />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/explorations" element={<Explorations />} />
          <Route path="/about" element={<About />} />
          <Route path="/work/:slug" element={<ProjectRoute />} />
          <Route path="/collection/:slug" element={<LegacyProjectRoute />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
        <SayHelloSticky />
      </BrowserRouter>
      <ContactOverlay />
    </ContactProvider>
  )
}
