import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRightIcon, ChevronDownIcon } from '../components/Icons'
import { perguntasFrequentes } from '../data/site'
import styles from './DuvidasPage.module.css'

export function DuvidasPage() {
  const [abertas, setAbertas] = useState(() => [perguntasFrequentes[0].id])

  function alternarItem(id) {
    setAbertas((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  function expandirTodas() {
    setAbertas(perguntasFrequentes.map((item) => item.id))
  }

  function recolherTodas() {
    setAbertas([])
  }

  return (
    <div className={styles.page}>
      <header className={styles.intro}>
        <h1 className={styles.title}>Dúvidas frequentes</h1>
        <p className={styles.lead}>
          Respostas objetivas sobre funcionamento das consultas, teleconsulta, emissão de recibo para reembolso e política de remarcação.
        </p>
      </header>

      <div className={styles.toolbar}>
        <button
          type="button"
          className={styles.toolbarButton}
          onClick={expandirTodas}
        >
          Expandir todas
        </button>
        <button
          type="button"
          className={styles.toolbarButton}
          onClick={recolherTodas}
        >
          Recolher todas
        </button>
      </div>

      <section className={styles.list} aria-label="Perguntas e respostas">
        {perguntasFrequentes.map((item) => {
          const aberta = abertas.includes(item.id)
          const buttonId = `faq-btn-${item.id}`
          const panelId = `faq-panel-${item.id}`

          return (
            <article key={item.id} className={styles.item}>
              <h2 className={styles.itemHeading}>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={aberta}
                  aria-controls={panelId}
                  onClick={() => alternarItem(item.id)}
                  className={styles.trigger}
                >
                  <span>{item.pergunta}</span>
                  <ChevronDownIcon
                    size={20}
                    className={`${styles.chevron} ${aberta ? styles.chevronOpen : ''}`.trim()}
                  />
                </button>
              </h2>

              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                hidden={!aberta}
                className={styles.panel}
              >
                <p>{item.resposta}</p>
              </div>
            </article>
          )
        })}
      </section>

      <section className={styles.ctaBox} aria-labelledby="duvida-cta-title">
        <div>
          <h2 id="duvida-cta-title" className={styles.ctaTitle}>
            Ficou com alguma questão específica?
          </h2>
          <p className={styles.ctaText}>
            Você pode incluir uma observação no pré-agendamento e nossa recepção orienta antes da confirmação.
          </p>
        </div>

        <Link to="/contato" className={styles.ctaLink}>
          <span>Ir para agendamento</span>
          <ArrowRightIcon size={17} />
        </Link>
      </section>
    </div>
  )
}
