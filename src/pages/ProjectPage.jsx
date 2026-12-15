import ReadingProgress from '../components/ReadingProgress'
import Navbar from '../components/Navbar'
import CompactFooter from '../components/CompactFooter'
import { useCaseStudies, useProjects } from '../i18n'
import DecisionLed from '../components/case-study/DecisionLed'
import PageNotFound from './PageNotFound'

/* A case study page (/work/<id>, /de/work/<id>): the decision-led layout
   (src/components/case-study/DecisionLed.jsx), its content in
   src/data/case-studies/<lang>/. A live project without that content has
   no page yet: "Page not found". */
export default function ProjectPage({ project: p }) {
  const content = useCaseStudies()[p.id]
  const projects = useProjects()
  if (!content) return <PageNotFound />
  const next = projects.find(x => x.id === content.next && x.status === 'live')
  // phone recordings of the new flows (Side By Side), shown under Before & after
  const flows = (p.resultVideos ?? []).filter(v => typeof v === 'object' && v?.src)
  return (
    <div className="cs-page">
      <ReadingProgress />
      <Navbar />
      <main id="main" tabIndex={-1}>
        <DecisionLed content={content} next={next} flows={flows} />
      </main>
      <CompactFooter action="message" />
    </div>
  )
}
