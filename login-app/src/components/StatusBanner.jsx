import { AlertCircleIcon, CheckCircleIcon } from './Icons'

export function StatusBanner({ type, message }) {
  if (!message) return null

  return (
    <div
      className={`status-banner is-${type}`}
      role={type === 'error' ? 'alert' : 'status'}
      aria-live="polite"
    >
      <span className="status-banner-icon">
        {type === 'error' ? <AlertCircleIcon /> : <CheckCircleIcon />}
      </span>
      <span>{message}</span>
    </div>
  )
}
