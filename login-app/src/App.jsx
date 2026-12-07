import { useEffect, useState } from 'react'
import { AuthCard } from './components/AuthCard'
import { AuthLayout } from './components/AuthLayout'
import { DashboardView } from './components/DashboardView'
import { getActiveSession, signOut } from './services/authService'
import './App.css'

const PAGE_TITLES = {
  signin: 'Sign in — FlyRank',
  signup: 'Create account — FlyRank',
  reset: 'Reset password — FlyRank',
  dashboard: 'Workspace — FlyRank',
}

function App() {
  const [session, setSession] = useState(() => getActiveSession())
  const [authMode, setAuthMode] = useState('signin')

  useEffect(() => {
    document.title = session ? PAGE_TITLES.dashboard : PAGE_TITLES[authMode]
  }, [session, authMode])

  function handleAuthenticated(nextSession) {
    setSession(nextSession)
  }

  function handleSignOut() {
    signOut()
    setSession(null)
    setAuthMode('signin')
  }

  if (session) {
    return (
      <main className="page-shell">
        <DashboardView session={session} onSignOut={handleSignOut} />
      </main>
    )
  }

  return (
    <AuthLayout>
      <AuthCard
        mode={authMode}
        onModeChange={setAuthMode}
        onAuthenticated={handleAuthenticated}
      />
    </AuthLayout>
  )
}

export default App
