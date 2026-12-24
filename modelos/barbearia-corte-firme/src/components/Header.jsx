import { useEffect, useRef, useState } from 'react'
import { barbearia } from '../data/site'
import {
  IconeFechar,
  IconeInfo,
  IconeLua,
  IconeMenu,
  IconeSetaEsquerda,
  IconeSol,
  IconeTesoura,
  IconeWhatsapp,
} from './Icones'
import styles from './Header.module.css'

const linksSecao = [
  { href: '#servicos', rotulo: 'Serviços' },
  { href: '#ambiente', rotulo: 'Ambiente' },
  { href: '#horarios', rotulo: 'Horários' },
]

export default function Header({ tema, onAlternarTema, onAbrirModal, onAbrirWhatsappDemo }) {
  const [menuAberto, setMenuAberto] = useState(false)
  const botaoMenuRef = useRef(null)
  const primeiroLinkRef = useRef(null)

  useEffect(() => {
    if (!menuAberto) return undefined

    const aoPressionarTecla = (event) => {
      if (event.key === 'Escape') {
        setMenuAberto(false)
        botaoMenuRef.current?.focus()
      }
    }

    window.addEventListener('keydown', aoPressionarTecla)
    return () => window.removeEventListener('keydown', aoPressionarTecla)
  }, [menuAberto])

  useEffect(() => {
    if (menuAberto) {
      primeiroLinkRef.current?.focus()
    }
  }, [menuAberto])

  const fecharMenu = () => {
    setMenuAberto(false)
  }

  const abrirSobreModelo = (event) => {
    setMenuAberto(false)
    onAbrirModal(event.currentTarget)
  }

  const proximoTemaLabel = tema === 'dark' ? 'Mudar para tema claro' : 'Mudar para tema escuro'
  const temaTexto = tema === 'dark' ? 'Tema claro' : 'Tema escuro'

  return (
    <header className={styles.header}>
      <div className={styles.faixaModelo}>
        <div className={styles.containerFaixa}>
          <a href="/" className={styles.linkVoltar}>
            <IconeSetaEsquerda size={15} />
            <span>Voltar ao portfólio</span>
          </a>
          <button
            type="button"
            className={styles.botaoFaixa}
            onClick={(event) => onAbrirModal(event.currentTarget)}
          >
            Sobre este modelo
          </button>
        </div>
      </div>

      <div className={styles.barraPrincipal}>
        <div className={styles.containerNav}>
          <a href="#topo" className={styles.marca} onClick={fecharMenu}>
            <span className={styles.emblema}>
              <IconeTesoura size={20} />
            </span>
            <span className={styles.marcaTexto}>
              <span className={styles.marcaNome}>{barbearia.nomeCurto}</span>
              <span className={styles.marcaSub}>Barbearia</span>
            </span>
          </a>

          <nav className={styles.navDesktop} aria-label="Navegação principal">
            <ul className={styles.listaDesktop}>
              {linksSecao.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={styles.linkNav}>
                    {item.rotulo}
                  </a>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className={styles.botaoSecundario}
              onClick={(event) => onAbrirModal(event.currentTarget)}
            >
              <IconeInfo size={17} />
              <span>Sobre este modelo</span>
            </button>

            <button
              type="button"
              className={styles.botaoTema}
              onClick={onAlternarTema}
              aria-label={proximoTemaLabel}
              title={proximoTemaLabel}
            >
              {tema === 'dark' ? <IconeSol size={18} /> : <IconeLua size={18} />}
              <span className={styles.textoTema}>{temaTexto}</span>
            </button>
          </nav>

          <div className={styles.acoesMobile}>
            <button
              type="button"
              className={styles.botaoTema}
              onClick={onAlternarTema}
              aria-label={proximoTemaLabel}
              title={proximoTemaLabel}
            >
              {tema === 'dark' ? <IconeSol size={19} /> : <IconeLua size={19} />}
            </button>

            <button
              ref={botaoMenuRef}
              type="button"
              className={styles.botaoMenu}
              aria-expanded={menuAberto}
              aria-controls="menu-navegacao-mobile"
              aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
              onClick={() => setMenuAberto((atual) => !atual)}
            >
              {menuAberto ? <IconeFechar size={22} /> : <IconeMenu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {menuAberto && (
        <nav
          id="menu-navegacao-mobile"
          className={styles.menuMobile}
          aria-label="Navegação móvel"
        >
          <ul className={styles.listaMobile}>
            {linksSecao.map((item, indice) => (
              <li key={item.href}>
                <a
                  ref={indice === 0 ? primeiroLinkRef : undefined}
                  href={item.href}
                  className={styles.linkMobile}
                  onClick={fecharMenu}
                >
                  {item.rotulo}
                </a>
              </li>
            ))}
          </ul>

          <div className={styles.acoesDrawer}>
            <button
              type="button"
              className={styles.botaoDrawerModelo}
              onClick={abrirSobreModelo}
            >
              <IconeInfo size={18} />
              <span>Sobre este modelo</span>
            </button>

            <button
              type="button"
              className={styles.botaoDrawerZap}
              onClick={(event) => {
                fecharMenu()
                onAbrirWhatsappDemo('', event.currentTarget)
              }}
            >
              <IconeWhatsapp size={18} />
              <span>Agendar no WhatsApp</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  )
}
