import { projetosPublicados } from '../data/site.js'
import { IconeCheck, IconeExterno } from './Icones.jsx'
import styles from './Vitrine.module.css'

export default function Vitrine() {
  return (
    <section className={styles.secao} aria-labelledby="vitrine-titulo">
      <div className={styles.container}>
        <div className={styles.cabecalho}>
          <p className={styles.tag}>No ar</p>
          <h2 id="vitrine-titulo" className={styles.titulo}>
            Projetos publicados
          </h2>
          <p className={styles.descricao}>
            Propostas sob medida de clientes ficam em links privados. Abaixo estão apenas projetos
            públicos em funcionamento.
          </p>
        </div>

        <div className={styles.gradePublicados}>
          {projetosPublicados.map((projeto) => (
            <article key={projeto.id} className={styles.card}>
              <div className={styles.cardTopo}>
                <span className={styles.seloStatus}>
                  <IconeCheck tamanho={14} />
                  <span>{projeto.status}</span>
                </span>
                <span className={styles.categoria}>{projeto.categoria}</span>
              </div>

              <h3 className={styles.cardTitulo}>{projeto.nome}</h3>
              <p className={styles.cardTexto}>{projeto.resumo}</p>

              <ul className={styles.destaques}>
                {projeto.destaques.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>

              <a
                href={projeto.url}
                target="_blank"
                rel="noreferrer"
                className={styles.btnLink}
              >
                <span>Abrir projeto</span>
                <IconeExterno tamanho={16} />
              </a>
            </article>
          ))}
        </div>

        <p className={styles.notaModelos}>
          Modelos demonstrativos interativos serão adicionados aqui assim que cada site-modelo for
          publicado, com todas as informações dentro do próprio modelo.
        </p>
      </div>
    </section>
  )
}
