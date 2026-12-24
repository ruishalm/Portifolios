import { Link } from 'react-router-dom'
import { siteConfig } from '../data/site.js'
import { IconInfo } from './Icons.jsx'
import styles from './Footer.module.css'

export default function Footer({ onAbrirSobre }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grade}>
          <section className={styles.bloco} aria-labelledby="rodape-marca">
            <h2 id="rodape-marca" className={styles.titulo}>
              {siteConfig.nome}
            </h2>
            <p className={styles.texto}>{siteConfig.descricao}</p>
            <button
              type="button"
              className={styles.botaoSobre}
              onClick={onAbrirSobre}
            >
              <IconInfo size={16} />
              <span>Sobre este modelo</span>
            </button>
          </section>

          <section className={styles.bloco} aria-labelledby="rodape-atendimento">
            <h2 id="rodape-atendimento" className={styles.titulo}>
              Atendimento e endereço
            </h2>
            <address className={styles.endereco}>
              <p>{siteConfig.endereco.rua}</p>
              <p>
                {siteConfig.endereco.bairro}, {siteConfig.endereco.cidade} —{' '}
                {siteConfig.endereco.estado}
              </p>
              <p>Telefone: {siteConfig.telefone}</p>
              <p>WhatsApp: {siteConfig.whatsapp}</p>
            </address>
            <ul className={styles.horarios}>
              {siteConfig.horarios.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </section>

          <nav className={styles.bloco} aria-label="Atalhos do sistema">
            <h2 className={styles.titulo}>Acessos do sistema</h2>
            <ul className={styles.links}>
              <li>
                <Link to="/">Página inicial</Link>
              </li>
              <li>
                <Link to="/cliente">Área do cliente</Link>
              </li>
              <li>
                <Link to="/admin">Painel do funcionário</Link>
              </li>
              <li>
                <a
                  href={siteConfig.urlPortfolio}
                  target="_blank"
                  rel="noreferrer"
                >
                  Voltar para o portfólio
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className={styles.base}>
          <p className={styles.notaDemo}>
            Modelo demonstrativo Nível IV com armazenamento isolado neste navegador.
          </p>
          <p className={styles.credito}>criado por Rafa Munhoz</p>
        </div>
      </div>
    </footer>
  )
}
