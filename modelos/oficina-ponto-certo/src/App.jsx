import { useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { ThemeProvider } from './lib/theme.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import ModalSobre from './components/ModalSobre.jsx'
import Home from './pages/Home.jsx'
import Cliente from './pages/Cliente.jsx'
import Admin from './pages/Admin.jsx'
import styles from './App.module.css'

export default function App() {
  const [sobreAberto, setSobreAberto] = useState(false)

  return (
    <ThemeProvider>
      <div className={styles.shell}>
        <Header onAbrirSobre={() => setSobreAberto(true)} />

        <main id="conteudo" className={styles.main} tabIndex={-1}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cliente" element={<Cliente />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer onAbrirSobre={() => setSobreAberto(true)} />

        <ModalSobre
          aberto={sobreAberto}
          aoFechar={() => setSobreAberto(false)}
        />
      </div>
    </ThemeProvider>
  )
}
