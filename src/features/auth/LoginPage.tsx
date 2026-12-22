import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

import { login } from './authApi'
import { useAuth } from './AuthContext'

export default function LoginPage() {
  const navigate = useNavigate()
  const { onSignedIn } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault()
    if (loading) return
    setError('')
    setLoading(true)

    try {
      onSignedIn(await login(email, password))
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
    <>
      <h2 className="text-3xl font-bold">
        Welcome back
      </h2>
      <p className="mt-2 text-slate-500">
        Sign in to manage your AI assistants.
      </p>
      <form
        onSubmit={handleSubmit}
        onInput={() => setError('')}
        aria-busy={loading}
        className="mt-8 space-y-5"
      >
        <div className="space-y-2">
          <Label htmlFor="email">
            Work email
          </Label>
          <Input
            id="email"
            name="email"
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
            name="password"
            type="password"
            maxLength={128}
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
        <Button
          type="button"
          variant="outline"
          disabled={loading}
          onClick={() => navigate('/register')}
          className="w-full"
        >
          Create an account
        </Button>
      </form>
    </>
  )
}
