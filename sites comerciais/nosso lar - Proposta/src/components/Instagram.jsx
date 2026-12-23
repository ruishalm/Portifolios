import { loja } from '../data/site.js'
import styles from './Instagram.module.css'
// Feed embutido exige token da Graph API em backend — ver README.
// Por ora: chamada direta para o perfil oficial.
export default function Instagram() {
  return (
    <section className={styles.secao} aria-labelledby="insta-titulo">
      <h2 id="insta-titulo" className={styles.titulo}>No Instagram</h2>
      <p>Projetos, bastidores e novidades da loja em{' '}
        <a href={loja.instagram} target="_blank" rel="noreferrer">{loja.instagramArroba}</a>.</p>
      <a className={styles.botao} href={loja.instagram} target="_blank" rel="noreferrer">
        Abrir o Instagram da loja</a>
    </section>
  )
}
