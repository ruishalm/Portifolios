import { AlertTriangleIcon, CheckCircleIcon, InfoIcon } from './Icons'
import styles from './StatusBanner.module.css'

const VARIANT_META = {
  success: {
    label: 'Confirmado',
    role: 'status',
    Icon: CheckCircleIcon,
  },
  error: {
    label: 'Atenção',
    role: 'alert',
    Icon: AlertTriangleIcon,
  },
  info: {
    label: 'Informação',
    role: 'status',
    Icon: InfoIcon,
  },
}

export function StatusBanner({
  variant = 'info',
  title,
  message,
  children,
  actions,
}) {
  const meta = VARIANT_META[variant] || VARIANT_META.info
  const Icon = meta.Icon

  return (
    <div
      className={`${styles.banner} ${styles[variant] || styles.info}`}
      role={meta.role}
      aria-live={variant === 'error' ? 'assertive' : 'polite'}
    >
      <div className={styles.header}>
        <span className={styles.iconWrap}>
          <Icon size={22} />
        </span>
        <div className={styles.titleGroup}>
          <span className={styles.badge}>{meta.label}</span>
          {title ? <p className={styles.title}>{title}</p> : null}
        </div>
      </div>

      {message ? <p className={styles.message}>{message}</p> : null}
      {children}
      {actions ? <div className={styles.actions}>{actions}</div> : null}
    </div>
  )
}
