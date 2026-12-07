import { BrandMark, ShieldCheckIcon } from './Icons'

export function AuthLayout({ children }) {
  return (
    <main className="auth-shell">
      <div className="ambient-glow ambient-glow-one" aria-hidden="true" />
      <div className="ambient-glow ambient-glow-two" aria-hidden="true" />

      <div className="auth-container">
        <aside className="brand-panel" aria-label="Workspace overview">
          <div className="brand-top">
            <div className="brand-identity">
              <BrandMark className="brand-logo" />
              <span className="brand-name">FlyRank</span>
            </div>
            <span className="brand-pill">Workspace v2.0</span>
          </div>

          <div className="brand-hero">
            <p className="brand-eyebrow">Modern Frontend Platform</p>
            <h2>Ship faster with a focused, secure workspace.</h2>
            <p className="brand-description">
              Manage experiments, review deployment metrics, and collaborate with
              your engineering team from a single unified control center.
            </p>
          </div>

          <div className="showcase-card" aria-hidden="true">
            <div className="showcase-card-header">
              <span className="status-dot" />
              <span>Authentication &amp; Session Guard</span>
              <span className="showcase-tag">Active</span>
            </div>
            <div className="showcase-metrics">
              <div className="metric-box">
                <span className="metric-label">Encryption</span>
                <span className="metric-value">SHA-256</span>
              </div>
              <div className="metric-box">
                <span className="metric-label">Session Mode</span>
                <span className="metric-value">Scoped</span>
              </div>
              <div className="metric-box">
                <span className="metric-label">Uptime</span>
                <span className="metric-value">99.98%</span>
              </div>
            </div>
          </div>

          <div className="brand-footer">
            <ShieldCheckIcon className="shield-icon" />
            <span>Salted client-side hashing &amp; accessible form validation</span>
          </div>
        </aside>

        <div className="form-panel">{children}</div>
      </div>
    </main>
  )
}
