import { useState } from 'react'
import Header from '../components/Header.jsx'
import Hero from '../components/Hero.jsx'
import PadraoQualidade from '../components/PadraoQualidade.jsx'
import Simulador from '../components/Simulador.jsx'
import Vitrine from '../components/Vitrine.jsx'
import Processo from '../components/Processo.jsx'
import SobreContato from '../components/SobreContato.jsx'
import AssistenteChat from '../components/AssistenteChat.jsx'
import Footer from '../components/Footer.jsx'
import styles from './Home.module.css'

export default function Home({ tema, onAlternarTema }) {
  const [selecaoExterna, setSelecaoExterna] = useState(null)

  function handleSimularModelo(frenteId, presetId) {
    setSelecaoExterna({ frenteId, presetId, stamp: Date.now() })
  }

  return (
    <>
      <Header tema={tema} onAlternarTema={onAlternarTema} />
      <main id="conteudo" className={styles.main}>
        <Hero />
        <PadraoQualidade />
        <Simulador selecaoExterna={selecaoExterna} />
        <Vitrine onSimularModelo={handleSimularModelo} />
        <Processo />
        <SobreContato />
      </main>
      <Footer />
      <AssistenteChat />
    </>
  )
}
