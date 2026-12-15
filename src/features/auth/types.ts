export interface UserSession {
  userId: string
  tenantId: string
  email: string
  businessName: string
  role: 'tenant_admin' | 'tenant_user'
  enabledChatbotTypes: string[]
}