import { useState } from 'react'
import { getPasswordStrength } from '../utils/validation'
import { EyeIcon, EyeOffIcon, LockIcon } from './Icons'

export function PasswordField({
  id,
  label,
  value,
  onChange,
  onBlur,
  error,
  placeholder = 'Enter your password',
  autoComplete = 'current-password',
  showStrength = false,
  disabled = false,
}) {
  const [visible, setVisible] = useState(false)
  const strength = showStrength ? getPasswordStrength(value) : null
  const errorId = error ? `${id}-error` : undefined

  return (
    <div className="field-group">
      <label className="field-label" htmlFor={id}>
        {label}
      </label>
      <div className={`input-wrapper ${error ? 'has-error' : ''}`}>
        <span className="input-icon">
          <LockIcon />
        </span>
        <input
          id={id}
          name={id}
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          autoComplete={autoComplete}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={errorId}
        />
        <button
          type="button"
          className="toggle-password-btn"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          aria-pressed={visible}
          disabled={disabled}
        >
          {visible ? <EyeOffIcon /> : <EyeIcon />}
        </button>
      </div>

      {showStrength && value.length > 0 && strength && (
        <div className="strength-meter" aria-live="polite">
          <div className="strength-bars" aria-hidden="true">
            {[1, 2, 3, 4].map((segment) => {
              const active =
                (strength.level === 'weak' && segment === 1) ||
                (strength.level === 'medium' && segment <= 3) ||
                (strength.level === 'strong' && segment <= 4)
              return (
                <span
                  key={segment}
                  className={`strength-bar ${active ? `is-${strength.level}` : ''}`}
                />
              )
            })}
          </div>
          <span className={`strength-text is-${strength.level}`}>
            {strength.label}
          </span>
        </div>
      )}

      {error && (
        <p id={errorId} className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
