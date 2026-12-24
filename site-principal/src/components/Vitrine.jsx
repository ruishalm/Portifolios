import { useMemo, useState } from 'react'
import { modelosCatalogo, projetosPublicados } from '../data/site.js'
import { IconeCheck, IconeExterno, IconeSetaDireita } from './Icones.jsx'
import styles from './Vitrine.module.css'

const filtros = ['Todos', 'Sites', 'Agentes de IA', 'Apps Instaláveis']

export default function Vitrine({ onSimularModelo }) {
  const [aba, setAba] = useState('publicados')
  const [filtro, setFiltro] = useState('Todos')

  const modelosFiltrados = useMemo(() => {
    if (filtro === 'Todos') return modelosCatalogo
    return modelosCatalogo.filter((item) => item.categoria === filtro)
  }, [filtro])

  function handleSimular(modelo) {
    onSimularModelo(modelo.frenteId, modelo.presetId)
    const alvo = document.getElementById('simulador')
    if (alvo) alvo.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="vitrine" className={styles.secao} aria-labelledby="vitrine-titulo">
      <div className={styles.container}>
        <div className={styles.cabecalho}>
          <p className={styles.tag}>Portfólio e referência</p>
          <h2 id="vitrine-titulo" className={styles.titulo}>
            Projetos publicados e modelos de catálogo
          </h2>
          <p className={styles.descricao}>
            Propostas sob medida de clientes ficam em links privados. Aqui entram apenas projetos
            publicados e modelos neutros de referência.
          </p>
        </div>

        <div className={styles.abas} role="tablist" aria-label="Tipo de exibição da vitrine">
          <button
            type="button"
            role="tab"
            aria-selected={aba === 'publicados'}
            className={`${styles.aba} ${aba === 'publicados' ? styles.abaAtiva : ''}`}
            onClick={() => setAba('publicados')}
          >
            Projetos publicados
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={aba === 'modelos'}
            className={`${styles.aba} ${aba === 'modelos' ? styles.abaAtiva : ''}`}
            onClick={() => setAba('modelos')}
          >
            Catálogo de modelos
          </button>
        </div>

        {aba === 'publicados' ? (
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
        ) : (
          <div>
            <div className={styles.filtros} role="group" aria-label="Filtrar modelos por frente">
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

            {modelosFiltrados.length === 0 ? (
              <p className={styles.vazio}>
                Nenhum modelo encontrado para essa categoria no momento.
              </p>
            ) : (
              <div className={styles.gradeModelos}>
                {modelosFiltrados.map((modelo) => (
                  <article key={modelo.id} className={styles.card}>
                    <div className={styles.cardTopo}>
                      <span className={styles.nivel}>{modelo.nivel}</span>
                      <span className={styles.categoria}>{modelo.categoria}</span>
                    </div>
                    <h3 className={styles.cardTitulo}>{modelo.titulo}</h3>
                    <p className={styles.cardTexto}>{modelo.resumo}</p>
                    <button
                      type="button"
                      className={styles.btnSimular}
                      onClick={() => handleSimular(modelo)}
                    >
                      <span>Simular este formato</span>
                      <IconeSetaDireita tamanho={16} />
                    </button>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
