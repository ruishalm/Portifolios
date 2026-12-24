import { padraoQualidade } from '../data/site.js'
import { IconeCheck } from './Icones.jsx'
import styles from './PadraoQualidade.module.css'

export default function PadraoQualidade() {
  return (
    <section id="padrao" className={styles.secao} aria-labelledby="padrao-titulo">
      <div className={styles.container}>
        <div className={styles.cabecalho}>
          <p className={styles.tag}>Incluso em todo projeto</p>
          <h2 id="padrao-titulo" className={styles.titulo}>
            Boas práticas mínimas pro seu site ser decente
          </h2>
          <p className={styles.descricao}>
            Nada disso é cobrado como extra. Todo projeto já sai com isso pronto.
          </p>
        </div>

        <ul className={styles.lista}>
          {padraoQualidade.map((item) => (
            <li key={item.numero} className={styles.item}>
              <span className={styles.icone} aria-hidden="true">
                <IconeCheck tamanho={14} />
              </span>
              <span className={styles.texto}>
                <strong className={styles.itemTitulo}>{item.titulo}:</strong>{' '}
                <span className={styles.itemDesc}>{item.descricao}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
