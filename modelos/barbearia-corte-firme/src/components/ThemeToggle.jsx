import { useState } from 'react'
import styles from './ThemeToggle.module.css'

export default function ThemeToggle({ isDark, onToggle, className = '' }) {
  const [interagiu, setInteragiu] = useState(false)

  function handleClick() {
    setInteragiu(true)
    onToggle()
  }

  const label = isDark ? 'Ativar tema claro' : 'Ativar tema escuro'

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={label}
      title={isDark ? 'Tema claro' : 'Tema escuro'}
      onClick={handleClick}
      className={`${styles.btn} ${className}`.trim()}
    >
      <span
        className={`${styles.track} ${isDark ? styles.dark : ''} ${
          interagiu ? styles.animated : ''
        }`.trim()}
      >
        <span className={styles.thumb} aria-hidden="true" />
        <span className={`${styles.iconSlot} ${styles.sun}`} aria-hidden="true">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
          </svg>
        </span>
        <span className={`${styles.iconSlot} ${styles.moon}`} aria-hidden="true">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z" />
          </svg>
        </span>
      </span>
    </button>
  )
}
