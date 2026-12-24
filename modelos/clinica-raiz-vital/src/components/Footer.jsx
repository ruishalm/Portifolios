import { Link } from 'react-router-dom'
import { navegacao, siteConfig } from '../data/site'
import { ClockIcon, LeafMark, MapPinIcon, PhoneIcon } from './Icons'
import styles from './Footer.module.css'

export function Footer({ onOpenModeloModal }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.col}>
          <div className={styles.brandRow}>
            <LeafMark size={26} />
            <span className={styles.brandTitle}>{siteConfig.nomeClinica}</span>
          </div>
          <p className={styles.text}>{siteConfig.subtitulo}</p>
          <address className={styles.address}>
            <span className={styles.infoLine}>
              <span className={styles.infoIcon}>
                <MapPinIcon size={17} />
              </span>
              <span>{siteConfig.endereco}</span>
            </span>
          </address>
        </div>

        <div className={styles.col}>
          <h2 className={styles.heading}>Atendimento</h2>
          <p className={styles.infoLine}>
            <span className={styles.infoIcon}>
              <ClockIcon size={17} />
            </span>
            <span>{siteConfig.horario}</span>
          </p>
          <p className={styles.infoLine}>
            <span className={styles.infoIcon}>
              <PhoneIcon size={17} />
            </span>
            <span>Recepção demonstrativa: {siteConfig.telefoneExibicao}</span>
          </p>
        </div>

        <div className={styles.col}>
          <h2 className={styles.heading}>Navegação</h2>
          <ul className={styles.linkList}>
            {navegacao.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={styles.footerLink}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <button
                type="button"
                className={styles.footerButton}
                onClick={onOpenModeloModal}
              >
                Sobre este modelo
              </button>
            </li>
            <li>
              <a href={siteConfig.portfolioUrl} className={styles.footerLink}>
                Voltar ao portfólio
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <span>Ambiente demonstrativo com marca fictícia.</span>
        <span className={styles.credit}>{siteConfig.credito}</span>
      </div>
    </footer>
  )
}
