import { ambientes, zap } from '../data/site.js'
import styles from './Ambientes.module.css'
export default function Ambientes() {
  return (
    <section id="ambientes" className={styles.secao} aria-labelledby="ambientes-titulo">
      <h2 id="ambientes-titulo" className={styles.titulo}>Ambientes</h2>
      <ul className={styles.lista}>
        {ambientes.map((a) => (
          <li key={a}>
            <a className={styles.circulo} href={zap(`Olá! Quero orçamento de: ${a}.`)}
               target="_blank" rel="noreferrer" aria-label={`Pedir orçamento de ${a} no WhatsApp`}>
              {a}</a>
          </li>
        ))}
      </ul>
    </section>
  )
}
