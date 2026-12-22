import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'

import { Card } from '@/components/ui/card'
import { useAuth } from '@/features/auth/AuthContext'

export default function KnowledgeAssistantPage() {
  const { user } = useAuth()

  return (
    <div className="max-w-3xl space-y-6">
      <Link to="/dashboard" className="flex items-center gap-2 text-sm text-indigo-600">
        <ArrowLeft size={16} />
        Back to dashboard
      </Link>
      <h1 className="text-3xl font-bold">Knowledge Assistant</h1>
      <Card className="gap-3 p-6">
        <h2 className="text-xl font-semibold wrap-anywhere">{user?.businessName}</h2>
        <p className="text-slate-600">
          Your business has access to Knowledge Assistant. Website configuration
          is not available in the portal yet.
        </p>
      </Card>
    </div>
  )
}
