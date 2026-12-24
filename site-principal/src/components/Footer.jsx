import { perfil } from '../data/site.js'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <p className={styles.marca}>{perfil.nome}</p>
        <address className={styles.endereco}>
          {perfil.cidade} · {perfil.whatsappExibicao} · {perfil.email}
        </address>
        <p className={styles.links}>
          <a href={perfil.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <span aria-hidden="true">·</span>
          <a href={perfil.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </p>
      </div>
    </footer>
  )
}
