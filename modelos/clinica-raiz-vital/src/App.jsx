import { useEffect, useRef, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { ModeloModal } from './components/ModeloModal'
import { ContatoPage } from './pages/ContatoPage'
import { DuvidasPage } from './pages/DuvidasPage'
import { EquipePage } from './pages/EquipePage'
import { EspecialidadesPage } from './pages/EspecialidadesPage'
import { HomePage } from './pages/HomePage'
import { NaoEncontradaPage } from './pages/NaoEncontradaPage'
import styles from './App.module.css'

const TITULOS_ROTA = {
  '/': 'Clínica Raiz Vital — Saúde Integrada e Acolhimento',
  '/especialidades': 'Especialidades — Clínica Raiz Vital',
  '/equipe': 'Equipe Clínica — Clínica Raiz Vital',
  '/duvidas': 'Dúvidas Frequentes — Clínica Raiz Vital',
  '/contato': 'Pré-agendamento — Clínica Raiz Vital',
}

function lerTemaInicial() {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.dataset.theme
    if (attr === 'light' || attr === 'dark') return attr
  }
  return 'light'
}

export default function App() {
  const [theme, setTheme] = useState(lerTemaInicial)
  const [modeloModalAberto, setModeloModalAberto] = useState(false)
  const modelTriggerRef = useRef(null)
  const location = useLocation()

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('rv-theme', theme)
    } catch {
      // Ignora falha de armazenamento em navegação restrita
    }
  }, [theme])

  useEffect(() => {
    document.title =
      TITULOS_ROTA[location.pathname] || 'Clínica Raiz Vital'
    window.scrollTo(0, 0)
  }, [location.pathname])

  function alternarTema() {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  return (
    <div className={styles.appShell}>
      <a href="#conteudo-principal" className={styles.skipLink}>
        Pular para o conteúdo
      </a>

      <Header
        theme={theme}
        onToggleTheme={alternarTema}
        onOpenModeloModal={() => setModeloModalAberto(true)}
        modelTriggerRef={modelTriggerRef}
      />

      <main id="conteudo-principal" className={styles.main} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/especialidades" element={<EspecialidadesPage />} />
          <Route path="/equipe" element={<EquipePage />} />
          <Route path="/duvidas" element={<DuvidasPage />} />
          <Route path="/contato" element={<ContatoPage />} />
          <Route path="*" element={<NaoEncontradaPage />} />
        </Routes>
      </main>

      <Footer onOpenModeloModal={() => setModeloModalAberto(true)} />

      <ModeloModal
        isOpen={modeloModalAberto}
        onClose={() => setModeloModalAberto(false)}
        triggerRef={modelTriggerRef}
      />
    </div>
  )
}
