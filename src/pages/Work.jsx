import './work.css'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import allProjects from '../data/projects.json'
import ProjectCard from '../components/ProjectCard'
import BackButton from '../components/BackButton'
import FadeIn from '../components/FadeIn'
import { usePageTitle } from '../hooks/usePageTitle'

// newest first: higher "added" = added more recently
const byNewest = (a, b) => (b.added ?? 0) - (a.added ?? 0)
const projects = [
  ...allProjects.filter(p => p.status === 'live').sort(byNewest),
  // upcoming projects close the list as inactive "Coming soon" cards
  ...allProjects.filter(p => p.status === 'upcoming').sort(byNewest),
]

export default function Work() {
  usePageTitle('Projects | Samaia Gahramanov')
  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--color-bg)' }}>
      <Navbar />

      <main className="container work-page">

        {/* Back stays still (like on About and Contact); the rest fades in */}
        <BackButton className="work-back" />

        {/* Header */}
        <FadeIn>
          <header className="work-head">
            <h1 className="work-title">The gallery <em>wall</em></h1>
            <p className="work-desc">
              Client work, concept projects and things I build for fun. Each frame opens the full story: the problem, how I got there, and what I'd do differently next time.
            </p>
          </header>
        </FadeIn>

        {/* Projects grid */}
        <FadeIn delay={0.05}>
          <div className="work-projects-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '20px',
          }}>
            {projects.map(project => (
              <ProjectCard key={project.id} {...project} variant="full" />
            ))}
          </div>
        </FadeIn>

      </main>

      <FadeIn><Footer /></FadeIn>
    </div>
  )
}
