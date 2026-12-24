import { modelosDemonstracao, projetosPublicados } from '../data/site.js'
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
            Propostas sob medida de clientes ficam em links privados. Abaixo estão os projetos
            públicos em funcionamento e os sites-modelo demonstrativos.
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

        <div className={styles.blocoModelos}>
          <div className={styles.cabecalhoModelos}>
            <p className={styles.tag}>Demonstrações interativas</p>
            <h3 className={styles.subtitulo}>Modelos reais para navegar</h3>
            <p className={styles.descricao}>
              Cada exemplo tem identidade visual própria do seu nicho e traz as explicações e
              defesas dentro do próprio site.
            </p>
          </div>

          <div className={styles.gradeModelos}>
            {modelosDemonstracao.map((modelo) => (
              <article key={modelo.id} className={styles.card}>
                <div className={styles.cardTopo}>
                  <span className={styles.nivel}>{modelo.nivel}</span>
                  <span className={styles.categoria}>{modelo.formato}</span>
                </div>
                <h4 className={styles.cardTitulo}>{modelo.nome}</h4>
                <p className={styles.cardTexto}>{modelo.resumo}</p>
                <a
                  href={modelo.url}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.btnModelo}
                >
                  <span>Abrir modelo</span>
                  <IconeExterno tamanho={16} />
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
