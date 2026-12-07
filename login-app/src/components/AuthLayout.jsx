export function AuthLayout({ children }) {
  return (
    <main className="page-shell">
      <div className="auth-stage">
        {children}
        <footer className="auth-meta-footer">
          <p>
            FlyRank frontend authentication demo — sessions are stored locally in
            your browser.
          </p>
        </footer>
      </div>
    </main>
  )
}
