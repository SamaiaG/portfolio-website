import { useT, useLocalePath } from '../i18n'
import LangLink from '../i18n/LangLink'
import Navbar from '../components/Navbar'
import CompactFooter from '../components/CompactFooter'
import Button from '../components/Button'
import './not-found.css'

const textStyle = {
  fontFamily: 'var(--font-heading)',
  color: 'var(--color-text)',
}

const mutedStyle = {
  fontFamily: 'var(--font-body)',
  color: 'var(--color-text-muted)',
}

/* "→ Projects": the underline draws in under the label and the arrow
   nudges right on hover (.link-underline, .link-arrow in src/index.css) */
function QuickLink({ href, label }) {
  return (
    <LangLink to={href} className="nf-quick-link">
      <span className="link-arrow" aria-hidden="true">→</span>
      <span className="link-underline">{label}</span>
    </LangLink>
  )
}

/* English at unknown addresses, German at unknown /de/... addresses */
export default function PageNotFound() {
  const t = useT()
  const lp = useLocalePath()
  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--color-bg)' }}>
      <Navbar />

      <main id="main" tabIndex={-1} style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        padding: '120px 24px 80px',
        textAlign: 'center',
      }}>

        {/* 404 illustration block: decoration ("4", the illustration, "4");
            the heading below says it in words */}
        <div aria-hidden="true" style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '32px',
        }}>
          {/* Left "4" */}
          <span style={{
            ...textStyle,
            fontSize: 'clamp(100px, 18vw, 180px)',
            fontWeight: 700,
            lineHeight: 1,
            color: 'var(--color-text)',
            letterSpacing: '-4px',
            userSelect: 'none',
          }}>4</span>

          {/* Centre illustration placeholder */}
          <div style={{
            width: 'clamp(80px, 12vw, 120px)',
            height: 'clamp(80px, 12vw, 120px)',
            borderRadius: '50%',
            border: '2px solid var(--color-accent)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'var(--color-bg)',
            margin: '0 8px',
            flexShrink: 0,
            overflow: 'hidden',
          }}>
            <iframe
              src="https://samaiag.github.io/css-fun/anxiety/index.html"
              title={t('notFound.illustrationTitle')}
              tabIndex={-1}
              style={{ width: '100%', height: '100%', border: 'none', pointerEvents: 'none' }}
            />
          </div>

          {/* Right "4" */}
          <span style={{
            ...textStyle,
            fontSize: 'clamp(100px, 18vw, 180px)',
            fontWeight: 700,
            lineHeight: 1,
            color: 'var(--color-text)',
            letterSpacing: '-4px',
            userSelect: 'none',
          }}>4</span>
        </div>

        {/* Heading */}
        <h1 style={{
          ...textStyle,
          fontSize: 'clamp(22px, 4vw, 32px)',
          fontWeight: 500,
          marginBottom: '16px',
        }}>
          {t('notFound.titleStart')}{' '}
          <em style={{
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            color: 'var(--color-accent-strong)',
          }}>{t('notFound.titleEmphasis')}</em>
        </h1>

        {/* Description */}
        <p style={{
          ...mutedStyle,
          fontSize: '16px',
          lineHeight: 1.7,
          maxWidth: '400px',
          margin: '0 0 40px',
        }}>
          {t('notFound.text')}
        </p>

        {/* CTA buttons */}
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '56px' }}>
          <Button href={lp('/')} variant="primary">{t('notFound.home')}</Button>
          <Button href={lp('/work')} variant="secondary">{t('notFound.work')}</Button>
        </div>

        {/* Quick links */}
        <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <QuickLink href="/work" label={t('notFound.linkProjects')} />
          <QuickLink href="/about" label={t('nav.about')} />
          <QuickLink href="/contact" label={t('nav.contact')} />
        </div>

      </main>

      <CompactFooter />
    </div>
  )
}
