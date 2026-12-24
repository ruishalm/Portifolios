import styles from './Icons.module.css'

function IconBase({ size = 18, className = '', children }) {
  return (
    <svg
      className={`${styles.icon} ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

export function IconWheat({ size = 22, className = '' }) {
  return (
    <IconBase size={size} className={className}>
      <path d="M12 22V10" />
      <path d="M12 10c-2.5 0-4.5-2-4.5-4.5C10 5.5 12 7.5 12 10Z" />
      <path d="M12 10c2.5 0 4.5-2 4.5-4.5-2.5 0-4.5 2-4.5 4.5Z" />
      <path d="M12 15c-2.5 0-4.5-2-4.5-4.5 2.5 0 4.5 2 4.5 4.5Z" />
      <path d="M12 15c2.5 0 4.5-2 4.5-4.5-2.5 0-4.5 2-4.5 4.5Z" />
      <path d="M12 5V2" />
    </IconBase>
  )
}

export function IconSun({ size = 18, className = '' }) {
  return (
    <IconBase size={size} className={className}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </IconBase>
  )
}

export function IconMoon({ size = 18, className = '' }) {
  return (
    <IconBase size={size} className={className}>
      <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z" />
    </IconBase>
  )
}

export function IconMenu({ size = 20, className = '' }) {
  return (
    <IconBase size={size} className={className}>
      <path d="M4 6h16M4 12h16M4 18h16" />
    </IconBase>
  )
}

export function IconClose({ size = 20, className = '' }) {
  return (
    <IconBase size={size} className={className}>
      <path d="M18 6 6 18M6 6l12 12" />
    </IconBase>
  )
}

export function IconCheck({ size = 16, className = '' }) {
  return (
    <IconBase size={size} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="m9 12 2 2 4-4" />
    </IconBase>
  )
}

export function IconFlame({ size = 16, className = '' }) {
  return (
    <IconBase size={size} className={className}>
      <path d="M12 3c2.8 3.2 4.5 5.8 4.5 8.5a4.5 4.5 0 1 1-9 0c0-1.6.7-3.3 2-5 .4 1.5 1.3 2.3 2.3 2.5C11.4 6.9 11.5 5 12 3Z" />
    </IconBase>
  )
}

export function IconAlert({ size = 16, className = '' }) {
  return (
    <IconBase size={size} className={className}>
      <path d="m12 3 9 16H3L12 3Z" />
      <path d="M12 9v4M12 17h.01" />
    </IconBase>
  )
}

export function IconBan({ size = 16, className = '' }) {
  return (
    <IconBase size={size} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="m5.6 5.6 12.8 12.8" />
    </IconBase>
  )
}

export function IconInfo({ size = 16, className = '' }) {
  return (
    <IconBase size={size} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 16v-4M12 8h.01" />
    </IconBase>
  )
}

export function IconClock({ size = 18, className = '' }) {
  return (
    <IconBase size={size} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </IconBase>
  )
}

export function IconMapPin({ size = 18, className = '' }) {
  return (
    <IconBase size={size} className={className}>
      <path d="M12 21s-6-5.4-6-10a6 6 0 1 1 12 0c0 4.6-6 10-6 10Z" />
      <circle cx="12" cy="11" r="2" />
    </IconBase>
  )
}

export function IconPhone({ size = 18, className = '' }) {
  return (
    <IconBase size={size} className={className}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92Z" />
    </IconBase>
  )
}

export function IconLock({ size = 18, className = '' }) {
  return (
    <IconBase size={size} className={className}>
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </IconBase>
  )
}

export function IconShield({ size = 18, className = '' }) {
  return (
    <IconBase size={size} className={className}>
      <path d="M12 2 4 5v6c0 5.2 3.4 9.9 8 11 4.6-1.1 8-5.8 8-11V5l-8-3Z" />
      <path d="m9.5 12 1.8 1.8 3.5-3.8" />
    </IconBase>
  )
}

export function IconTrash({ size = 16, className = '' }) {
  return (
    <IconBase size={size} className={className}>
      <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6" />
    </IconBase>
  )
}

export function IconPlus({ size = 18, className = '' }) {
  return (
    <IconBase size={size} className={className}>
      <path d="M12 5v14M5 12h14" />
    </IconBase>
  )
}

export function IconUsers({ size = 18, className = '' }) {
  return (
    <IconBase size={size} className={className}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </IconBase>
  )
}

export function IconArrowLeft({ size = 18, className = '' }) {
  return (
    <IconBase size={size} className={className}>
      <path d="M19 12H5M12 19l-7-7 7-7" />
    </IconBase>
  )
}

export function IconExternal({ size = 16, className = '' }) {
  return (
    <IconBase size={size} className={className}>
      <path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </IconBase>
  )
}

export function IconRefresh({ size = 16, className = '' }) {
  return (
    <IconBase size={size} className={className}>
      <path d="M21 12a9 9 0 1 1-2.64-6.36" />
      <path d="M21 3v6h-6" />
    </IconBase>
  )
}
