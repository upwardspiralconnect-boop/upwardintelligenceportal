
import ChatbotCard from '@/components/ChatbotCard'
import { chatbotTypes } from '@/config/chatbotTypes'
import { useAuth } from '@/features/auth/AuthContext'

export default function DashboardPage() {
  const { user } = useAuth()

  return (
    <div>

      <p className="mb-3 text-xs font-medium tracking-wider text-slate-500">
        WORKSPACE / HOME
      </p>

      <h1 className="text-3xl font-bold tracking-tight">
        Welcome to Upward Intelligence
      </h1>

      <p className="mt-3 text-slate-500">
        Choose an AI assistant to get started.
      </p>

      <h2 className="mb-5 mt-10 text-lg font-semibold">
        Explore AI assistants
      </h2>

      <div className="grid gap-5 sm:grid-cols-2">

        {chatbotTypes.map((chatbot) => (
          <ChatbotCard
            key={chatbot.id}
            {...chatbot}
            available={
              chatbot.available &&
              (user?.enabledChatbotTypes.includes(
                chatbot.id
              ) ?? false)
            }
          />
        ))}

      </div>

    </div>
  )
}
