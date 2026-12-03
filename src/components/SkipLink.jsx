/* Keyboard shortcut past repeated content: hidden until it gets keyboard
   focus, then shown top left. Moves focus (not only the scroll position) to
   the target, without adding #id to the URL. Styles: .skip-link in index.css */
export default function SkipLink({ to, children }) {
  const go = e => {
    const target = document.getElementById(to)
    if (!target) return
    e.preventDefault()
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
    target.focus()
  }
  return <a className="skip-link" href={`#${to}`} onClick={go}>{children}</a>
}
