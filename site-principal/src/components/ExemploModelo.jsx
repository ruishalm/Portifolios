import { modelosDemonstracao } from '../data/site.js'
import { IconeExterno } from './Icones.jsx'
import styles from './ExemploModelo.module.css'

// Um exemplo só, fictício: prova o formato sem expor cliente real.
const modelo = modelosDemonstracao.find((item) => item.id === 'modelo-padaria-admin')

export default function ExemploModelo() {
  if (!modelo) return null

  return (
    <section id="exemplo" className={styles.secao} aria-labelledby="exemplo-titulo">
      <div className={styles.container}>
        <div className={styles.texto}>
          <p className={styles.tag}>Exemplo navegável</p>
          <h2 id="exemplo-titulo" className={styles.titulo}>
            Veja um formato funcionando
          </h2>
          <p className={styles.descricao}>
            {modelo.nome} é uma loja fictícia com vitrine e painel do funcionário completo:
            postagens, equipe com cargos e fornecedores. Abra, navegue e imagine o seu negócio no
            lugar.
          </p>
          <a href={modelo.url} target="_blank" rel="noreferrer" className={styles.btn} aria-label="Abrir o exemplo (abre em nova aba)">
            <span>Abrir o exemplo</span>
            <IconeExterno tamanho={16} />
          </a>
          <p className={styles.nota}>
            Quer ver trabalho real publicado?{' '}
            <a href="/portfolio" className={styles.linkPortfolio}>
              Portfólio
            </a>
          </p>
        </div>

        <a
          href={modelo.url}
          target="_blank"
          rel="noreferrer"
          className={styles.capaLink}
          aria-label={`Abrir o exemplo ${modelo.nome} (abre em nova aba)`}
        >
          <img
            src="/modelo-padaria-admin/og-cover.png"
            alt={`Capa do site fictício ${modelo.nome}`}
            className={styles.capa}
            width="1200"
            height="630"
            loading="lazy"
          />
        </a>
      </div>
    </section>
  )
}
