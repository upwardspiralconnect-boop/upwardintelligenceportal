import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'

import { useAuth } from '@/features/auth/AuthContext'
import WebsiteChatSetup from './WebsiteChatSetup'

export default function KnowledgeAssistantPage() {
  const { user } = useAuth()

  return (
    <div className="space-y-6">
      <Link to="/dashboard" className="flex items-center gap-2 text-sm text-indigo-600">
        <ArrowLeft size={16} />
        Back to dashboard
      </Link>
      <h1 className="text-3xl font-bold">Knowledge Assistant</h1>
      {user && <WebsiteChatSetup key={user.tenantId} business={user.businessName} tenantId={user.tenantId} />}
    </div>
  )
}
