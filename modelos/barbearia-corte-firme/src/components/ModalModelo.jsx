import { useEffect, useRef } from 'react'
import { modeloInfo, rafaMunhoz, zapRafa } from '../data/site'
import {
  IconeEscudo,
  IconeFechar,
  IconeSetaDireita,
  IconeWhatsapp,
} from './Icones'
import styles from './ModalModelo.module.css'

export default function ModalModelo({ aberto, onFechar }) {
  const botaoFecharRef = useRef(null)

  useEffect(() => {
    if (!aberto) return undefined

    const overflowAnterior = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    botaoFecharRef.current?.focus()

    const aoPressionarTecla = (event) => {
      if (event.key === 'Escape') {
        onFechar()
      }
    }

    window.addEventListener('keydown', aoPressionarTecla)
    return () => {
      document.body.style.overflow = overflowAnterior
      window.removeEventListener('keydown', aoPressionarTecla)
    }
  }, [aberto, onFechar])

  if (!aberto) return null

  return (
    <div
      className={styles.overlay}
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onFechar()
        }
      }}
    >
      <div
        className={styles.dialogo}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-modelo-titulo"
        aria-describedby="modal-modelo-resumo"
      >
        <div className={styles.topo}>
          <div className={styles.tituloGrupo}>
            <span className={styles.etiqueta}>{modeloInfo.nivel}</span>
            <h2 id="modal-modelo-titulo" className={styles.titulo}>
              {modeloInfo.titulo}
            </h2>
          </div>

          <button
            ref={botaoFecharRef}
            type="button"
            className={styles.botaoFechar}
            aria-label="Fechar janela"
            onClick={onFechar}
          >
            <IconeFechar size={20} />
          </button>
        </div>

        <p id="modal-modelo-resumo" className={styles.resumo}>
          {modeloInfo.resumo}
        </p>

        <ul className={styles.listaGarantias}>
          {modeloInfo.garantias.map((item) => (
            <li key={item.titulo} className={styles.itemGarantia}>
              <span className={styles.iconeGarantia}>
                <IconeEscudo size={18} />
              </span>
              <div className={styles.textoGarantia}>
                <h3 className={styles.tituloGarantia}>{item.titulo}</h3>
                <p className={styles.descricaoGarantia}>{item.texto}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className={styles.rodape}>
          <a
            href={zapRafa()}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.botaoQuero}
          >
            <IconeWhatsapp size={19} />
            <span>Quero um site assim</span>
          </a>

          <a href={rafaMunhoz.portfolioUrl} className={styles.linkPortfolio}>
            <span>Voltar ao portfólio</span>
            <IconeSetaDireita size={18} />
          </a>
        </div>
      </div>
    </div>
  )
}
