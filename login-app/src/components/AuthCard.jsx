import { useRef, useState } from 'react'
import {
  getRememberedEmail,
  resetPassword,
  signIn,
  signInDemo,
  signUp,
} from '../services/authService'
import {
  validateConfirmPassword,
  validateEmail,
  validateName,
  validatePassword,
} from '../utils/validation'
import { BrandMark, MailIcon, UserIcon } from './Icons'
import { PasswordField } from './PasswordField'
import { StatusBanner } from './StatusBanner'
import { TextField } from './TextField'

const MODE_COPY = {
  signin: {
    title: 'Sign in to FlyRank',
    subtitle: 'Enter your email and password to open your workspace.',
    submitLabel: 'Sign in',
    loadingLabel: 'Signing in...',
  },
  signup: {
    title: 'Create your account',
    subtitle: 'Set up your FlyRank workspace credentials.',
    submitLabel: 'Create account',
    loadingLabel: 'Creating account...',
  },
  reset: {
    title: 'Reset your password',
    subtitle: 'Enter your account email and choose a new password.',
    submitLabel: 'Update password',
    loadingLabel: 'Updating password...',
  },
}

const AUTH_TABS = [
  { id: 'signin', label: 'Sign in' },
  { id: 'signup', label: 'Create account' },
]

export function AuthCard({ mode, onModeChange, onAuthenticated }) {
  const rememberedEmail = getRememberedEmail()

  const [name, setName] = useState('')
  const [email, setEmail] = useState(rememberedEmail)
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(Boolean(rememberedEmail))

  const [touched, setTouched] = useState({})
  const [errors, setErrors] = useState({})
  const [banner, setBanner] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const tabRefs = useRef({})
  const copy = MODE_COPY[mode]

  function switchMode(nextMode) {
    onModeChange(nextMode)
    setPassword('')
    setConfirmPassword('')
    setTouched({})
    setErrors({})
    setBanner(null)
  }

  function handleTabKeyDown(event, index) {
    if (isSubmitting) return

    let nextIndex = null
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % AUTH_TABS.length
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + AUTH_TABS.length) % AUTH_TABS.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = AUTH_TABS.length - 1
    }

    if (nextIndex === null) return

    event.preventDefault()
    const nextTab = AUTH_TABS[nextIndex]
    switchMode(nextTab.id)
    tabRefs.current[nextTab.id]?.focus()
  }

  function validateField(field, value, currentPassword = password) {
    switch (field) {
      case 'name':
        return validateName(value)
      case 'email':
        return validateEmail(value)
      case 'password':
        return validatePassword(value)
      case 'confirmPassword':
        return validateConfirmPassword(value, currentPassword)
      default:
        return ''
    }
  }

  function handleBlur(field, value) {
    setTouched((prev) => ({ ...prev, [field]: true }))
    setErrors((prev) => ({
      ...prev,
      [field]: validateField(field, value),
    }))
  }

  function handleFieldChange(field, setter, value) {
    setter(value)
    setBanner(null)
    if (touched[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: validateField(field, value),
      }))
    }
    if (field === 'password' && touched.confirmPassword) {
      setErrors((prev) => ({
        ...prev,
        confirmPassword: validateConfirmPassword(confirmPassword, value),
      }))
    }
  }

  function validateForm() {
    const nextErrors = {
      email: validateField('email', email),
      password: validateField('password', password),
    }

    if (mode === 'signup') {
      nextErrors.name = validateField('name', name)
      nextErrors.confirmPassword = validateField('confirmPassword', confirmPassword)
    }

    if (mode === 'reset') {
      nextErrors.confirmPassword = validateField('confirmPassword', confirmPassword)
    }

    setErrors(nextErrors)
    setTouched({
      name: mode === 'signup',
      email: true,
      password: true,
      confirmPassword: mode !== 'signin',
    })

    return !Object.values(nextErrors).some(Boolean)
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (isSubmitting) return

    setBanner(null)
    if (!validateForm()) return

    setIsSubmitting(true)
    try {
      if (mode === 'signin') {
        const session = await signIn({ email, password, rememberMe })
        onAuthenticated(session)
      } else if (mode === 'signup') {
        const session = await signUp({ name, email, password, rememberMe })
        onAuthenticated(session)
      } else {
        await resetPassword({ email, newPassword: password })
        switchMode('signin')
        setBanner({
          type: 'success',
          message: 'Password updated. You can now sign in with your new password.',
        })
      }
    } catch (err) {
      setBanner({
        type: 'error',
        message: err.message || 'Authentication failed. Please try again.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleDemoAccess() {
    if (isSubmitting) return

    setBanner(null)
    setIsSubmitting(true)
    try {
      const session = await signInDemo()
      onAuthenticated(session)
    } catch {
      setBanner({
        type: 'error',
        message: 'Could not start demo session. Please try again.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const activeTabId = mode !== 'reset' ? `tab-${mode}` : undefined

  return (
    <section className="auth-card" aria-labelledby="auth-heading">
      <div className="auth-brand-row">
        <div className="brand-identity">
          <BrandMark className="brand-logo" />
          <span className="brand-name">FlyRank</span>
        </div>
        <span className="env-badge">Local Demo</span>
      </div>

      {mode !== 'reset' && (
        <div
          className="mode-tabs"
          role="tablist"
          aria-label="Authentication options"
        >
          {AUTH_TABS.map((tab, index) => {
            const isSelected = mode === tab.id
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[tab.id] = el
                }}
                id={`tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="auth-form-panel"
                tabIndex={isSelected ? 0 : -1}
                className={`mode-tab ${isSelected ? 'is-active' : ''}`}
                onClick={() => switchMode(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                disabled={isSubmitting}
              >
                {tab.label}
              </button>
            )
          })}
        </div>
      )}

      <div
        id="auth-form-panel"
        role={mode !== 'reset' ? 'tabpanel' : undefined}
        aria-labelledby={activeTabId}
      >
        <header className="auth-header">
          <h1 id="auth-heading">{copy.title}</h1>
          <p>{copy.subtitle}</p>
        </header>

        <StatusBanner type={banner?.type} message={banner?.message} />

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          {mode === 'signup' && (
            <TextField
              id="full-name"
              name="name"
              label="Full name"
              type="text"
              value={name}
              onChange={(e) => handleFieldChange('name', setName, e.target.value)}
              onBlur={(e) => handleBlur('name', e.target.value)}
              error={errors.name}
              placeholder="Alex Rivera"
              autoComplete="name"
              icon={<UserIcon />}
              disabled={isSubmitting}
            />
          )}

          <TextField
            id="email-address"
            name="email"
            label="Email address"
            type="email"
            value={email}
            onChange={(e) => handleFieldChange('email', setEmail, e.target.value)}
            onBlur={(e) => handleBlur('email', e.target.value)}
            error={errors.email}
            placeholder="you@company.com"
            autoComplete={mode === 'signin' ? 'username' : 'email'}
            icon={<MailIcon />}
            disabled={isSubmitting}
          />

          <PasswordField
            id="password"
            name="password"
            label={mode === 'reset' ? 'New password' : 'Password'}
            value={password}
            onChange={(e) =>
              handleFieldChange('password', setPassword, e.target.value)
            }
            onBlur={(e) => handleBlur('password', e.target.value)}
            error={errors.password}
            hint={mode !== 'signin' ? 'Use at least 8 characters.' : undefined}
            placeholder={
              mode === 'signin' ? 'Enter your password' : 'Minimum 8 characters'
            }
            autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
            showStrength={mode !== 'signin'}
            disabled={isSubmitting}
          />

          {mode !== 'signin' && (
            <PasswordField
              id="confirm-password"
              name="confirmPassword"
              label="Confirm password"
              value={confirmPassword}
              onChange={(e) =>
                handleFieldChange(
                  'confirmPassword',
                  setConfirmPassword,
                  e.target.value,
                )
              }
              onBlur={(e) => handleBlur('confirmPassword', e.target.value)}
              error={errors.confirmPassword}
              placeholder="Re-enter your password"
              autoComplete="new-password"
              disabled={isSubmitting}
            />
          )}

          {mode === 'signin' && (
            <div className="form-options">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  disabled={isSubmitting}
                />
                <span>Remember me</span>
              </label>
              <button
                type="button"
                className="text-link-btn"
                onClick={() => switchMode('reset')}
                disabled={isSubmitting}
              >
                Forgot password?
              </button>
            </div>
          )}

          {mode === 'signup' && (
            <div className="form-options">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  disabled={isSubmitting}
                />
                <span>Keep me signed in on this device</span>
              </label>
            </div>
          )}

          <button
            type="submit"
            className="primary-btn"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <span className="spinner" aria-hidden="true" />
                <span>{copy.loadingLabel}</span>
              </>
            ) : (
              <span>{copy.submitLabel}</span>
            )}
          </button>
        </form>

        {mode === 'signin' && (
          <div className="auth-footer">
            <div className="divider">
              <span>or</span>
            </div>
            <button
              type="button"
              className="secondary-btn"
              onClick={handleDemoAccess}
              disabled={isSubmitting}
            >
              Continue with Demo Account
            </button>
          </div>
        )}

        {mode === 'reset' && (
          <div className="auth-footer">
            <button
              type="button"
              className="secondary-btn"
              onClick={() => switchMode('signin')}
              disabled={isSubmitting}
            >
              Back to sign in
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
