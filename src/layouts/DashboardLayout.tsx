import { Outlet } from 'react-router'
import Header from '@/components/Header'

export default function DashboardLayout() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">

      <Header />

      <main className="mx-auto max-w-6xl p-6 md:p-10">
        <Outlet />
      </main>

    </div>
  )
}