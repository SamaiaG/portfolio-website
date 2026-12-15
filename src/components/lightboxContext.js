// The lightbox's context (Lightbox.jsx provides it): useLightbox().open(
// items, index, triggerElement) shows the viewer. Kept apart from the
// component so React's fast refresh keeps working.
import { createContext, useContext } from 'react'

export const LightboxContext = createContext({ open: () => {} })

export function useLightbox() {
  return useContext(LightboxContext)
}
