import { useMemo, useState } from 'react'
import Header from '../components/Header.jsx'
import AssistenteChat from '../components/AssistenteChat.jsx'
import Footer from '../components/Footer.jsx'
import Revelar from '../components/Revelar.jsx'
import { projetosPortfolio } from '../data/portfolio.js'
import { IconeCheck, IconeExterno, IconeSetaDireita } from '../components/Icones.jsx'
import styles from './Portfolio.module.css'

const filtros = ['Todos', ...new Set(projetosPortfolio.map((projeto) => projeto.categoria))]

// Portfólio é prova para quem quer ver o que já foi feito.
// Quem quer comprar volta para a raiz, que fala de problema e preço.
export default function Portfolio({ tema, onAlternarTema }) {
  const [filtro, setFiltro] = useState('Todos')
  const [chatAberto, setChatAberto] = useState(false)

  const projetosFiltrados = useMemo(() => {
    if (filtro === 'Todos') return projetosPortfolio
    return projetosPortfolio.filter((projeto) => projeto.categoria === filtro)
  }, [filtro])

  return (
    <>
      <Header tema={tema} onAlternarTema={onAlternarTema} pagina="portfolio" />

      <main id="conteudo" className={styles.main}>
        <section className={styles.cabecalhoSecao} aria-labelledby="portfolio-titulo">
          <div className={styles.container}>
            <p className={styles.tag}>Portfólio</p>
            <h1 id="portfolio-titulo" className={styles.titulo}>
              O que já está no ar
            </h1>
            <p className={styles.descricao}>
              {projetosPortfolio.length} projetos no ar. Cada um com o problema que resolveu, o que
              foi construído e a etiqueta do que ele é. Cliente só aparece aqui com aprovação.
            </p>
            <a href="/" className={styles.linkVenda}>
              <span>Quer resolver um problema do seu negócio?</span>
              <IconeSetaDireita tamanho={16} />
            </a>
          </div>
        </section>

        <Revelar>
        <section id="projetos" className={styles.secao} aria-label="Projetos publicados">
          <div className={styles.container}>
            <div className={styles.filtros} role="group" aria-label="Filtrar projetos">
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

            {projetosFiltrados.length === 0 ? (
              <p className={styles.vazio}>Nenhum projeto nesta categoria ainda.</p>
            ) : (
              <div className={styles.grade}>
                {projetosFiltrados.map((projeto, indice) => (
                  <article key={projeto.id} className={styles.card}>
                    <div className={styles.cardTopo}>
                      <span className={styles.seloStatus}>
                        <IconeCheck tamanho={14} />
                        <span>{projeto.status}</span>
                      </span>
                      <span className={styles.categoria}>{projeto.categoria}</span>
                    </div>

                    <p className={styles.cardNumero} aria-hidden="true">
                      {String(indice + 1).padStart(2, '0')}
                    </p>
                    <h2 className={styles.cardTitulo}>{projeto.nome}</h2>
                    {projeto.tags && (
                      <ul className={styles.tags} aria-label="Tipo de projeto">
                        {projeto.tags.map((tag) => (
                          <li
                            key={tag}
                            className={`${styles.tagBalao} ${tag === '+18' ? styles.tagAdulto : ''}`}
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    )}
                    <p className={styles.cardTexto}>{projeto.resumo}</p>

                    {projeto.problema && (
                      <p className={styles.detalhe}>
                        <strong>Problema:</strong> {projeto.problema}
                      </p>
                    )}
                    {projeto.feito && (
                      <p className={styles.detalhe}>
                        <strong>O que foi feito:</strong> {projeto.feito}
                      </p>
                    )}

                    <ul className={styles.destaques}>
                      {projeto.destaques.map((destaque) => (
                        <li key={destaque}>{destaque}</li>
                      ))}
                    </ul>

                    <a
                      href={projeto.url}
                      target="_blank"
                      rel="noreferrer"
                      className={styles.btnLink}
                    >
                      <span>Abrir projeto</span>
                      <span className={styles.srOnly}>(abre em nova aba)</span>
                      <IconeExterno tamanho={16} />
                    </a>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
        </Revelar>

        <section className={styles.fechamento} aria-label="Voltar para as soluções">
          <div className={styles.container}>
            <p className={styles.fechamentoTexto}>
              Isso é o que já foi feito. O que dá para fazer pelo seu negócio fica na outra página.
            </p>
            <a href="/" className={styles.linkVenda}>
              <span>Ver as soluções</span>
              <IconeSetaDireita tamanho={16} />
            </a>
          </div>
        </section>
      </main>

      <Footer />
      <AssistenteChat aberto={chatAberto} onAlterarAberto={setChatAberto} />
    </>
  )
}
