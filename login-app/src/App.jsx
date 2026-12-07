import { useState } from 'react'
import { AuthCard } from './components/AuthCard'
import { AuthLayout } from './components/AuthLayout'
import { DashboardView } from './components/DashboardView'
import { getActiveSession, signOut } from './services/authService'
import './App.css'

function App() {
  const [session, setSession] = useState(() => getActiveSession())

  function handleAuthenticated(nextSession) {
    setSession(nextSession)
  }

  function handleSignOut() {
    signOut()
    setSession(null)
  }

  if (session) {
    return <DashboardView session={session} onSignOut={handleSignOut} />
  }

  return (
    <AuthLayout>
      <AuthCard onAuthenticated={handleAuthenticated} />
    </AuthLayout>
  )
}

export default App
