import { montarLinkWhatsApp } from '../lib/whatsapp.js'
import { IconeLosango, IconeSetaDireita, IconeWhatsApp } from './Icones.jsx'
import styles from './Hero.module.css'

export default function Hero() {
  const urlWhatsapp = montarLinkWhatsApp(
    'Olá, Rafa. Quero tirar uma ideia do papel e receber uma proposta.',
  )

  return (
    <section id="topo" className={styles.hero} aria-labelledby="hero-titulo">
      <div className={styles.container}>
        <p className={styles.eyebrow}>
          <IconeLosango tamanho={10} />
          <span>Catálogo Técnico e Comercial</span>
          <IconeLosango tamanho={10} />
        </p>

        <h1 id="hero-titulo" className={styles.titulo}>
          Sites, sistemas e agentes de IA com preço aberto.
        </h1>

        <p className={styles.subtitulo}>
          Escolha abaixo o que você busca, simule a estimativa na hora e compare entrega única com
          o plano de 12 meses com manutenção.
        </p>

        <div className={styles.acoes}>
          <a href="#buscar" className={styles.btnPrimario}>
            <span>O que você busca</span>
            <IconeSetaDireita tamanho={18} />
          </a>
          <a
            href={urlWhatsapp}
            target="_blank"
            rel="noreferrer"
            className={styles.btnSecundario}
          >
            <IconeWhatsApp tamanho={18} />
            <span>Falar no WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  )
}
