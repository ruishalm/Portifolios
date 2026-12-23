import { loja, zap } from '../data/site.js'
import styles from './Header.module.css'
export default function Header() {
  return (
    <header className={styles.header}>
      <a className={styles.marca} href="#topo" aria-label="Nosso Lar Móveis e Modulados — voltar ao topo">
        <span className={styles.script}>Nosso lar móveis</span>
        <span className={styles.ramo}>e modulados</span>
      </a>
      <nav aria-label="Navegação principal">
        <ul className={styles.nav}>
          <li><a href="#ambientes">Ambientes</a></li>
          <li><a href="#projetos">Projetos</a></li>
          <li><a href="#horarios">Horários</a></li>
          <li><a className={styles.cta} href={zap('Olá! Quero um orçamento.')} target="_blank" rel="noreferrer">Orçamento no WhatsApp</a></li>
        </ul>
      </nav>
    </header>
  )
}
