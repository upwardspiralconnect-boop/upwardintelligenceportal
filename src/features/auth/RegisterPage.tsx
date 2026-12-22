import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

import { register } from './authApi'
import { useAuth } from './AuthContext'

export default function RegisterPage() {
  const { onSignedIn } = useAuth()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (loading) return

    const fields = new FormData(event.currentTarget)
    const businessName = String(fields.get('businessName') ?? '').trim()
    const password = String(fields.get('password') ?? '')

    if (!businessName || !password.trim()) {
      setError('Your business name and password cannot be blank.')
      return
    }
    if (password !== fields.get('confirmPassword')) {
      setError('Passwords do not match.')
      return
    }

    setError('')
    setLoading(true)
    try {
      const session = await register({
        businessName,
        email: String(fields.get('email') ?? ''),
        password,
      })
      onSignedIn(session)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <h2 className="text-3xl font-bold">Create your account</h2>
      <p className="mt-2 text-slate-500">
        Register your business to manage your AI assistants.
      </p>
      <form
        onSubmit={handleSubmit}
        aria-busy={loading}
        onInput={() => setError('')}
        className="mt-8 space-y-5"
      >
        <div className="space-y-2">
          <Label htmlFor="businessName">Business name</Label>
          <Input
            id="businessName"
            name="businessName"
            placeholder="Your business name"
            autoComplete="organization"
            maxLength={255}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="you@company.com"
            autoComplete="email"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Create password</Label>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            placeholder="At least 8 characters"
            minLength={8}
            maxLength={128}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="confirmPassword">Confirm password</Label>
          <Input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            placeholder="Re-enter your password"
            maxLength={128}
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
          {loading ? 'Creating account...' : 'Create account'}
        </Button>
      </form>
      <p className="mt-5 text-center text-sm text-slate-600">
        Already have an account?{' '}
        <Link to="/login" className="font-medium text-indigo-600 hover:underline">
          Sign in
        </Link>
      </p>
    </>
  )
}
