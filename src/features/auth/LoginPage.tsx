
import { useState } from 'react'
import type { FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router'

import Brand from '@/components/Brand'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

import { login } from './authApi'
import { useAuth } from './AuthContext'

export default function LoginPage() {
  const navigate = useNavigate()
  const { user, setUser } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  if (user) {
    return <Navigate to="/dashboard" replace />
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const session = await login(email, password)

      setUser(session)
      navigate('/dashboard', { replace: true })

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Login failed'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid min-h-screen md:grid-cols-2">
      <section className="hidden flex-col justify-between bg-slate-900 p-12 text-white md:flex">
        <Brand />
        <div>
          <h1 className="max-w-lg text-5xl font-bold leading-tight">
            Smarter conversations.
            Better experiences.
          </h1>
          <p className="mt-6 text-lg text-slate-300">
            Build AI assistants for your business.
          </p>
        </div>
        <p className="text-sm text-slate-400">
          © Upward Intelligence
        </p>
      </section>
      <section className="flex items-center justify-center bg-white p-8 text-slate-900">
        <div className="w-full max-w-md">
          <div className="mb-8 md:hidden">
            <Brand />
          </div>
          <h2 className="text-3xl font-bold">
            Welcome back
          </h2>
          <p className="mt-2 text-slate-500">
            Sign in to manage your AI assistants.
          </p>
          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-5"
          >
            <div className="space-y-2">
              <Label htmlFor="email">
                Work email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="you@company.com"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {error && (
              <p role="alert" className="text-sm text-red-600">
                {error}
              </p>
            )}
            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 text-white hover:bg-indigo-700"
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </Button>
          </form>
        </div>
      </section>
    </div>
  )
}
