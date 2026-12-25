import { useEffect, useState } from 'react'
import Home from './pages/Home.jsx'
import Portfolio from './pages/Portfolio.jsx'
import styles from './App.module.css'

function lerTemaInicial() {
  if (typeof document !== 'undefined') {
    const atual = document.documentElement.dataset.theme
    if (atual === 'light' || atual === 'dark') return atual
  }
  if (typeof window !== 'undefined') {
    try {
      const salvo = window.localStorage.getItem('rm-theme')
      if (salvo === 'light' || salvo === 'dark') return salvo
    } catch {
      // Sem acesso ao armazenamento local, segue preferencia do sistema.
    }
    return 'light'
  }
  return 'light'
}

export default function App() {
  const [tema, setTema] = useState(lerTemaInicial)

  useEffect(() => {
    document.documentElement.dataset.theme = tema
    try {
      window.localStorage.setItem('rm-theme', tema)
    } catch {
      // Ignora restricao de armazenamento privado.
    }
  }, [tema])

  function alternarTema() {
    setTema((atual) => (atual === 'dark' ? 'light' : 'dark'))
  }

  return (
    <div className={styles.app}>
      <a className={styles.skip} href="#conteudo">
        Pular para o conteúdo
      </a>
      {window.location.pathname.replace(/\/+$/, '') === '/portfolio' ? (
        <Portfolio tema={tema} onAlternarTema={alternarTema} />
      ) : (
        <Home tema={tema} onAlternarTema={alternarTema} />
      )}
    </div>
  )
}
