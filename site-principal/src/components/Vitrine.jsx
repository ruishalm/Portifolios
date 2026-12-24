import { useMemo, useState } from 'react'
import { modelosDemonstracao, projetosPublicados } from '../data/site.js'
import { IconeCheck, IconeExterno } from './Icones.jsx'
import styles from './Vitrine.module.css'

const filtros = ['Todos', 'Sites', 'Agentes de IA', 'Apps PWA']

export default function Vitrine() {
  const [filtro, setFiltro] = useState('Todos')

  const projetosFiltrados = useMemo(() => {
    if (filtro === 'Todos') return projetosPublicados
    return projetosPublicados.filter((item) => item.categoria === filtro)
  }, [filtro])

  return (
    <section className={styles.secao} aria-labelledby="vitrine-titulo">
      <div className={styles.container}>
        <div className={styles.cabecalho}>
          <p className={styles.tag}>No ar</p>
          <h2 id="vitrine-titulo" className={styles.titulo}>
            Projetos publicados
          </h2>
          <p className={styles.descricao}>
            Projetos reais em produção e modelos demonstrativos.
          </p>
        </div>

        <div className={styles.filtros} role="group" aria-label="Filtrar projetos publicados">
          {filtros.map((item) => {
            const ativo = item === filtro
            return (
              <button
                key={item}
                type="button"
                aria-pressed={ativo}
                className={`${styles.filtroBtn} ${ativo ? styles.filtroAtivo : ''}`}
                onClick={() => setFiltro(item)}
              >
                {item}
              </button>
            )
          })}
        </div>

        <div className={styles.gradePublicados}>
          {projetosFiltrados.map((projeto) => (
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
            <p className={styles.tag}>Demonstrações</p>
            <h3 className={styles.subtitulo}>Modelos reais para navegar</h3>
            <p className={styles.descricao}>
              Visual próprio de cada nicho, com detalhes dentro do próprio modelo.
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
