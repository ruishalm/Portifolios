import { useState } from 'react'
import Header from '../components/Header.jsx'
import Hero from '../components/Hero.jsx'
import Problemas from '../components/Problemas.jsx'
import ExemploModelo from '../components/ExemploModelo.jsx'
import Precos from '../components/Precos.jsx'
import SobreContato from '../components/SobreContato.jsx'
import AssistenteChat from '../components/AssistenteChat.jsx'
import Footer from '../components/Footer.jsx'
import Revelar from '../components/Revelar.jsx'
import styles from './Home.module.css'

// Raiz é venda: problema, exemplo, preço aberto, WhatsApp.
// Trabalho publicado mora em /portfolio.
export default function Home({ tema, onAlternarTema }) {
  const [chatAberto, setChatAberto] = useState(false)

  return (
    <>
      <Header tema={tema} onAlternarTema={onAlternarTema} pagina="inicio" />

      <main id="conteudo" className={styles.main}>
        <Hero />
        {/* Problemas revela item a item por dentro, sem fade da seção inteira. */}
        <Problemas onAbrirChat={() => setChatAberto(true)} />
        <Revelar>
          <ExemploModelo />
        </Revelar>
        <Revelar>
          <Precos />
        </Revelar>
        <Revelar>
          <SobreContato />
        </Revelar>
      </main>

      <Footer />
      <AssistenteChat aberto={chatAberto} onAlterarAberto={setChatAberto} />
    </>
  )
}
