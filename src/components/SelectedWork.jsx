// Home: "Selected work". Three case studies, each card one link to its page.
// Texts: homeTitle / homeMeta / homeSummary in src/data/projects.<lang>.json.
// Card: WorkCard.jsx (shared with the Work page). Styles: src/pages/home.css.
import { useProjects, useT } from '../i18n'
import WorkCard from './WorkCard'

const ORDER = ['tierheim-helenenhof', 'pentis', 'side-by-side']

export default function SelectedWork() {
  const t = useT()
  const allProjects = useProjects()
  const projects = ORDER.map(id => allProjects.find(p => p.id === id)).filter(Boolean)
  return (
    <section id="work" className="home-section home-section--surface" aria-labelledby="work-title">
      <div className="container">
        <h2 id="work-title" className="home-section__title">
          {t('home.work.title')}
          <span className="home-section__title-second"> {t('home.work.titleSecond')}</span>
        </h2>
        <ul className="work-grid">
          {projects.map(p => <WorkCard key={p.id} project={p} />)}
        </ul>
      </div>
    </section>
  )
}
