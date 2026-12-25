
import {
  Navigate,
  Route,
  Routes,
} from 'react-router'

import AuthLayout from '@/features/auth/AuthLayout'
import RegisterPage from '@/features/auth/RegisterPage'
import ProtectedRoute from '@/features/auth/ProtectedRoute'
import DashboardPage from '@/features/dashboard/DashboardPage'
import DashboardLayout from '@/layouts/DashboardLayout'
import KnowledgeAssistantPage from '@/features/chatbots/knowledge-assistant/KnowledgeAssistantPage'
import { useAuth } from '@/features/auth/AuthContext'
import MainWebsitePage from '@/features/marketing/MainWebsitePage'

function KnowledgeAssistantRoute() {
  const { user } = useAuth()

  if (
    !user?.enabledChatbotTypes.includes(
      'knowledge_assistant'
    )
  ) {
    return <Navigate to="/dashboard" replace />
  }

  return <KnowledgeAssistantPage />
}

export default function AppRouter() {
  return (
    <Routes>

      <Route path="/" element={<MainWebsitePage />} />

      <Route element={<AuthLayout />}>
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      <Route path="/login" element={<Navigate to="/#login" replace />} />

      <Route element={<ProtectedRoute />}>

        <Route element={<DashboardLayout />}>

          <Route
            path="/dashboard"
            element={<DashboardPage />}
          />

          <Route
            path="/chatbots/knowledge-assistant"
            element={<KnowledgeAssistantRoute />}
          />

        </Route>

      </Route>

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />

    </Routes>
  )
}
