const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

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
  if (password.length < 8) {
    return 'Password must be at least 8 characters long.'
  }
  return ''
}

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

export function getPasswordStrength(password) {
  const checks = {
    minLength: password.length >= 8,
    hasUpper: /[A-Z]/.test(password),
    hasLower: /[a-z]/.test(password),
    hasNumber: /\d/.test(password),
    hasSymbol: /[^A-Za-z0-9]/.test(password),
  }

  const score = Object.values(checks).filter(Boolean).length

  let label = 'Too short'
  let level = 'weak'
  if (password.length === 0) {
    label = ''
    level = 'none'
  } else if (score <= 2) {
    label = 'Weak'
    level = 'weak'
  } else if (score === 3 || score === 4) {
    label = 'Good'
    level = 'medium'
  } else {
    label = 'Strong'
    level = 'strong'
  }

  return { checks, score, label, level }
}
