import type { UserSession } from './types'

interface Registration {
  businessName: string
  email: string
  password: string
}

type Action = 'register' | 'login' | 'me' | 'logout'

const uuid = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i

function isSession(value: unknown): value is UserSession {
  if (!value || typeof value !== 'object') return false
  const user = value as Partial<UserSession>
  return (
    typeof user.userId === 'string' && uuid.test(user.userId) &&
    typeof user.tenantId === 'string' && uuid.test(user.tenantId) &&
    typeof user.email === 'string' && !!user.email &&
    typeof user.businessName === 'string' && !!user.businessName &&
    (user.role === 'tenant_admin' || user.role === 'tenant_user') &&
    Array.isArray(user.enabledChatbotTypes) &&
    user.enabledChatbotTypes.every((item) => typeof item === 'string')
  )
}

function errorMessage(status: number, action: Action) {
  switch (status) {
    case 401:
      return 'Invalid email or password.'
    case 403:
      return 'This portal is not authorized to sign you in. Contact support.'
    case 409:
      return 'An account with this email already exists. Please sign in.'
    case 422:
      return action === 'register'
        ? 'Check your business name, email and password. Use 8 to 128 characters for the password.'
        : 'Enter a valid email and password.'
    case 429:
      return 'Too many requests. Wait a moment and try again.'
    default:
      return 'The sign-in service is unavailable. Please try again.'
  }
}

async function request(action: Action, body?: object, signal?: AbortSignal) {
  const timeout = AbortSignal.timeout(65_000)
  let response: Response
  try {
    response = await fetch(`/api/v1/auth/${action}`, {
      method: action === 'me' ? 'GET' : 'POST',
      credentials: 'include',
      cache: 'no-store',
      redirect: 'error',
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
      signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
    })
  } catch {
    throw new Error('Cannot reach the sign-in service. Check your connection and try again.')
  }

  if (response.status === 401 && action === 'me') return null
  if (!response.ok) throw new Error(errorMessage(response.status, action))
  if (action === 'logout' && response.status === 204) return null

  const data: unknown = await response.json().catch(() => null)
  if (action === 'logout' || !isSession(data)) {
    throw new Error('Unexpected response from the sign-in service. Please try again.')
  }
  return data
}

export function currentUser(signal?: AbortSignal): Promise<UserSession | null> {
  return request('me', undefined, signal)
}

async function signIn(action: 'register' | 'login', body: object): Promise<UserSession> {
  const profile = await request(action, body)
  // Confirm that the browser accepted the HttpOnly cookie before opening the dashboard.
  const session = await currentUser()
  if (!profile || !session || session.userId !== profile.userId || session.tenantId !== profile.tenantId) {
    throw new Error('Could not confirm your session. Enable cookies and sign in again.')
  }
  return session
}

export function register({ businessName, email, password }: Registration) {
  return signIn('register', { businessName: businessName.trim(), email: email.trim(), password })
}

export function login(email: string, password: string) {
  return signIn('login', { email: email.trim(), password })
}

export async function logout() {
  await request('logout')
}
