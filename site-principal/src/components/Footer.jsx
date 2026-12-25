import { perfil } from '../data/site.js'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <p className={styles.marca}>{perfil.nome}</p>
        <address className={styles.endereco}>
          {perfil.whatsappExibicao} · {perfil.email}
        </address>
        <p className={styles.links}>
          <a href={perfil.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn (abre em nova aba)">
            LinkedIn
          </a>
          <span aria-hidden="true">·</span>
          <a href={perfil.github} target="_blank" rel="noreferrer" aria-label="GitHub (abre em nova aba)">
            GitHub
          </a>
        </p>
      </div>
    </footer>
  )
}
