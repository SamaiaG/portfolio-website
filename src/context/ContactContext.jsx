import { useState } from 'react'
import { ContactContext } from './contact-context'

export function ContactProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <ContactContext.Provider value={{
      isOpen,
      open: () => setIsOpen(true),
      close: () => setIsOpen(false),
    }}>
      {children}
    </ContactContext.Provider>
  )
}
