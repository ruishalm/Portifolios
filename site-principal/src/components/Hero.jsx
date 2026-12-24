import { montarLinkWhatsApp } from '../lib/whatsapp.js'
import { IconeLosango, IconeSetaDireita, IconeWhatsApp } from './Icones.jsx'
import styles from './Hero.module.css'

const selos = [
  { numeral: 'I', texto: 'Preços abertos no simulador' },
  { numeral: 'II', texto: 'Painel do funcionário padrão' },
  { numeral: 'III', texto: 'Consulta de domínio .com.br' },
  { numeral: 'IV', texto: 'Assistente com base própria' },
]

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
          Sites, sistemas e agentes de IA feitos para vender e durar.
        </h1>

        <p className={styles.subtitulo}>
          Sem esconder preço no privado. Escolha os recursos no simulador, consulte o seu domínio
          .com.br na hora e leve uma estimativa realista direto para o WhatsApp.
        </p>

        <div className={styles.acoes}>
          <a href="#simulador" className={styles.btnPrimario}>
            <span>Simular orçamento</span>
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

        <ul className={styles.faixa}>
          {selos.map((item) => (
            <li key={item.numeral} className={styles.selo}>
              <span className={styles.numeral}>{item.numeral}</span>
              <span>{item.texto}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
