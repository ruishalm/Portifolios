import { useEffect, useState } from 'react'
import { perfil } from '../data/site.js'
import { montarLinkWhatsApp } from '../lib/whatsapp.js'
import { IconeFechar, IconeMenu, IconeWhatsApp } from './Icones.jsx'
import ThemeToggle from './ThemeToggle.jsx'
import styles from './Header.module.css'

const linksPorPagina = {
  inicio: [
    { href: '#problemas', label: 'Soluções' },
    { href: '#precos', label: 'Preços' },
    { href: '/portfolio', label: 'Portfólio' },
    { href: '#contato', label: 'Contato' },
  ],
  portfolio: [
    { href: '/', label: 'Soluções' },
    { href: '#projetos', label: 'Projetos' },
    { href: '#contato', label: 'Contato' },
  ],
}

export default function Header({ tema, onAlternarTema, pagina = 'inicio' }) {
  const [menuAberto, setMenuAberto] = useState(false)

  useEffect(() => {
    function aoPressionarTecla(evento) {
      if (evento.key === 'Escape') {
        setMenuAberto(false)
      }
    }
    if (menuAberto) {
      window.addEventListener('keydown', aoPressionarTecla)
    }
    return () => window.removeEventListener('keydown', aoPressionarTecla)
  }, [menuAberto])

  const urlWhatsapp = montarLinkWhatsApp(
    'Olá, Rafa. Vim pelo seu site e quero conversar sobre um problema do meu negócio.',
  )


  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a href="/" className={styles.marca}>
          <span className={styles.monograma} aria-hidden="true">RM</span>
          <span className={styles.nomeWrap}>
            <span className={styles.nome}>{perfil.nome}</span>
            <span className={styles.sub}>Soluções para negócios</span>
          </span>
        </a>

        <div className={styles.acoesTopo}>
          <ThemeToggle isDark={tema === 'dark'} onToggle={onAlternarTema} />

          <button
            type="button"
            className={styles.btnMenu}
            onClick={() => setMenuAberto((aberto) => !aberto)}
            aria-expanded={menuAberto}
            aria-controls="menu-principal"
            aria-label={menuAberto ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          >
            {menuAberto ? <IconeFechar tamanho={20} /> : <IconeMenu tamanho={20} />}
          </button>
        </div>

        <nav
          id="menu-principal"
          aria-label="Navegação principal"
          className={`${styles.nav} ${menuAberto ? styles.navAberta : ''}`}
        >
          <ul className={styles.lista}>
            {(linksPorPagina[pagina] || linksPorPagina.inicio).map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className={styles.link}
                  onClick={() => setMenuAberto(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={urlWhatsapp}
            target="_blank"
            rel="noreferrer"
            className={styles.cta}
            aria-label="WhatsApp (abre em nova aba)"
            onClick={() => setMenuAberto(false)}
          >
            <IconeWhatsApp tamanho={17} />
            <span>WhatsApp</span>
          </a>
        </nav>
      </div>
    </header>
  )
}
