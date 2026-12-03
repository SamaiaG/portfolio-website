import { useContext } from 'react'
import { ContactContext } from './contact-context'

// { isOpen, open, close } for the contact overlay (see ContactProvider)
export function useContact() {
  return useContext(ContactContext)
}
