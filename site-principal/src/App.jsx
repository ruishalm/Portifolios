import { useEffect, useState } from 'react'
import Home from './pages/Home.jsx'
import Portfolio from './pages/Portfolio.jsx'
import styles from './App.module.css'

// Claro e o padrao. So a escolha explicita no toggle fica salva, na chave
// rm-theme-escolha. Nada e gravado automaticamente na visita: antes, o tema
// vindo do sistema era salvo como se fosse escolha e forcava o escuro depois.
const CHAVE_ESCOLHA_TEMA = 'rm-theme-escolha'

function lerTemaInicial() {
  if (typeof document !== 'undefined') {
    const atual = document.documentElement.dataset.theme
    if (atual === 'light' || atual === 'dark') return atual
  }
  if (typeof window !== 'undefined') {
    try {
      const escolha = window.localStorage.getItem(CHAVE_ESCOLHA_TEMA)
      if (escolha === 'light' || escolha === 'dark') return escolha
    } catch {
      // Sem acesso ao armazenamento local, fica o claro padrao.
    }
  }
  return 'light'
}

export default function App() {
  const [tema, setTema] = useState(lerTemaInicial)

  useEffect(() => {
    document.documentElement.dataset.theme = tema
  }, [tema])

  function alternarTema() {
    setTema((atual) => {
      const proximo = atual === 'dark' ? 'light' : 'dark'
      try {
        window.localStorage.setItem(CHAVE_ESCOLHA_TEMA, proximo)
      } catch {
        // Ignora restricao de armazenamento privado.
      }
      return proximo
    })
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
