import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Admin from './pages/Admin.jsx'
import styles from './App.module.css'
export default function App() {
  return (<>
    <a className={styles.skip} href="#conteudo">Pular para o conteúdo</a>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/admin" element={<Admin />} />
      <Route path="/painel" element={<Admin />} />
      <Route path="*" element={<Home />} />
    </Routes>
  </>)
}
