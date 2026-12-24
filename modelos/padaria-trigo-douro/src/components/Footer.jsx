import { Link } from 'react-router-dom'
import { SITE_INFO } from '../data/site'
import { IconInfo, IconLock } from './Icons'
import styles from './Footer.module.css'

export function Footer({ onOpenAbout, showAdminLink = true }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brandBlock}>
          <p className={styles.brandTitle}>{SITE_INFO.nome}</p>
          <p className={styles.brandCopy}>{SITE_INFO.subtitulo}</p>
        </div>

        <div className={styles.actions}>
          {showAdminLink && (
            <Link to="/admin" className={styles.linkDiscreto}>
              <IconLock size={15} />
              <span>Painel do funcionário</span>
            </Link>
          )}
          <button type="button" className={styles.aboutBtn} onClick={onOpenAbout}>
            <IconInfo size={16} />
            <span>Sobre este modelo</span>
          </button>
        </div>

        <div className={styles.bottomBar}>
          <span>Site demonstrativo fictício para apresentação comercial.</span>
          <p className={styles.credit}>criado por Rafa Munhoz</p>
        </div>
      </div>
    </footer>
  )
}
