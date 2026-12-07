import { BrandMark, CheckCircleIcon, InfoIcon, LogOutIcon } from './Icons'

function getInitials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')
}

export function DashboardView({ session, onSignOut }) {
  const { user, rememberMe, signedInAt, sessionId } = session
  const formattedTime = new Date(signedInAt).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  })

  return (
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

      <section className="dashboard-profile" aria-live="polite">
        <div className="session-pill">
          <CheckCircleIcon />
          <span>Signed in</span>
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

      <section className="session-grid" aria-label="Session summary">
        <div className="session-item">
          <span className="session-label">Account Role</span>
          <span className="session-value">{user.role}</span>
        </div>
        <div className="session-item">
          <span className="session-label">Session Persistence</span>
          <span className="session-value">
            {rememberMe
              ? 'Persistent (localStorage)'
              : 'Current tab only (sessionStorage)'}
          </span>
        </div>
        <div className="session-item">
          <span className="session-label">Signed in at</span>
          <span className="session-value">{formattedTime}</span>
        </div>
        <div className="session-item">
          <span className="session-label">Session Reference</span>
          <span className="session-value mono">{sessionId}</span>
        </div>
      </section>

      <aside className="session-note" aria-label="Session behavior details">
        <InfoIcon />
        <p>
          {rememberMe
            ? 'Remember me is active: your session stays signed in across browser restarts, and your email will remain pre-filled after signing out.'
            : 'Tab-only session: your session survives page refreshes in this tab, and clears automatically when the tab or browser closes.'}{' '}
          This frontend demo stores state locally in the browser; production authentication must run on a server.
        </p>
      </aside>
    </div>
  )
}
