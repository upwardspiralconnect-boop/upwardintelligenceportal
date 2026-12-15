import { useState } from 'react'
import type { ReactNode } from 'react'

import { AuthContext } from './AuthContext'
import type { UserSession } from './types'

export default function AuthProvider({
  children,
}: {
  children: ReactNode
}) {
  const [user, setUser] =
    useState<UserSession | null>(null)

  function logout() {
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{ user, setUser, logout }}
    >
      {children}
    </AuthContext.Provider>
  )
}