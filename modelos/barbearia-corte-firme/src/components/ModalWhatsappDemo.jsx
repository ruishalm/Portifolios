import { useEffect, useRef } from 'react'
import { IconeFechar, IconeWhatsapp } from './Icones'
import styles from './ModalWhatsappDemo.module.css'

export default function ModalWhatsappDemo({ aberto, contexto, onFechar }) {
  const botaoFecharRef = useRef(null)

  useEffect(() => {
    if (!aberto) return undefined

    window.requestAnimationFrame(() => {
      botaoFecharRef.current?.focus()
    })

    const aoTeclar = (event) => {
      if (event.key === 'Escape') {
        onFechar()
      }
    }

    window.addEventListener('keydown', aoTeclar)
    return () => window.removeEventListener('keydown', aoTeclar)
  }, [aberto, onFechar])

  if (!aberto) return null

  return (
    <div
      className={styles.overlay}
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onFechar()
      }}
    >
      <div
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-wpp-titulo"
      >
        <div className={styles.topo}>
          <span className={styles.selo}>
            <IconeWhatsapp size={17} />
            <span>Botão de demonstração</span>
          </span>
          <button
            ref={botaoFecharRef}
            type="button"
            className={styles.btnIconeFechar}
            aria-label="Fechar aviso"
            onClick={onFechar}
          >
            <IconeFechar size={19} />
          </button>
        </div>

        <h2 id="modal-wpp-titulo" className={styles.titulo}>
          Esse botão conecta o seu cliente direto ao seu WhatsApp.
        </h2>

        {contexto && (
          <p className={styles.contexto}>{contexto}</p>
        )}

        <div className={styles.rodape}>
          <button type="button" className={styles.btnFechar} onClick={onFechar}>
            Fechar
          </button>
        </div>
      </div>
    </div>
  )
}
