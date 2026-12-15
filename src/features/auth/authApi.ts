import type { UserSession } from './types'

export async function login(
  email: string,
  password: string
): Promise<UserSession> {

  if (
    email !== 'demo@example.com' ||
    password !== 'demo123'
  ) {
    throw new Error('Invalid email or password')
  }

  return {
    userId: 'user_001',
    tenantId: 'tenant_001',
    email,
    businessName: 'Demo Business',
    role: 'tenant_admin',
    enabledChatbotTypes: ['knowledge_assistant'],
  }
}