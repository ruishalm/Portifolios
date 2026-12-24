import { useCallback, useEffect, useRef, useState } from 'react'
import Footer from './components/Footer'
import Galeria from './components/Galeria'
import Header from './components/Header'
import Hero from './components/Hero'
import Horarios from './components/Horarios'
import ModalModelo from './components/ModalModelo'
import ModalWhatsappDemo from './components/ModalWhatsappDemo'
import Servicos from './components/Servicos'
import styles from './App.module.css'

const THEME_STORAGE_KEY = 'cf-theme'

function obterTemaInicial() {
  try {
    const salvo = localStorage.getItem(THEME_STORAGE_KEY)
    if (salvo === 'light' || salvo === 'dark') return salvo
  } catch {
    // Segue com o tema padrão escuro caso o armazenamento esteja bloqueado.
  }

  return 'dark'
}

export default function App() {
  const [tema, setTema] = useState(obterTemaInicial)
  const [modalAberto, setModalAberto] = useState(false)
  const [whatsappDemo, setWhatsappDemo] = useState({ aberto: false, contexto: '' })
  const origemModalRef = useRef(null)
  const origemWhatsappRef = useRef(null)

  useEffect(() => {
    document.documentElement.dataset.theme = tema
    try {
      localStorage.setItem(THEME_STORAGE_KEY, tema)
    } catch {
      // Ignora erro caso o navegador restrinja localStorage.
    }
  }, [tema])

  const alternarTema = () => {
    setTema((atual) => (atual === 'dark' ? 'light' : 'dark'))
  }

  const abrirModal = useCallback((elementoOrigem) => {
    origemModalRef.current = elementoOrigem || document.activeElement
    setModalAberto(true)
  }, [])

  const fecharModal = useCallback(() => {
    setModalAberto(false)
    window.requestAnimationFrame(() => {
      if (origemModalRef.current && typeof origemModalRef.current.focus === 'function') {
        origemModalRef.current.focus()
      }
    })
  }, [])

  const abrirWhatsappDemo = useCallback((contexto = '', elementoOrigem = null) => {
    origemWhatsappRef.current = elementoOrigem || document.activeElement
    setWhatsappDemo({ aberto: true, contexto })
  }, [])

  const fecharWhatsappDemo = useCallback(() => {
    setWhatsappDemo({ aberto: false, contexto: '' })
    window.requestAnimationFrame(() => {
      if (origemWhatsappRef.current && typeof origemWhatsappRef.current.focus === 'function') {
        origemWhatsappRef.current.focus()
      }
    })
  }, [])

  return (
    <div className={styles.pagina}>
      <a href="#conteudo" className={styles.skipLink}>
        Pular para o conteúdo
      </a>

      <Header
        tema={tema}
        onAlternarTema={alternarTema}
        onAbrirModal={abrirModal}
        onAbrirWhatsappDemo={abrirWhatsappDemo}
      />

      <main id="conteudo" className={styles.principal} tabIndex={-1}>
        <Hero onAbrirWhatsappDemo={abrirWhatsappDemo} />
        <Servicos onAbrirWhatsappDemo={abrirWhatsappDemo} />
        <Galeria />
        <Horarios onAbrirWhatsappDemo={abrirWhatsappDemo} />
      </main>

      <Footer onAbrirModal={abrirModal} />

      <ModalModelo aberto={modalAberto} onFechar={fecharModal} />
      <ModalWhatsappDemo
        aberto={whatsappDemo.aberto}
        contexto={whatsappDemo.contexto}
        onFechar={fecharWhatsappDemo}
      />
    </div>
  )
}
