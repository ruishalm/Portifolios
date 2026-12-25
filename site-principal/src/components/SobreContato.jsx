import { perfil } from '../data/site.js'
import { montarLinkWhatsApp } from '../lib/whatsapp.js'
import {
  IconeEmail,
  IconeExterno,
  IconeGitHub,
  IconeLinkedIn,
  IconeWhatsApp,
} from './Icones.jsx'
import styles from './SobreContato.module.css'

export default function SobreContato() {
  const urlWhatsapp = montarLinkWhatsApp(
    'Olá, Rafa. Quero conversar sobre um site, sistema ou automação.',
  )

  return (
    <section id="contato" className={styles.secao} aria-labelledby="contato-titulo">
      <div className={styles.container}>
        <div className={styles.colunaTexto}>
          <p className={styles.tag}>Quem constrói</p>
          <h2 id="contato-titulo" className={styles.titulo}>
            {perfil.nomeCompleto}
          </h2>
          <p className={styles.cargo}>{perfil.cargo}</p>
          <p className={styles.bio}>
            Mais de 5 anos desenvolvendo sites, sistemas sob medida, aplicativos de celular e agentes de IA
            ancorados em base real. Código leve para celular, acessível e com preço aberto.
          </p>
        </div>

        <div className={styles.contatos}>
          <a
            href={urlWhatsapp}
            target="_blank"
            rel="noreferrer"
            className={`${styles.cardContato} ${styles.cardDestaque}`}
            aria-label="WhatsApp direto (abre em nova aba)"
          >
            <IconeWhatsApp tamanho={20} />
            <span className={styles.cardCorpo}>
              <span className={styles.cardLabel}>WhatsApp direto</span>
              <strong className={styles.cardValor}>{perfil.whatsappExibicao}</strong>
            </span>
            <IconeExterno tamanho={16} />
          </a>

          <a href={`mailto:${perfil.email}`} className={styles.cardContato}>
            <IconeEmail tamanho={20} />
            <span className={styles.cardCorpo}>
              <span className={styles.cardLabel}>E-mail</span>
              <strong className={styles.cardValor}>{perfil.email}</strong>
            </span>
          </a>

          <a
            href={perfil.linkedin}
            target="_blank"
            rel="noreferrer"
            className={styles.cardContato}
            aria-label="LinkedIn (abre em nova aba)"
          >
            <IconeLinkedIn tamanho={20} />
            <span className={styles.cardCorpo}>
              <span className={styles.cardLabel}>LinkedIn</span>
              <strong className={styles.cardValor}>Rafael Munhoz</strong>
            </span>
            <IconeExterno tamanho={16} />
          </a>

          <a
            href={perfil.github}
            target="_blank"
            rel="noreferrer"
            className={styles.cardContato}
            aria-label="GitHub (abre em nova aba)"
          >
            <IconeGitHub tamanho={20} />
            <span className={styles.cardCorpo}>
              <span className={styles.cardLabel}>GitHub</span>
              <strong className={styles.cardValor}>github.com/ruishalm</strong>
            </span>
            <IconeExterno tamanho={16} />
          </a>
        </div>
      </div>
    </section>
  )
}
