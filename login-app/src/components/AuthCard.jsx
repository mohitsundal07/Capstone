import { useState } from 'react'
import {
  getRememberedEmail,
  resetPassword,
  signIn,
  signInDemo,
  signUp,
} from '../services/authService'
import {
  validateEmail,
  validateName,
  validatePassword,
} from '../utils/validation'
import {
  AlertCircleIcon,
  ArrowRightIcon,
  BrandMark,
  CheckCircleIcon,
  MailIcon,
  UserIcon,
} from './Icons'
import { PasswordField } from './PasswordField'

const MODE_COPY = {
  signin: {
    title: 'Welcome back',
    subtitle: 'Enter your email and password to access your workspace.',
    submitLabel: 'Sign in',
    loadingLabel: 'Signing in...',
  },
  signup: {
    title: 'Create your account',
    subtitle: 'Start building with your FlyRank workspace in seconds.',
    submitLabel: 'Create account',
    loadingLabel: 'Creating account...',
  },
  reset: {
    title: 'Reset your password',
    subtitle: 'Enter your registered email and choose a new password.',
    submitLabel: 'Update password',
    loadingLabel: 'Updating password...',
  },
}

export function AuthCard({ onAuthenticated }) {
  const rememberedEmail = getRememberedEmail()

  const [mode, setMode] = useState('signin')
  const [name, setName] = useState('')
  const [email, setEmail] = useState(rememberedEmail)
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(Boolean(rememberedEmail))

  const [touched, setTouched] = useState({})
  const [errors, setErrors] = useState({})
  const [banner, setBanner] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const copy = MODE_COPY[mode]

  function switchMode(nextMode) {
    setMode(nextMode)
    setPassword('')
    setConfirmPassword('')
    setTouched({})
    setErrors({})
    setBanner(null)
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
        if (!value) return 'Please confirm your password.'
        if (value !== currentPassword) return 'Passwords do not match.'
        return ''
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
        confirmPassword: validateField('confirmPassword', confirmPassword, value),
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
        setMode('signin')
        setPassword('')
        setConfirmPassword('')
        setTouched({})
        setErrors({})
        setBanner({
          type: 'success',
          message: 'Password updated successfully. You can now sign in.',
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

  return (
    <section className="auth-card" aria-labelledby="auth-heading">
      <div className="mobile-brand">
        <BrandMark className="mobile-brand-mark" />
        <span className="mobile-brand-name">FlyRank</span>
      </div>

      {mode !== 'reset' && (
        <div className="mode-tabs" role="tablist" aria-label="Authentication mode">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'signin'}
            className={`mode-tab ${mode === 'signin' ? 'is-active' : ''}`}
            onClick={() => switchMode('signin')}
            disabled={isSubmitting}
          >
            Sign in
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'signup'}
            className={`mode-tab ${mode === 'signup' ? 'is-active' : ''}`}
            onClick={() => switchMode('signup')}
            disabled={isSubmitting}
          >
            Create account
          </button>
        </div>
      )}

      <header className="auth-header">
        <h1 id="auth-heading">{copy.title}</h1>
        <p>{copy.subtitle}</p>
      </header>

      {banner && (
        <div
          className={`status-banner is-${banner.type}`}
          role={banner.type === 'error' ? 'alert' : 'status'}
          aria-live="polite"
        >
          <span className="status-banner-icon">
            {banner.type === 'error' ? <AlertCircleIcon /> : <CheckCircleIcon />}
          </span>
          <span>{banner.message}</span>
        </div>
      )}

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        {mode === 'signup' && (
          <div className="field-group">
            <label className="field-label" htmlFor="full-name">
              Full name
            </label>
            <div className={`input-wrapper ${errors.name ? 'has-error' : ''}`}>
              <span className="input-icon">
                <UserIcon />
              </span>
              <input
                id="full-name"
                name="name"
                type="text"
                value={name}
                onChange={(e) => handleFieldChange('name', setName, e.target.value)}
                onBlur={(e) => handleBlur('name', e.target.value)}
                placeholder="Alex Rivera"
                autoComplete="name"
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'full-name-error' : undefined}
              />
            </div>
            {errors.name && (
              <p id="full-name-error" className="field-error" role="alert">
                {errors.name}
              </p>
            )}
          </div>
        )}

        <div className="field-group">
          <label className="field-label" htmlFor="email-address">
            Email address
          </label>
          <div className={`input-wrapper ${errors.email ? 'has-error' : ''}`}>
            <span className="input-icon">
              <MailIcon />
            </span>
            <input
              id="email-address"
              name="email"
              type="email"
              value={email}
              onChange={(e) => handleFieldChange('email', setEmail, e.target.value)}
              onBlur={(e) => handleBlur('email', e.target.value)}
              placeholder="you@company.com"
              autoComplete="email"
              disabled={isSubmitting}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-address-error' : undefined}
            />
          </div>
          {errors.email && (
            <p id="email-address-error" className="field-error" role="alert">
              {errors.email}
            </p>
          )}
        </div>

        <PasswordField
          id="password"
          label={mode === 'reset' ? 'New password' : 'Password'}
          value={password}
          onChange={(e) => handleFieldChange('password', setPassword, e.target.value)}
          onBlur={(e) => handleBlur('password', e.target.value)}
          error={errors.password}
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
            label="Confirm password"
            value={confirmPassword}
            onChange={(e) =>
              handleFieldChange('confirmPassword', setConfirmPassword, e.target.value)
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
          className="primary-submit-btn"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <span className="spinner" aria-hidden="true" />
              <span>{copy.loadingLabel}</span>
            </>
          ) : (
            <>
              <span>{copy.submitLabel}</span>
              <ArrowRightIcon className="btn-arrow" />
            </>
          )}
        </button>
      </form>

      {mode === 'signin' && (
        <div className="auth-footer">
          <div className="divider">
            <span>or explore immediately</span>
          </div>
          <button
            type="button"
            className="secondary-btn"
            onClick={handleDemoAccess}
            disabled={isSubmitting}
          >
            Continue with Demo Workspace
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
    </section>
  )
}
