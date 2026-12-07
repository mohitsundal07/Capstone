const USERS_KEY = 'flyrank_auth_users_v1'
const SESSION_KEY = 'flyrank_auth_session_v1'
const REMEMBERED_EMAIL_KEY = 'flyrank_remembered_email_v1'

function delay(ms = 450) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function bytesToHex(bytes) {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
}

function createSalt() {
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    const arr = new Uint8Array(16)
    crypto.getRandomValues(arr)
    return bytesToHex(arr)
  }
  return `${Date.now().toString(16)}-${Math.random().toString(16).slice(2)}`
}

async function hashPassword(password, salt) {
  const input = `${salt}:${password}`
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const encoded = new TextEncoder().encode(input)
    const digest = await crypto.subtle.digest('SHA-256', encoded)
    return bytesToHex(new Uint8Array(digest))
  }
  let hash = 2166136261
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return (hash >>> 0).toString(16)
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
    createdAt: user.createdAt,
  }
}

function saveSession(user, rememberMe) {
  const session = {
    user: sanitizeUser(user),
    token: `sess_${createSalt().slice(0, 24)}`,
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
      if (parsed && parsed.user && parsed.token) {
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

export function hasRegisteredUsers() {
  return readUsers().length > 0
}

export async function signIn({ email, password, rememberMe }) {
  await delay(500)
  const users = readUsers()
  const normalizedEmail = email.trim().toLowerCase()
  const user = users.find((u) => u.email.toLowerCase() === normalizedEmail)

  if (!user) {
    throw new Error(
      'No account found with that email. Create an account or use Demo Access.',
    )
  }

  const candidateHash = await hashPassword(password, user.salt)
  if (candidateHash !== user.passwordHash) {
    throw new Error('Incorrect password. Please check and try again.')
  }

  return saveSession(user, rememberMe)
}

export async function signUp({ name, email, password, rememberMe }) {
  await delay(550)
  const users = readUsers()
  const normalizedEmail = email.trim().toLowerCase()

  if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
    throw new Error('An account with this email already exists.')
  }

  const salt = createSalt()
  const passwordHash = await hashPassword(password, salt)
  const newUser = {
    id: `usr_${createSalt().slice(0, 12)}`,
    name: name.trim(),
    email: email.trim(),
    role: 'Workspace Member',
    salt,
    passwordHash,
    createdAt: new Date().toISOString(),
  }

  writeUsers([...users, newUser])
  return saveSession(newUser, rememberMe)
}

export async function resetPassword({ email, newPassword }) {
  await delay(500)
  const users = readUsers()
  const normalizedEmail = email.trim().toLowerCase()
  const index = users.findIndex((u) => u.email.toLowerCase() === normalizedEmail)

  if (index === -1) {
    throw new Error('No account found with that email address.')
  }

  const salt = createSalt()
  const passwordHash = await hashPassword(newPassword, salt)
  const updatedUsers = [...users]
  updatedUsers[index] = {
    ...updatedUsers[index],
    salt,
    passwordHash,
  }
  writeUsers(updatedUsers)
  return true
}

export async function signInDemo() {
  await delay(350)
  const demoUser = {
    id: 'usr_demo_session',
    name: 'Alex Rivera',
    email: 'alex.rivera@flyrank.io',
    role: 'Demo Workspace User',
    createdAt: new Date().toISOString(),
  }
  return saveSession(demoUser, false)
}

export function signOut() {
  localStorage.removeItem(SESSION_KEY)
  sessionStorage.removeItem(SESSION_KEY)
}
