import allProjects from '../data/projects.json'
import ProjectCard from './ProjectCard'
import FadeIn from './FadeIn'
import '../pages/home.css'

// newest first (same order as the Work page)
const projects = allProjects
  .filter(p => p.featured && p.status === 'live')
  .sort((a, b) => (b.added ?? 0) - (a.added ?? 0))

export default function SelectedWork() {
  return (
    <section id="work" className="container" style={{ padding: '80px 0' }}>

      {/* Header row */}
      <div style={{
        display: 'flex',
        alignItems: 'baseline',
        justifyContent: 'space-between',
        marginBottom: '40px',
        flexWrap: 'wrap',
        gap: '12px',
      }}>
        <h2 style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 600,
          fontSize: '32px',
          lineHeight: 1.2,
          margin: 0,
          color: 'var(--color-text)',
        }}>
          Selected work
        </h2>

        <a
          href="/work"
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.2rem',
            color: 'var(--color-accent-strong)',
            fontWeight: 500,
            textDecoration: 'none',
            display: 'inline-flex',
            minHeight: '44px',
            alignItems: 'center',
            gap: '6px',
            transition: 'color 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.opacity = '0.6'}
          onMouseLeave={e => e.currentTarget.style.opacity = '1'}
        >
          All projects
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
            <path d="M6 12H19M19 12L13 6M19 12L13 18" />
          </svg>
        </a>
      </div>

      {/* Cards grid: three in a row */}
      <div className="selected-work-grid">
        {projects.map((p, i) => (
          <FadeIn key={p.id} delay={i * 0.1}>
            <ProjectCard {...p} variant="compact" />
          </FadeIn>
        ))}
      </div>

    </section>
  )
}
