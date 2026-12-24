import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { SITE_INFO } from '../data/site'
import {
  IconArrowLeft,
  IconClose,
  IconInfo,
  IconLock,
  IconMenu,
  IconMoon,
  IconSun,
  IconWheat,
} from './Icons'
import styles from './Header.module.css'

export function Header({ theme, onToggleTheme, onOpenAbout, variant = 'home' }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)

  useEffect(() => {
    if (!menuOpen) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)
  const isDark = theme === 'dark'

  const renderLinks = (isMobile = false) => {
    if (variant === 'admin') {
      return (
        <>
          <Link to="/" className={styles.navLink} onClick={isMobile ? closeMenu : undefined}>
            <IconArrowLeft size={16} />
            <span>Voltar à vitrine</span>
          </Link>
          <button
            type="button"
            className={styles.navButton}
            onClick={() => {
              if (isMobile) closeMenu()
              onOpenAbout()
            }}
          >
            <IconInfo size={16} />
            <span>Sobre este modelo</span>
          </button>
        </>
      )
    }

    return (
      <>
        <a href="#fornadas" className={styles.navLink} onClick={isMobile ? closeMenu : undefined}>
          Fornadas
        </a>
        <a href="#sobre" className={styles.navLink} onClick={isMobile ? closeMenu : undefined}>
          A padaria
        </a>
        <a href="#localizacao" className={styles.navLink} onClick={isMobile ? closeMenu : undefined}>
          Horários
        </a>
        <Link to="/admin" className={styles.adminLink} onClick={isMobile ? closeMenu : undefined}>
          <IconLock size={15} />
          <span>Painel do funcionário</span>
        </Link>
        <button
          type="button"
          className={styles.navButton}
          onClick={() => {
            if (isMobile) closeMenu()
            onOpenAbout()
          }}
        >
          <IconInfo size={16} />
          <span>Sobre este modelo</span>
        </button>
      </>
    )
  }

  return (
    <header className={styles.header}>
      <div className={styles.portfolioBar}>
        <div className={styles.portfolioInner}>
          <a href="/" className={styles.portfolioBack}>
            <IconArrowLeft size={15} />
            <span>Voltar ao portfólio</span>
          </a>
          <span className={styles.portfolioTag}>Modelo Nível III</span>
        </div>
      </div>

      <div className={styles.inner}>
        <Link to="/" className={styles.brand}>
          <span className={styles.brandMark}>
            <IconWheat size={20} />
          </span>
          <span className={styles.brandText}>
            <span className={styles.brandName}>{SITE_INFO.nome}</span>
            <span className={styles.brandTag}>
              {variant === 'admin' ? 'Painel interno' : 'Fermentação natural'}
            </span>
          </span>
        </Link>

        <nav className={styles.desktopNav} aria-label="Navegação principal">
          {renderLinks(false)}
        </nav>

        <div className={styles.controls}>
          <button
            type="button"
            className={styles.iconBtn}
            onClick={onToggleTheme}
            aria-label={isDark ? 'Ativar tema claro' : 'Ativar tema escuro'}
          >
            {isDark ? <IconSun size={18} /> : <IconMoon size={18} />}
            <span className={styles.themeLabel}>{isDark ? 'Tema claro' : 'Tema escuro'}</span>
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            className={styles.menuBtn}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="menu-navegacao-mobile"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {menuOpen ? <IconClose size={20} /> : <IconMenu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="menu-navegacao-mobile"
          className={styles.mobileNav}
          aria-label="Navegação móvel"
        >
          {renderLinks(true)}
        </nav>
      )}
    </header>
  )
}
