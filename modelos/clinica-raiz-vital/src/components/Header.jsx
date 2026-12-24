import { useEffect, useId, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { navegacao, siteConfig } from '../data/site'
import {
  ArrowLeftIcon,
  CloseIcon,
  InfoIcon,
  LeafMark,
  MenuIcon,
  MoonIcon,
  SunIcon,
} from './Icons'
import styles from './Header.module.css'

export function Header({ theme, onToggleTheme, onOpenModeloModal, modelTriggerRef }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuId = useId()
  const location = useLocation()

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!menuOpen) return
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  const isDark = theme === 'dark'
  const themeButtonLabel = isDark ? 'Tema claro' : 'Tema escuro'
  const themeAriaLabel = isDark
    ? 'Alternar para tema claro'
    : 'Alternar para tema escuro'

  return (
    <header className={styles.header}>
      <div className={styles.utilityBar}>
        <div className={styles.utilityInner}>
          <a href="/" className={styles.backLink}>
            <ArrowLeftIcon size={15} />
            <span>Voltar ao portfólio</span>
          </a>
          <button
            ref={modelTriggerRef}
            type="button"
            className={styles.modelButton}
            onClick={onOpenModeloModal}
          >
            <InfoIcon size={17} />
            <span>Sobre este modelo</span>
          </button>
        </div>
      </div>

      <div className={styles.mainBar}>
        <NavLink to="/" className={styles.brand}>
          <LeafMark size={30} />
          <span className={styles.brandText}>{siteConfig.nomeClinica}</span>
        </NavLink>

        <nav className={styles.desktopNav} aria-label="Navegação principal">
          <ul className={styles.desktopNavList}>
            {navegacao.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`.trim()
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.controls}>
          <button
            type="button"
            className={styles.themeButton}
            onClick={onToggleTheme}
            aria-label={themeAriaLabel}
            aria-pressed={isDark}
          >
            {isDark ? <SunIcon size={19} /> : <MoonIcon size={19} />}
            <span className={styles.themeLabel}>{themeButtonLabel}</span>
          </button>

          <button
            type="button"
            className={styles.menuButton}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls={menuId}
            aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          >
            {menuOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
            <span>{menuOpen ? 'Fechar' : 'Menu'}</span>
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id={menuId}
          className={styles.mobileNav}
          aria-label="Navegação principal móvel"
        >
          <ul className={styles.mobileNavList}>
            {navegacao.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`.trim()
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  )
}
