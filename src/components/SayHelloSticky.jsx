import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './say-hello-sticky.css'

/* Mobile only: a "Say hello" button fixed at the bottom of the screen,
   on every page except Contact (where the visitor already is).
   On the home page it hides while the room (hero) still covers the
   bottom of the screen — the room has its own buttons there. It also hides while any
   element marked data-hides-say-hello (e.g. the About intro, which has
   its own "Say hello") is on screen. */
export default function SayHelloSticky() {
  const { pathname } = useLocation()
  const [heroAtBottom, setHeroAtBottom] = useState(true)
  const [ownButtonInView, setOwnButtonInView] = useState(false)
  const visible = !heroAtBottom && !ownButtonInView && pathname !== '/contact'

  useEffect(() => {
    const hero = document.querySelector('.hero-section')
    const own = document.querySelectorAll('[data-hides-say-hello]')
    const check = () => {
      setOwnButtonInView([...own].some(el => {
        const r = el.getBoundingClientRect()
        return r.bottom > 0 && r.top < window.innerHeight
      }))
      if (!hero) return setHeroAtBottom(false)
      const r = hero.getBoundingClientRect()
      // 1px tolerance for rounding on high-density screens
      setHeroAtBottom(r.top < window.innerHeight && r.bottom >= window.innerHeight - 1)
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    return () => {
      window.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
    }
  }, [pathname])

  // in a landmark (aside), like everything else on the page; hidden from
  // screen readers while it's hidden on screen
  return (
    <aside aria-label="Say hello" aria-hidden={!visible}>
      <Link
        to="/contact"
        className={`say-hello-sticky${visible ? ' is-visible' : ''}`}
        tabIndex={visible ? undefined : -1}
      >
        Say hello
      </Link>
    </aside>
  )
}
