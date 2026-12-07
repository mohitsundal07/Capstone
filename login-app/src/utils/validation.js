const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export const MIN_PASSWORD_LENGTH = 8

export function validateName(name) {
  const trimmed = name.trim()
  if (!trimmed) {
    return 'Full name is required.'
  }
  if (trimmed.length < 2) {
    return 'Name must be at least 2 characters long.'
  }
  return ''
}

export function validateEmail(email) {
  const trimmed = email.trim()
  if (!trimmed) {
    return 'Email address is required.'
  }
  if (!EMAIL_REGEX.test(trimmed)) {
    return 'Enter a valid email address (e.g., name@company.com).'
  }
  return ''
}

export function validatePassword(password) {
  if (!password) {
    return 'Password is required.'
  }
  if (password.length < MIN_PASSWORD_LENGTH) {
    return `Password must be at least ${MIN_PASSWORD_LENGTH} characters long.`
  }
  return ''
}

export function validateConfirmPassword(confirmPassword, password) {
  if (!confirmPassword) {
    return 'Please confirm your password.'
  }
  if (confirmPassword !== password) {
    return 'Passwords do not match.'
  }
  return ''
}

export function getPasswordStrength(password) {
  if (!password) {
    return { score: 0, label: '', level: 'none' }
  }

  const checks = [
    password.length >= MIN_PASSWORD_LENGTH,
    /[A-Z]/.test(password),
    /[a-z]/.test(password),
    /\d/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ]

  const score = checks.filter(Boolean).length

  if (password.length < MIN_PASSWORD_LENGTH || score <= 2) {
    return { score, label: 'Weak', level: 'weak' }
  }
  if (score <= 4) {
    return { score, label: 'Good', level: 'medium' }
  }
  return { score, label: 'Strong', level: 'strong' }
}
