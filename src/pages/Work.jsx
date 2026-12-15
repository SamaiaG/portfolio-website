// Work overview: header, then all projects as cards (the same WorkCard as
// Home's "Selected work"), then the compact footer (CompactFooter).
// Styles: src/pages/work.css.
import './work.css'
import Navbar from '../components/Navbar'
import CompactFooter from '../components/CompactFooter'
import WorkCard from '../components/WorkCard'
import { useProjects, useT } from '../i18n'

const ORDER = ['tierheim-helenenhof', 'pentis', 'side-by-side', 'bracekit']

export default function Work() {
  const t = useT()
  const allProjects = useProjects()
  const projects = ORDER.map(id => allProjects.find(p => p.id === id)).filter(Boolean)
  return (
    <div className="work-screen">
      <Navbar />

      <main id="main" tabIndex={-1} className="work-page">
        <div className="container">
          <header className="work-head hero-enter">
            <h1 className="work-title">{t('work.title')}</h1>
            <p className="work-desc">
              {t('work.desc')}
            </p>
          </header>

          {/* h2 titles: straight under the page's h1 */}
          <ul className="work-list hero-enter hero-enter--image" aria-label={t('work.ariaList')}>
            {projects.map((p, i) => <WorkCard key={p.id} project={p} headingLevel={2} first={i === 0} />)}
          </ul>
        </div>
      </main>

      <CompactFooter />
    </div>
  )
}
