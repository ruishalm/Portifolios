import { padraoQualidade } from '../data/site.js'
import { IconeCheck } from './Icones.jsx'
import styles from './PadraoQualidade.module.css'

export default function PadraoQualidade() {
  return (
    <section id="padrao" className={styles.secao} aria-labelledby="padrao-titulo">
      <div className={styles.container}>
        <div className={styles.cabecalho}>
          <p className={styles.tag}>Base obrigatória</p>
          <h2 id="padrao-titulo" className={styles.titulo}>
            Incluso em todo projeto entregue
          </h2>
          <p className={styles.descricao}>
            Estes itens não entram como adicional pago. Nenhum site ou sistema sai sem eles.
          </p>
        </div>

        <div className={styles.grade}>
          {padraoQualidade.map((item) => (
            <article key={item.numero} className={styles.card}>
              <div className={styles.cardTopo}>
                <span className={styles.numeral}>{item.numero}</span>
                <span className={styles.icone} aria-hidden="true">
                  <IconeCheck tamanho={16} />
                </span>
              </div>
              <h3 className={styles.cardTitulo}>{item.titulo}</h3>
              <p className={styles.cardTexto}>{item.descricao}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
