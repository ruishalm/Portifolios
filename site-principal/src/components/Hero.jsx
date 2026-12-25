import { montarLinkWhatsApp } from '../lib/whatsapp.js'
import { IconeLosango, IconeWhatsApp } from './Icones.jsx'
import styles from './Hero.module.css'

export default function Hero() {
  const urlWhatsapp = montarLinkWhatsApp(
    'Olá, Rafa. Tenho um problema no meu negócio e quero saber o que você indica.',
  )

  return (
    <section id="topo" className={styles.hero} aria-labelledby="hero-titulo">
      <div className={styles.container}>
        <p className={styles.eyebrow}>
          <IconeLosango tamanho={10} />
          <span>Soluções para negócios</span>
          <IconeLosango tamanho={10} />
        </p>

        <h1 id="hero-titulo" className={styles.titulo}>
          Seu negócio tem um problema. Eu construo a solução.
        </h1>

        <p className={styles.subtitulo}>
          Analiso o negócio, indico o produto certo e mostro o preço aberto antes da conversa.
          Site, sistema, atendente virtual ou automação: o formato vem depois do problema.
        </p>

        <div className={styles.acoes}>
          <a
            href={urlWhatsapp}
            target="_blank"
            rel="noreferrer"
            className={styles.btnPrimario}
            aria-label="Falar no WhatsApp (abre em nova aba)"
          >
            <IconeWhatsApp tamanho={18} />
            <span>Falar no WhatsApp</span>
          </a>
        </div>

        <p className={styles.notaPortfolio}>
          Quer ver o que já fiz antes de decidir?{' '}
          <a href="/portfolio" className={styles.linkPortfolio}>
            Portfólio
          </a>
        </p>
      </div>
    </section>
  )
}
