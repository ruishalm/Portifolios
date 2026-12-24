import { quadrosAmbiente } from '../data/site'
import { IconeNavalha, IconeRelogio, IconeTesoura } from './Icones'
import styles from './Galeria.module.css'

function iconeQuadro(estilo) {
  if (estilo === 'navalha') return <IconeNavalha size={16} />
  if (estilo === 'cafe') return <IconeRelogio size={16} />
  return <IconeTesoura size={16} />
}

export default function Galeria() {
  return (
    <section id="ambiente" className={styles.secao} aria-labelledby="ambiente-titulo">
      <div className={styles.container}>
        <div className={styles.cabecalho}>
          <p className={styles.eyebrow}>Clima da casa</p>
          <h2 id="ambiente-titulo" className={styles.titulo}>
            Ambiente pensado para o seu conforto
          </h2>
          <p className={styles.subtitulo}>
            Espaço amplo, ferramentas esterilizadas e café passado na recepção.
          </p>
        </div>

        <ul className={styles.grade}>
          {quadrosAmbiente.map((quadro, indice) => (
            <li key={quadro.id} className={styles.cartao}>
              <div className={styles.quadroVisual}>
                <img
                  src={`${import.meta.env.BASE_URL}${quadro.imagem}`}
                  alt={quadro.alt}
                  loading="lazy"
                  className={styles.fotoQuadro}
                />
                <span className={styles.numeroQuadro} aria-hidden="true">
                  0{indice + 1}
                </span>
              </div>

              <div className={styles.legenda}>
                <span className={styles.etiqueta}>
                  {iconeQuadro(quadro.estilo)}
                  <span>{quadro.etiqueta}</span>
                </span>
                <h3 className={styles.tituloQuadro}>{quadro.titulo}</h3>
                <p className={styles.descricaoQuadro}>{quadro.descricao}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
