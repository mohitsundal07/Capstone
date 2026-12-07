export function BrandMark({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="10" fill="url(#brandGradient)" />
      <path
        d="M11 23.5L16.5 11.5L20.5 19.5L25 13.5"
        stroke="white"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="25" cy="13.5" r="2.2" fill="#A5F3FC" />
      <defs>
        <linearGradient
          id="brandGradient"
          x1="0"
          y1="0"
          x2="36"
          y2="36"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#6366F1" />
          <stop offset="1" stopColor="#0EA5E9" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function MailIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <rect x="2.5" y="4.5" width="15" height="11" rx="2.2" />
      <path
        d="M3.5 6L10 10.8L16.5 6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function LockIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <rect x="4" y="9" width="12" height="8" rx="2" />
      <path
        d="M6.8 9V6.5C6.8 4.73 8.23 3.3 10 3.3C11.77 3.3 13.2 4.73 13.2 6.5V9"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function UserIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <circle cx="10" cy="6.8" r="3.2" />
      <path
        d="M4.2 16.5C4.8 13.7 7.1 12 10 12C12.9 12 15.2 13.7 15.8 16.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function EyeIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <path
        d="M2.2 10C3.8 6.8 6.7 5 10 5C13.3 5 16.2 6.8 17.8 10C16.2 13.2 13.3 15 10 15C6.7 15 3.8 13.2 2.2 10Z"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="10" r="2.3" />
    </svg>
  )
}

export function EyeOffIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <path
        d="M3 3L17 17"
        strokeLinecap="round"
      />
      <path
        d="M8.4 5.2C8.9 5.07 9.44 5 10 5C13.3 5 16.2 6.8 17.8 10C17.1 11.4 16.1 12.6 14.9 13.4M12.2 14.7C11.5 14.9 10.8 15 10 15C6.7 15 3.8 13.2 2.2 10C3.1 8.2 4.4 6.8 6 5.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function AlertCircleIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden="true"
    >
      <circle cx="10" cy="10" r="7.5" />
      <path d="M10 6.5V10.5" strokeLinecap="round" />
      <circle cx="10" cy="13.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function CheckCircleIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden="true"
    >
      <circle cx="10" cy="10" r="7.5" />
      <path
        d="M6.8 10.2L9 12.4L13.4 7.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function ShieldCheckIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <path
        d="M10 2.5L16 5V9.8C16 13.6 13.4 16.8 10 17.8C6.6 16.8 4 13.6 4 9.8V5L10 2.5Z"
        strokeLinejoin="round"
      />
      <path
        d="M7.5 10.1L9.3 11.9L12.8 8.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function ArrowRightIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path d="M4.5 10H15.5" strokeLinecap="round" />
      <path
        d="M11 5.5L15.5 10L11 14.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function LogOutIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden="true"
    >
      <path
        d="M7.5 16.5H4.8C3.9 16.5 3.2 15.8 3.2 14.9V5.1C3.2 4.2 3.9 3.5 4.8 3.5H7.5"
        strokeLinecap="round"
      />
      <path d="M11.5 13.5L15.5 10L11.5 6.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15.2 10H7.5" strokeLinecap="round" />
    </svg>
  )
}
