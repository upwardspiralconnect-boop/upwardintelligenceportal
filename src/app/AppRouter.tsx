
import {
  Navigate,
  Route,
  Routes,
} from 'react-router'

import AuthLayout from '@/features/auth/AuthLayout'
import LoginPage from '@/features/auth/LoginPage'
import RegisterPage from '@/features/auth/RegisterPage'
import ProtectedRoute from '@/features/auth/ProtectedRoute'
import DashboardPage from '@/features/dashboard/DashboardPage'
import DashboardLayout from '@/layouts/DashboardLayout'
import KnowledgeAssistantPage from '@/features/chatbots/knowledge-assistant/KnowledgeAssistantPage'
import { useAuth } from '@/features/auth/AuthContext'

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

      <Route
        path="/"
        element={<Navigate to="/dashboard" replace />}
      />

      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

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
