import type { UserSession } from './types'

const demoEmail = 'demo@example.com'

interface Registration {
  businessName: string
  email: string
  password: string
}

// Demo accounts are local to this browser. Only the session goes into React state.
interface LocalAccount {
  id: string
  businessName: string
  passwordHash: string
}

function createSession(id: string, email: string, businessName: string): UserSession {
  return {
    userId: `user_${id}`,
    tenantId: `tenant_${id}`,
    email,
    businessName,
    role: 'tenant_admin',
    enabledChatbotTypes: ['knowledge_assistant'],
  }
}

function accountKey(email: string) {
  return `upward:account:${email}`
}

function readAccount(email: string): LocalAccount | null {
  try {
    const value = localStorage.getItem(accountKey(email))
    return value ? JSON.parse(value) : null
  } catch {
    throw new Error('Unable to read accounts from browser storage.')
  }
}

async function hashPassword(password: string, salt: string) {
  if (!crypto.subtle) {
    throw new Error('Open the portal over HTTPS or localhost to use demo accounts.')
  }

  const encoder = new TextEncoder()
  const key = await crypto.subtle.importKey(
    'raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits']
  )
  const bits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      hash: 'SHA-256',
      salt: encoder.encode(salt),
      iterations: 600_000,
    },
    key,
    256
  )
  return btoa(String.fromCharCode(...new Uint8Array(bits)))
}

export async function register(input: Registration): Promise<UserSession> {
  const businessName = input.businessName.trim()
  const email = input.email.trim().toLowerCase()
  const { password } = input

  if (!businessName) throw new Error('Enter your business name.')
  if (!email) throw new Error('Enter your email address.')
  if (password.length < 8 || !password.trim()) {
    throw new Error('Choose a password of at least 8 characters that is not all spaces.')
  }

  // The random account ID also serves as a unique salt.
  const id = Array.from(crypto.getRandomValues(new Uint8Array(16)))
    .map(byte => byte.toString(16).padStart(2, '0'))
    .join('')
  const passwordHash = await hashPassword(password, id)
  if (email === demoEmail || readAccount(email)) {
    throw new Error('An account with this email already exists. Please sign in.')
  }

  const account: LocalAccount = { id, businessName, passwordHash }
  try {
    localStorage.setItem(accountKey(email), JSON.stringify(account))
  } catch {
    throw new Error('Unable to save your account. Check your browser storage settings.')
  }

  return createSession(id, email, businessName)
}

export async function login(
  email: string,
  password: string
): Promise<UserSession> {
  const normalizedEmail = email.trim().toLowerCase()
  if (normalizedEmail === demoEmail) {
    if (password === 'demo123') {
      return createSession('001', demoEmail, 'Demo Business')
    }
  } else {
    const account = readAccount(normalizedEmail)
    if (account && (await hashPassword(password, account.id)) === account.passwordHash) {
      return createSession(account.id, normalizedEmail, account.businessName)
    }
  }

  throw new Error('Invalid email or password')
}
