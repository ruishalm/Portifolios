import styles from './ComoFunciona.module.css'
// Caixa única no estilo do story de horários — sem cards numerados.
export default function ComoFunciona() {
  return (
    <section className={styles.secao} aria-labelledby="como-titulo">
      <div className={styles.caixa}>
        <p className={styles.script}>Nosso lar móveis</p>
        <h2 id="como-titulo" className={styles.titulo}>como <span>funciona</span></h2>
        <p>Traga as medidas do ambiente, ou mande foto e medida pelo WhatsApp.</p>
        <p aria-hidden="true" className={styles.estrela}>✦</p>
        <p>A gente monta a proposta do modulado ou do móvel, com valor fechado e sem compromisso.</p>
        <p aria-hidden="true" className={styles.estrela}>✦</p>
        <p>Entrega e montagem grátis na sua casa. É a regra da casa desde sempre.</p>
      </div>
    </section>
  )
}
