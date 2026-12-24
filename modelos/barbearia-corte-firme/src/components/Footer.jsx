import { barbearia, rafaMunhoz } from '../data/site'
import { IconeInfo, IconeSetaDireita, IconeTesoura } from './Icones'
import styles from './Footer.module.css'

export default function Footer({ onAbrirModal }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.topo}>
          <div className={styles.marcaBloco}>
            <div className={styles.marcaLinha}>
              <span className={styles.iconeMarca}>
                <IconeTesoura size={18} />
              </span>
              <span className={styles.nomeMarca}>{barbearia.nome}</span>
            </div>
            <p className={styles.notaMarca}>
              {barbearia.endereco} — Modelo demonstrativo Nível I Página Única.
            </p>
          </div>

          <div className={styles.acoes}>
            <button
              type="button"
              className={styles.botaoModelo}
              onClick={(event) => onAbrirModal(event.currentTarget)}
            >
              <IconeInfo size={17} />
              <span>Sobre este modelo</span>
            </button>

            <a href={rafaMunhoz.portfolioUrl} className={styles.linkPortfolio}>
              <span>Voltar ao portfólio</span>
              <IconeSetaDireita size={17} />
            </a>
          </div>
        </div>

        <div className={styles.base}>
          <p className={styles.credito}>criado por Rafa Munhoz</p>
          <p className={styles.avisoDemo}>
            Valores, horários e endereço exibidos apenas para demonstração.
          </p>
        </div>
      </div>
    </footer>
  )
}
