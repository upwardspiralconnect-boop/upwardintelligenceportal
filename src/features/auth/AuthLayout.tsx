import { Navigate, Outlet } from 'react-router'

import Brand from '@/components/Brand'
import { useAuth } from './AuthContext'

export default function AuthLayout() {
  const { user } = useAuth()

  if (user) {
    return <Navigate to="/dashboard" replace />
  }

  return (
    <div className="grid min-h-screen md:grid-cols-2">
      <section className="hidden flex-col justify-between bg-[#0e213a] p-12 text-white md:flex">
        <Brand variant="navy" />
        <div>
          <h1 className="max-w-lg text-4xl font-bold leading-tight lg:text-5xl">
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
          <Outlet />
        </div>
      </section>
    </div>
  )
}
