import { createContext } from 'react'

// The contact overlay's open/closed state, shared by ContactProvider and useContact.
// In its own file so ContactContext.jsx only exports a component (fast refresh).
export const ContactContext = createContext()
