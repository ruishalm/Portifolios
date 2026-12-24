import { useEffect, useId, useRef } from 'react'
import { modeloInfo, siteConfig } from '../data/site'
import { ArrowRightIcon, CheckCircleIcon, CloseIcon } from './Icons'
import styles from './ModeloModal.module.css'

export function ModeloModal({ isOpen, onClose, triggerRef }) {
  const titleId = useId()
  const closeButtonRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      triggerRef?.current?.focus()
    }
  }, [isOpen, onClose, triggerRef])

  if (!isOpen) return null

  const whatsappText = encodeURIComponent(
    'Olá, Rafa! Vi o modelo Nível II (Clínica Raiz Vital) e quero conversar sobre um site multipáginas assim.'
  )
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappModelo}?text=${whatsappText}`

  return (
    <div
      className={styles.backdrop}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <div
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <div className={styles.topRow}>
          <div>
            <p className={styles.eyebrow}>{modeloInfo.subtitulo}</p>
            <h2 id={titleId} className={styles.title}>
              {modeloInfo.titulo}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Fechar janela sobre este modelo"
          >
            <CloseIcon size={20} />
          </button>
        </div>

        <p className={styles.summary}>{modeloInfo.resumo}</p>

        <ul className={styles.topicList}>
          {modeloInfo.topicos.map((topico) => (
            <li key={topico.titulo} className={styles.topicItem}>
              <span className={styles.topicTitle}>
                <span className={styles.topicIcon}>
                  <CheckCircleIcon size={18} />
                </span>
                <span>{topico.titulo}</span>
              </span>
              <p className={styles.topicText}>{topico.texto}</p>
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.primaryLink}
          >
            <span>Quero um site assim</span>
            <ArrowRightIcon size={18} />
          </a>

          <a href={siteConfig.portfolioUrl} className={styles.secondaryLink}>
            Voltar ao portfólio
          </a>
        </div>
      </div>
    </div>
  )
}
