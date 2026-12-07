import { BrandMark, CheckCircleIcon, LogOutIcon, ShieldCheckIcon } from './Icons'

function getInitials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')
}

export function DashboardView({ session, onSignOut }) {
  const { user, rememberMe, signedInAt, token } = session
  const formattedTime = new Date(signedInAt).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  })

  return (
    <main className="dashboard-shell">
      <div className="ambient-glow ambient-glow-one" aria-hidden="true" />
      <div className="ambient-glow ambient-glow-two" aria-hidden="true" />

      <div className="dashboard-card">
        <header className="dashboard-header">
          <div className="brand-identity">
            <BrandMark className="brand-logo" />
            <span className="brand-name">FlyRank</span>
          </div>
          <button type="button" className="signout-btn" onClick={onSignOut}>
            <LogOutIcon />
            <span>Sign out</span>
          </button>
        </header>

        <section className="welcome-banner" aria-live="polite">
          <div className="welcome-badge">
            <CheckCircleIcon />
            <span>Authenticated Session</span>
          </div>
          <div className="user-profile-row">
            <div className="user-avatar" aria-hidden="true">
              {getInitials(user.name)}
            </div>
            <div>
              <h1>Welcome, {user.name}</h1>
              <p className="user-email">{user.email}</p>
            </div>
          </div>
        </section>

        <section className="session-grid" aria-label="Session details">
          <div className="session-item">
            <span className="session-label">Role</span>
            <span className="session-value">{user.role}</span>
          </div>
          <div className="session-item">
            <span className="session-label">Persistence</span>
            <span className="session-value">
              {rememberMe ? 'Remembered (localStorage)' : 'Tab only (sessionStorage)'}
            </span>
          </div>
          <div className="session-item">
            <span className="session-label">Signed in at</span>
            <span className="session-value">{formattedTime}</span>
          </div>
          <div className="session-item">
            <span className="session-label">Session ID</span>
            <span className="session-value mono">{token.slice(0, 16)}…</span>
          </div>
        </section>

        <footer className="dashboard-footer">
          <ShieldCheckIcon />
          <span>
            You are signed in. Click <strong>Sign out</strong> above to return to the
            login screen and test another account.
          </span>
        </footer>
      </div>
    </main>
  )
}
