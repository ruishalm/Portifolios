import { loja } from '../data/site.js'
import styles from './Horarios.module.css'
function abertoAgora(d = new Date()) {
  const dia = d.getDay(); const min = d.getHours() * 60 + d.getMinutes()
  if (dia === 0) return min >= 570 && min < 840
  return min >= 480 && min < 1140
}
export default function Horarios() {
  const aberto = abertoAgora()
  return (
    <section id="horarios" className={styles.secao} aria-labelledby="horarios-titulo">
      <div className={styles.caixa}>
        <p className={styles.script}>Nosso lar móveis e modulados</p>
        <h2 id="horarios-titulo" className={styles.titulo} aria-label="Horário de funcionamento">
          <span aria-hidden="true">funciona</span>
          <span aria-hidden="true" className={styles.faixa}>horário de</span>
          <span aria-hidden="true">mento</span>
        </h2>
        <p className={aberto ? styles.aberto : styles.fechado} role="status">
          {aberto ? 'Aberto agora' : 'Fechado agora'}</p>
        <dl>
          {loja.horarios.map((h) => (
            <div key={h.dias}><dt>{h.dias}</dt><dd>{h.horas}</dd></div>
          ))}
        </dl>
        <address>{loja.endereco}</address>
        <a className={styles.botao} href={loja.maps} target="_blank" rel="noreferrer">Como chegar</a>
      </div>
    </section>
  )
}
