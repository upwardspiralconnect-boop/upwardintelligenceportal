import Brand from './Brand'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/features/auth/AuthContext'

export default function Header() {
  const { user, logout } = useAuth()

  return (
    <header className="border-b bg-white px-6 py-4">

      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">

        <Brand variant="header" />

        <div className="flex min-w-0 flex-1 items-center justify-end gap-4">

          <span className="truncate text-sm text-slate-600" title={user?.businessName}>
            {user?.businessName}
          </span>

          <Button
            variant="outline"
            onClick={logout}
          >
            Log out
          </Button>

        </div>

      </div>

    </header>
  )
}
