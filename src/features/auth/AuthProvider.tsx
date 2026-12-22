import { useEffect, useRef, useState, type ReactNode } from 'react'

import { Button } from '@/components/ui/button'
import { AuthContext } from './AuthContext'
import * as api from './authApi'
import type { UserSession } from './types'

type Session = UserSession | null | 'checking' | 'unavailable' | 'loggingOut' | 'logoutFailed'

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session>('checking')
  const channel = useRef<BroadcastChannel | null>(null)

  useEffect(() => {
    if (!('BroadcastChannel' in window)) return
    const updates = new BroadcastChannel('upward-session')
    channel.current = updates
    updates.onmessage = () => {
      // Other tabs can request a refresh but cannot supply an identity.
      setSession((previous) => previous === 'loggingOut' ? previous : 'checking')
    }
    return () => {
      updates.close()
      channel.current = null
    }
  }, [])

  useEffect(() => {
    if (!session || (typeof session === 'string' && session !== 'checking')) return
    const controller = new AbortController()
    let pending = false

    async function refresh() {
      if (pending) return
      pending = true
      try {
        const user = await api.currentUser(controller.signal)
        if (!controller.signal.aborted) {
          setSession((previous) => previous === session ? user : previous)
        }
      } catch {
        if (!controller.signal.aborted) {
          setSession((previous) => previous === session ? 'unavailable' : previous)
        }
      } finally {
        pending = false
      }
    }

    if (session === 'checking') void refresh()
    function checkVisibleSession() {
      if (!document.hidden) void refresh()
    }
    const timer = window.setInterval(checkVisibleSession, 5 * 60_000)
    document.addEventListener('visibilitychange', checkVisibleSession)
    window.addEventListener('pageshow', checkVisibleSession)
    return () => {
      controller.abort()
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', checkVisibleSession)
      window.removeEventListener('pageshow', checkVisibleSession)
    }
  }, [session])

  function onSignedIn(user: UserSession) {
    setSession(user)
    channel.current?.postMessage('changed')
  }

  async function logout() {
    setSession('loggingOut')
    try {
      await api.logout()
      setSession(null)
      channel.current?.postMessage('changed')
    } catch {
      setSession('logoutFailed')
    }
  }

  if (typeof session === 'string') {
    const failed = session === 'unavailable' || session === 'logoutFailed'
    const messages = {
      checking: 'Checking your session…',
      loggingOut: 'Signing out…',
      unavailable: 'We could not verify your session. Check your connection and try again.',
      logoutFailed: 'Sign-out could not be confirmed. Your session may still be active.',
    }
    return (
      <main className="grid min-h-screen place-items-center p-6">
        <div className="max-w-sm space-y-4 text-center">
          <p role={failed ? 'alert' : 'status'}>{messages[session]}</p>
          {failed && (
            <Button onClick={session === 'logoutFailed' ? logout : () => setSession('checking')}>
              {session === 'logoutFailed' ? 'Retry sign-out' : 'Try again'}
            </Button>
          )}
        </div>
      </main>
    )
  }

  return (
    <AuthContext.Provider value={{ user: session, onSignedIn, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
