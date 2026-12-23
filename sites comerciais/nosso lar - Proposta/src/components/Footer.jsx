import { loja } from '../data/site.js'
import styles from './Footer.module.css'
export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.script}>Nosso lar móveis e modulados</p>
      <address>{loja.endereco} · WhatsApp {loja.whatsappExibicao}</address>
      <p><a href={loja.instagram} target="_blank" rel="noreferrer">{loja.instagramArroba}</a></p>
      <p className={styles.credito}>feito por <s>muse</s> <span>Rafa Munhoz</span></p>
    </footer>
  )
}
