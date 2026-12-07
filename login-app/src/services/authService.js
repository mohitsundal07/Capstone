/**
 * Client-side demo authentication service.
 *
 * NOTE: This module simulates authentication locally in the browser using
 * localStorage and sessionStorage so the frontend UI can be demonstrated
 * without a backend. It is NOT production-secure: real applications must
 * verify credentials, hash passwords, and issue session tokens on a server
 * over HTTPS.
 */

const USERS_KEY = 'flyrank_demo_users_v1'
const SESSION_KEY = 'flyrank_demo_session_v1'
const REMEMBERED_EMAIL_KEY = 'flyrank_remembered_email_v1'

function delay(ms = 400) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function createId(prefix) {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID().replace(/-/g, '').slice(0, 16)}`
  }
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`
}

function readUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function writeUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

function sanitizeUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role || 'Workspace Member',
    isDemo: Boolean(user.isDemo),
    createdAt: user.createdAt,
  }
}

function saveSession(user, rememberMe) {
  const session = {
    user: sanitizeUser(user),
    sessionId: createId('sess'),
    rememberMe: Boolean(rememberMe),
    signedInAt: new Date().toISOString(),
  }

  if (rememberMe) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
    sessionStorage.removeItem(SESSION_KEY)
    localStorage.setItem(REMEMBERED_EMAIL_KEY, user.email)
  } else {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session))
    localStorage.removeItem(SESSION_KEY)
    localStorage.removeItem(REMEMBERED_EMAIL_KEY)
  }

  return session
}

export function getActiveSession() {
  for (const storage of [localStorage, sessionStorage]) {
    try {
      const raw = storage.getItem(SESSION_KEY)
      if (!raw) continue
      const parsed = JSON.parse(raw)
      if (parsed && parsed.user && parsed.sessionId) {
        return parsed
      }
    } catch {
      // Ignore malformed storage entries
    }
  }
  return null
}

export function getRememberedEmail() {
  try {
    return localStorage.getItem(REMEMBERED_EMAIL_KEY) || ''
  } catch {
    return ''
  }
}

export async function signIn({ email, password, rememberMe }) {
  await delay(420)
  const users = readUsers()
  const normalizedEmail = email.trim().toLowerCase()
  const user = users.find((u) => u.email.toLowerCase() === normalizedEmail)

  if (!user) {
    throw new Error(
      'No account found for that email. Create an account or use Demo login.',
    )
  }

  if (user.password !== password) {
    throw new Error('Incorrect password. Please try again or reset your password.')
  }

  return saveSession(user, rememberMe)
}

export async function signUp({ name, email, password, rememberMe }) {
  await delay(460)
  const users = readUsers()
  const normalizedEmail = email.trim().toLowerCase()

  if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
    throw new Error('An account with this email address already exists.')
  }

  const newUser = {
    id: createId('usr'),
    name: name.trim(),
    email: email.trim(),
    role: 'Workspace Member',
    isDemo: false,
    password,
    createdAt: new Date().toISOString(),
  }

  writeUsers([...users, newUser])
  return saveSession(newUser, rememberMe)
}

export async function resetPassword({ email, newPassword }) {
  await delay(420)
  const users = readUsers()
  const normalizedEmail = email.trim().toLowerCase()
  const index = users.findIndex((u) => u.email.toLowerCase() === normalizedEmail)

  if (index === -1) {
    throw new Error('No account found with that email address.')
  }

  const updatedUsers = [...users]
  updatedUsers[index] = {
    ...updatedUsers[index],
    password: newPassword,
  }
  writeUsers(updatedUsers)
  return true
}

export async function signInDemo() {
  await delay(320)
  const demoUser = {
    id: 'usr_demo_flyrank',
    name: 'Alex Rivera',
    email: 'alex.rivera@flyrank.io',
    role: 'Demo Workspace User',
    isDemo: true,
    createdAt: new Date().toISOString(),
  }
  return saveSession(demoUser, false)
}

export function signOut() {
  localStorage.removeItem(SESSION_KEY)
  sessionStorage.removeItem(SESSION_KEY)
}
