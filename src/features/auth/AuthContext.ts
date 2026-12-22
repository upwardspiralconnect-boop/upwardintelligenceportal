import { createContext, useContext } from 'react'
import type { UserSession } from './types'

interface AuthContextType {
  user: UserSession | null
  onSignedIn: (user: UserSession) => void
  logout: () => Promise<void>
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
