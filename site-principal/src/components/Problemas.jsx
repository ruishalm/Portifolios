import { problemas } from '../data/venda.js'
import { montarLinkWhatsApp } from '../lib/whatsapp.js'
import { IconeWhatsApp } from './Icones.jsx'
import styles from './Problemas.module.css'

export default function Problemas() {
  return (
    <section id="problemas" className={styles.secao} aria-labelledby="problemas-titulo">
      <div className={styles.container}>
        <p className={styles.tag}>Por onde começar</p>
        <h2 id="problemas-titulo" className={styles.titulo}>
          Qual problema é o seu?
        </h2>
        <p className={styles.descricao}>
          Eu analiso o negócio antes de indicar formato. Produto certo é consequência, não ponto
          de partida.
        </p>

        <div className={styles.grade}>
          {problemas.map((item) => (
            <article key={item.id} className={styles.card}>
              <h3 className={styles.problema}>{item.problema}</h3>
              <p className={styles.solucao}>{item.solucao}</p>
              <a
                href={montarLinkWhatsApp(item.mensagemWhatsApp)}
                target="_blank"
                rel="noreferrer"
                className={styles.btn}
              >
                <IconeWhatsApp tamanho={16} />
                <span>É o meu caso</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
