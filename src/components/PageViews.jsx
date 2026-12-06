import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/* GoatCounter (cookieless). index.html loads the script with no_onload, so it
   neither counts nor binds click events by itself: this does both.
   - One view per page: the path is the pathname only (no ?query, no #hash), and
     a new view is sent only when the pathname changes.
   - Referrer: GoatCounter sends location.search with every count and reads
     ?ref= / utm_source from it, so the first view (sent while the landing URL
     still has its query) keeps where the visit came from.
   - Click events: bind_events() wires up every [data-goatcounter-click] on the
     page; it runs after mount and after each route change (already bound
     elements are skipped). The room iframe sends its own (girl_current/js/scene.js).
   The script loads async, so on the first load this waits for window load.
   Must render after <Seo />, whose effect sets document.title first.
   GoatCounter skips localhost. */
export default function PageViews() {
  const { pathname } = useLocation()
  useEffect(() => {
    // old /collection/... links redirect to /work/...: count only where they land
    if (pathname.startsWith('/collection/')) return
    const send = () => {
      const gc = window.goatcounter
      if (!gc?.count) return
      gc.count({ path: pathname, title: document.title })
      gc.bind_events?.()
    }
    window.goatcounter?.count ? send() : window.addEventListener('load', send, { once: true })
  }, [pathname])
  return null
}
