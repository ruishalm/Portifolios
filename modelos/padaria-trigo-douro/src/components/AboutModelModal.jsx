import { useEffect, useRef } from 'react'
import { SITE_INFO } from '../data/site'
import { IconCheck, IconClose, IconExternal, IconShield, IconUsers } from './Icons'
import styles from './AboutModelModal.module.css'

export function AboutModelModal({ open, onClose }) {
  const closeButtonRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    closeButtonRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className={styles.backdrop}
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-sobre-modelo"
      >
        <div className={styles.header}>
          <div>
            <p className={styles.kicker}>{SITE_INFO.modeloInfo.nivel}</p>
            <h2 id="titulo-sobre-modelo" className={styles.title}>
              {SITE_INFO.modeloInfo.titulo}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Fechar janela sobre o modelo"
          >
            <IconClose size={20} />
          </button>
        </div>

        <div className={styles.body}>
          <p className={styles.lead}>
            Este protótipo demonstra um site comercial conectado ao Painel do Funcionário,
            permitindo que a própria equipe atualize a vitrine sem depender de edição manual de código.
          </p>

          <ul className={styles.list}>
            <li className={styles.listItem}>
              <IconUsers size={18} className={styles.itemIcon} />
              <div>
                <span className={styles.itemTitle}>Painel em três abas</span>
                <p className={styles.itemText}>
                  Gestão completa dividida em Postagens, Equipe e Fornecedores com telefones úteis em um toque.
                </p>
              </div>
            </li>
            <li className={styles.listItem}>
              <IconShield size={18} className={styles.itemIcon} />
              <div>
                <span className={styles.itemTitle}>Isolamento de permissões</span>
                <p className={styles.itemText}>
                  Cargos reutilizáveis definem quem tem plenos poderes, quem pode criar ou apagar postagens e obrigam a troca de senha no primeiro acesso.
                </p>
              </div>
            </li>
            <li className={styles.listItem}>
              <IconCheck size={18} className={styles.itemIcon} />
              <div>
                <span className={styles.itemTitle}>Zero erro silencioso</span>
                <p className={styles.itemText}>
                  Toda consulta ou ação exibe carregamento em skeleton, estado vazio amigável, confirmação visual e aviso claro quando há restrição ou falha.
                </p>
              </div>
            </li>
          </ul>

          <div className={styles.actions}>
            <button type="button" className={styles.secondaryBtn} onClick={onClose}>
              Continuar navegando
            </button>
            <a
              href={SITE_INFO.modeloInfo.urlPortfolio}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primaryLink}
            >
              <span>Ver portfólio de Rafa Munhoz</span>
              <IconExternal size={16} />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
