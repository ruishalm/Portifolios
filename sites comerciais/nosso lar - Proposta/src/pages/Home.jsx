import Header from '../components/Header.jsx'
import Hero from '../components/Hero.jsx'
import Ambientes from '../components/Ambientes.jsx'
import Galeria from '../components/Galeria.jsx'
import ComoFunciona from '../components/ComoFunciona.jsx'
import Horarios from '../components/Horarios.jsx'
import Instagram from '../components/Instagram.jsx'
import Footer from '../components/Footer.jsx'
import { zap } from '../data/site.js'
import styles from './Home.module.css'
export default function Home() {
  return (<>
    <Header />
    <main id="conteudo">
      <Hero /><Ambientes /><Galeria /><ComoFunciona /><Horarios /><Instagram />
    </main>
    <Footer />
    <a className={styles.zapFlutuante} href={zap('Olá! Quero um orçamento.')}
       target="_blank" rel="noreferrer" aria-label="Conversar com a loja no WhatsApp">WhatsApp</a>
  </>)
}
