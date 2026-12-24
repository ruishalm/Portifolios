import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { siteConfig } from '../data/site.js'
import { useTheme } from '../lib/theme.jsx'
import {
  IconArrowLeft,
  IconClose,
  IconInfo,
  IconMenu,
  IconMoon,
  IconSun,
  IconWrench,
} from './Icons.jsx'
import styles from './Header.module.css'

export default function Header({ onAbrirSobre }) {
  const [menuAberto, setMenuAberto] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const location = useLocation()

  useEffect(() => {
    setMenuAberto(false)
  }, [location.pathname])

  useEffect(() => {
    if (!menuAberto) return undefined
    function aoTeclar(e) {
      if (e.key === 'Escape') {
        setMenuAberto(false)
      }
    }
    window.addEventListener('keydown', aoTeclar)
    return () => window.removeEventListener('keydown', aoTeclar)
  }, [menuAberto])

  const ehEscuro = theme === 'dark'

  return (
    <header className={styles.header}>
      <a className="skipLink" href="#conteudo">
        Pular para o conteúdo
      </a>

      <div className={styles.faixaPortfolio}>
        <div className={styles.faixaPortfolioInner}>
          <a href="/" className={styles.linkVoltarPortfolio}>
            <IconArrowLeft size={15} />
            <span>Voltar ao portfólio</span>
          </a>
          <span className={styles.faixaNivelTag}>Modelo Nível IV</span>
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.barraSuperior}>
          <Link className={styles.marca} to="/">
            <span className={styles.marcaIcone}>
              <IconWrench size={20} />
            </span>
            <span className={styles.marcaTextos}>
              <strong className={styles.marcaNome}>{siteConfig.nome}</strong>
              <span className={styles.marcaSub}>{siteConfig.subtitulo}</span>
            </span>
          </Link>

          <div className={styles.controlesMobile}>
            <button
              type="button"
              className={styles.botaoIcone}
              onClick={toggleTheme}
              aria-pressed={ehEscuro}
              aria-label={ehEscuro ? 'Ativar tema claro' : 'Ativar tema escuro'}
              title={ehEscuro ? 'Tema claro' : 'Tema escuro'}
            >
              {ehEscuro ? <IconSun size={19} /> : <IconMoon size={19} />}
            </button>

            <button
              type="button"
              className={styles.botaoMenu}
              onClick={() => setMenuAberto((prev) => !prev)}
              aria-expanded={menuAberto}
              aria-controls="navegacao-principal"
              aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
            >
              {menuAberto ? <IconClose size={20} /> : <IconMenu size={20} />}
              <span>{menuAberto ? 'Fechar' : 'Menu'}</span>
            </button>
          </div>
        </div>

        <nav
          id="navegacao-principal"
          aria-label="Navegação principal"
          className={`${styles.nav} ${menuAberto ? styles.navAberto : ''}`}
        >
          <ul className={styles.listaLinks}>
            <li>
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `${styles.link} ${isActive ? styles.linkAtivo : ''}`
                }
              >
                Início
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/cliente"
                className={({ isActive }) =>
                  `${styles.link} ${isActive ? styles.linkAtivo : ''}`
                }
              >
                Área do cliente
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/admin"
                className={({ isActive }) =>
                  `${styles.link} ${isActive ? styles.linkAtivo : ''}`
                }
              >
                Painel do funcionário
              </NavLink>
            </li>
          </ul>

          <div className={styles.acoesNav}>
            <button
              type="button"
              className={styles.botaoSobre}
              onClick={() => {
                setMenuAberto(false)
                onAbrirSobre()
              }}
            >
              <IconInfo size={17} />
              <span>Sobre este modelo</span>
            </button>

            <button
              type="button"
              className={`${styles.botaoTemaDesktop}`}
              onClick={toggleTheme}
              aria-pressed={ehEscuro}
            >
              {ehEscuro ? <IconSun size={17} /> : <IconMoon size={17} />}
              <span>{ehEscuro ? 'Tema claro' : 'Tema escuro'}</span>
            </button>
          </div>
        </nav>
      </div>
    </header>
  )
}
