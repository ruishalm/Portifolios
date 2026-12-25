import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { servicosPrincipais, siteConfig } from '../data/site.js'
import { listarPostagens } from '../lib/store.js'
import {
  IconAlert,
  IconArrowRight,
  IconCar,
  IconClock,
  IconGauge,
  IconShield,
  IconUser,
  IconWrench,
} from '../components/Icons.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import styles from './Home.module.css'

const ICONES_SERVICO = {
  revisao: IconWrench,
  diagnostico: IconGauge,
  freios: IconShield,
  climatizacao: IconCar,
}

export default function Home() {
  const [posts, setPosts] = useState(null)
  const [erroPosts, setErroPosts] = useState('')

  async function carregarAvisos() {
    setErroPosts('')
    setPosts(null)
    try {
      const lista = await listarPostagens()
      setPosts(lista)
    } catch (err) {
      setErroPosts(err.message || 'Não foi possível carregar os avisos da oficina.')
      setPosts([])
    }
  }

  useEffect(() => {
    carregarAvisos()
  }, [])

  return (
    <div className={styles.pagina}>
      <section className={styles.hero} aria-labelledby="titulo-principal">
        <div className={styles.container}>
          <div className={styles.heroGrid}>
            <div className={styles.heroTexto}>
              <span className={styles.etiqueta}>
                <IconWrench size={15} />
                <span>{siteConfig.subtitulo}</span>
              </span>

              <h1 id="titulo-principal" className={styles.heroTitulo}>
                Manutenção precisa com acompanhamento transparente de cada etapa
              </h1>

              <p className={styles.heroDescricao}>
                Na <strong>{siteConfig.nome}</strong>, você acompanha diagnósticos,
                aprovação de peças e previsão de entrega em tempo real, com histórico
                isolado por cliente e equipe organizada por função.
              </p>

              <div className={styles.heroAcoes}>
                <Link className={styles.botaoPrimario} to="/cliente">
                  <IconUser size={18} />
                  <span>Área do cliente</span>
                  <IconArrowRight size={16} />
                </Link>

                <Link className={styles.botaoSecundario} to="/admin">
                  <IconShield size={18} />
                  <span>Painel do funcionário</span>
                </Link>
              </div>
            </div>

            <aside className={styles.painelResumo} aria-label="Resumo operacional">
              <h2 className={styles.painelTitulo}>Fluxo de oficina conectado</h2>
              <p className={styles.painelTexto}>
                Cada entrada gera uma ordem de serviço identificada com estados claros
                para evitar dúvidas na retirada do veículo.
              </p>

              <ul className={styles.listaEtapas}>
                <li className={styles.etapaItem}>
                  <StatusBadge status="Em análise" />
                  <span>Diagnóstico técnico inicial em bancada</span>
                </li>
                <li className={styles.etapaItem}>
                  <StatusBadge status="Aguardando peça" />
                  <span>Cotação e entrega com distribuidoras parceiras</span>
                </li>
                <li className={styles.etapaItem}>
                  <StatusBadge status="Pronto para retirada" />
                  <span>Veículo revisado e liberado no pátio</span>
                </li>
                <li className={styles.etapaItem}>
                  <StatusBadge status="Concluído" />
                  <span>Histórico registrado na garagem do cliente</span>
                </li>
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <section className={styles.secaoAlt} aria-labelledby="titulo-estrutura">
        <div className={styles.container}>
          <div className={styles.cabecalhoSecao}>
            <h2 id="titulo-estrutura" className={styles.tituloSecao}>
              Estrutura da oficina
            </h2>
            <p className={styles.subtituloSecao}>
              Equipamentos de diagnóstico eletrônico e box organizado para cada revisão.
            </p>
          </div>

          <div className={styles.gradeEstrutura}>
            <figure className={styles.cardEstrutura}>
              <div className={styles.monitorBar}>
                <span className={styles.monitorDot} aria-hidden="true" />
                <span>BOX 01 · DIAGNÓSTICO ELETRÔNICO</span>
              </div>
              <div className={styles.frameEstrutura}>
                <img
                  src={`${import.meta.env.BASE_URL}img/bancada-diagnostico.webp`}
                  alt="Bancada de oficina moderna com tablet de diagnóstico eletrônico junto ao motor"
                  loading="lazy"
                  className={styles.fotoEstrutura}
                />
              </div>
            </figure>

            <figure className={styles.cardEstrutura}>
              <div className={styles.monitorBar}>
                <span className={styles.monitorDot} aria-hidden="true" />
                <span>BOX 02 · FREIOS E SUSPENSÃO</span>
              </div>
              <div className={styles.frameEstrutura}>
                <img
                  src={`${import.meta.env.BASE_URL}img/revisao-mecanica.webp`}
                  alt="Mecânico inspecionando freios a disco e suspensão em elevador hidráulico"
                  loading="lazy"
                  className={styles.fotoEstrutura}
                />
              </div>
            </figure>
          </div>
        </div>
      </section>

      <section className={styles.secao} aria-labelledby="titulo-servicos">
        <div className={styles.container}>
          <div className={styles.cabecalhoSecao}>
            <h2 id="titulo-servicos" className={styles.tituloSecao}>
              Serviços principais
            </h2>
            <p className={styles.subtituloSecao}>
              Procedimentos técnicos executados com peças homologadas e garantia registrada
              em ordem de serviço.
            </p>
          </div>

          <ul className={styles.gradeServicos}>
            {servicosPrincipais.map((servico) => {
              const Icone = ICONES_SERVICO[servico.id] || IconWrench
              return (
                <li key={servico.id} className={styles.cardServico}>
                  <span className={styles.iconeServico}>
                    <Icone size={20} />
                  </span>
                  <h3 className={styles.cardTitulo}>{servico.titulo}</h3>
                  <p className={styles.cardTexto}>{servico.resumo}</p>
                  <p className={styles.prazo}>
                    <IconClock size={15} />
                    <span>Prazo médio: {servico.prazoMedio}</span>
                  </p>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className={styles.secaoAlt} aria-labelledby="titulo-avisos">
        <div className={styles.container}>
          <div className={styles.cabecalhoSecao}>
            <h2 id="titulo-avisos" className={styles.tituloSecao}>
              Avisos e campanhas da oficina
            </h2>
            <p className={styles.subtituloSecao}>
              Comunicados publicados pela equipe através do Painel do funcionário.
            </p>
          </div>

          {posts === null ? (
            <ul className={styles.gradeAvisos} aria-label="Carregando avisos da oficina">
              <li className={styles.skeletonAviso} />
              <li className={styles.skeletonAviso} />
              <li className={styles.skeletonAviso} />
            </ul>
          ) : erroPosts ? (
            <div className={styles.caixaErro} role="alert">
              <IconAlert size={20} />
              <div className={styles.erroConteudo}>
                <p>{erroPosts}</p>
                <button
                  type="button"
                  className={styles.botaoSecundario}
                  onClick={carregarAvisos}
                >
                  Tentar novamente
                </button>
              </div>
            </div>
          ) : posts.length === 0 ? (
            <div className={styles.caixaVazia}>
              <p>
                Nenhum aviso publicado no momento. Novos comunicados adicionados no Painel
                do funcionário aparecem aqui automaticamente.
              </p>
            </div>
          ) : (
            <ul className={styles.gradeAvisos}>
              {posts.map((post) => (
                <li
                  key={post.id}
                  className={`${styles.cardAviso} ${
                    post.destaque ? styles.cardAvisoDestaque : ''
                  }`}
                >
                  <div className={styles.avisoSelos}>
                    <span className={styles.categoriaTag}>{post.categoria}</span>
                    {post.destaque && <span className={styles.destaqueTag}>Destaque</span>}
                  </div>
                  <h3 className={styles.cardTitulo}>{post.titulo}</h3>
                  <p className={styles.cardTexto}>{post.resumo}</p>
                  <p className={styles.avisoMeta}>
                    Atualizado em {post.criadoEm} por {post.autor}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  )
}
