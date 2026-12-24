import { processo } from '../data/site.js'
import styles from './Processo.module.css'

export default function Processo() {
  return (
    <section id="processo" className={styles.secao} aria-labelledby="processo-titulo">
      <div className={styles.container}>
        <div className={styles.cabecalho}>
          <p className={styles.tag}>Fluxo de entrega</p>
          <h2 id="processo-titulo" className={styles.titulo}>
            Como funciona do início ao ar
          </h2>
        </div>

        <ol className={styles.lista}>
          {processo.map((etapa) => (
            <li key={etapa.numeral} className={styles.item}>
              <span className={styles.numeral}>{etapa.numeral}</span>
              <h3 className={styles.itemTitulo}>{etapa.titulo}</h3>
              <p className={styles.itemTexto}>{etapa.descricao}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
