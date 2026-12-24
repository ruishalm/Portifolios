import { useEffect, useState } from 'react'
import { perfil } from '../data/site.js'
import { montarLinkWhatsApp } from '../lib/whatsapp.js'
import { IconeFechar, IconeLua, IconeMenu, IconeSol, IconeWhatsApp } from './Icones.jsx'
import styles from './Header.module.css'

const links = [
  { href: '#buscar', label: 'Serviços', acao: 'servicos' },
  { href: '#buscar', label: 'Projetos', acao: 'projetos' },
  { href: '#contato', label: 'Contato', acao: null },
]

export default function Header({ tema, onAlternarTema, onSelecionarAba }) {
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
    'Olá, Rafa. Vim pelo seu portfólio e quero conversar sobre um projeto.',
  )

  function handleLink(item) {
    setMenuAberto(false)
    if (item.acao === 'projetos' && onSelecionarAba) {
      onSelecionarAba('projetos')
    }
  }

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a href="#topo" className={styles.marca}>
          <span className={styles.monograma} aria-hidden="true">RM</span>
          <span className={styles.nomeWrap}>
            <span className={styles.nome}>{perfil.nome}</span>
            <span className={styles.sub}>Sites e Sistemas</span>
          </span>
        </a>

        <div className={styles.acoesTopo}>
          <button
            type="button"
            className={styles.btnTema}
            onClick={onAlternarTema}
            aria-label={tema === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'}
          >
            {tema === 'dark' ? <IconeSol tamanho={18} /> : <IconeLua tamanho={18} />}
            <span className={styles.textoTema}>{tema === 'dark' ? 'Claro' : 'Escuro'}</span>
          </button>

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
            {links.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className={styles.link}
                  onClick={() => handleLink(item)}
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
