import { useState } from 'react'
import Header from '../components/Header.jsx'
import Hero from '../components/Hero.jsx'
import PadraoQualidade from '../components/PadraoQualidade.jsx'
import Simulador from '../components/Simulador.jsx'
import Vitrine from '../components/Vitrine.jsx'
import SobreContato from '../components/SobreContato.jsx'
import AssistenteChat from '../components/AssistenteChat.jsx'
import Footer from '../components/Footer.jsx'
import { IconeChat } from '../components/Icones.jsx'
import styles from './Home.module.css'

const abasBusca = [
  { id: 'sites', titulo: 'Sites', resumo: 'Página única até sistema com login' },
  { id: 'agentes', titulo: 'Agentes de IA', resumo: 'Atendimento ancorado na sua base' },
  { id: 'pwa', titulo: 'Apps Instaláveis', resumo: 'Na tela inicial sem taxa de loja' },
  { id: 'automacoes', titulo: 'Automações', resumo: 'Rotinas no WhatsApp e planilhas' },
  { id: 'projetos', titulo: 'Publicados', resumo: 'Projetos reais no ar agora' },
]

export default function Home({ tema, onAlternarTema }) {
  const [abaAtiva, setAbaAtiva] = useState('sites')
  const [chatAberto, setChatAberto] = useState(false)

  return (
    <>
      <Header
        tema={tema}
        onAlternarTema={onAlternarTema}
        onSelecionarAba={(novaAba) => setAbaAtiva(novaAba)}
      />

      <main id="conteudo" className={styles.main}>
        <Hero />

        <section id="buscar" className={styles.secaoBusca} aria-labelledby="buscar-titulo">
          <div className={styles.containerBusca}>
            <div className={styles.buscaCabecalho}>
              <p className={styles.buscaTag}>Navegação direta</p>
              <h2 id="buscar-titulo" className={styles.buscaTitulo}>
                O que você busca?
              </h2>
            </div>

            <div className={styles.gradeAbas} role="tablist" aria-label="Escolha o que você busca">
              {abasBusca.map((item) => {
                const ativa = abaAtiva === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={ativa}
                    className={`${styles.abaCard} ${ativa ? styles.abaAtiva : ''}`}
                    onClick={() => setAbaAtiva(item.id)}
                  >
                    <span className={styles.abaNome}>{item.titulo}</span>
                    <span className={styles.abaResumo}>{item.resumo}</span>
                  </button>
                )
              })}

              <button
                type="button"
                className={`${styles.abaCard} ${styles.abaRui}`}
                onClick={() => setChatAberto(true)}
              >
                <span className={styles.abaRuiTopo}>
                  <IconeChat tamanho={16} />
                  <span className={styles.abaNome}>Não sabe? Fale com o Rui</span>
                </span>
                <span className={styles.abaResumo}>Assistente exemplo, também à venda</span>
              </button>
            </div>
          </div>
        </section>

        {abaAtiva === 'projetos' ? (
          <Vitrine />
        ) : (
          <>
            <Simulador frenteId={abaAtiva} />
            {abaAtiva === 'sites' && <PadraoQualidade />}
          </>
        )}

        <SobreContato />
      </main>

      <Footer />
      <AssistenteChat aberto={chatAberto} onAlterarAberto={setChatAberto} />
    </>
  )
}
