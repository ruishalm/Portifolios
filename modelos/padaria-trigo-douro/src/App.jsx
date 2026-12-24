import { useCallback, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { AboutModelModal } from './components/AboutModelModal'
import { Admin } from './pages/Admin'
import { Home } from './pages/Home'

function readInitialTheme() {
  if (typeof document === 'undefined') return 'light'
  const attr = document.documentElement.getAttribute('data-theme')
  return attr === 'dark' ? 'dark' : 'light'
}

export function App() {
  const [theme, setTheme] = useState(readInitialTheme)
  const [aboutOpen, setAboutOpen] = useState(false)

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark'
      document.documentElement.setAttribute('data-theme', next)
      try {
        window.localStorage.setItem('td-theme', next)
      } catch {
        // Armazenamento local indisponível não impede a troca visual na sessão atual.
      }
      return next
    })
  }, [])

  const openAbout = useCallback(() => setAboutOpen(true), [])
  const closeAbout = useCallback(() => setAboutOpen(false), [])

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <Home
              theme={theme}
              onToggleTheme={handleToggleTheme}
              onOpenAbout={openAbout}
            />
          }
        />
        <Route
          path="/admin"
          element={
            <Admin
              theme={theme}
              onToggleTheme={handleToggleTheme}
              onOpenAbout={openAbout}
            />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <AboutModelModal open={aboutOpen} onClose={closeAbout} />
    </>
  )
}

export default App
