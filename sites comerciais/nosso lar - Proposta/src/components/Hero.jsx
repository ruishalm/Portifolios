import { loja, zap } from '../data/site.js'
import styles from './Hero.module.css'
export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="titulo">
      <p className={styles.selo}>desde {loja.desde} · Sacomã</p>
      <h1 id="titulo" className={styles.titulo}>Nosso Lar <span>móveis e modulados</span></h1>
      <p className={styles.texto}>Móvel e modulado sob medida para o seu espaço,
        com <strong>entrega e montagem grátis</strong>.</p>
      <div className={styles.acoes}>
        <a className={styles.botao} href={zap('Olá! Quero um orçamento de móvel/modulado.')} target="_blank" rel="noreferrer">
          Pedir orçamento no WhatsApp</a>
        <a className={styles.botaoSec} href="#projetos">Ver projetos entregues</a>
      </div>
    </section>
  )
}
