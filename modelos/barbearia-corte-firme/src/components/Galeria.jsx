import { quadrosAmbiente } from '../data/site'
import { IconeNavalha, IconeRelogio, IconeTesoura } from './Icones'
import styles from './Galeria.module.css'

function ArteQuadro({ estilo }) {
  if (estilo === 'bancada') {
    return (
      <svg viewBox="0 0 320 180" className={styles.svgArte} aria-hidden="true" focusable="false">
        <rect x="24" y="24" width="272" height="132" rx="10" fill="none" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.5" />
        <rect x="52" y="42" width="84" height="62" rx="6" fill="none" stroke="currentColor" strokeWidth="2.2" />
        <path d="M68 58 104 90M104 58 68 90" stroke="currentColor" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
        <line x1="40" y1="126" x2="280" y2="126" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <rect x="174" y="96" width="38" height="30" rx="4" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="246" cy="108" r="18" fill="none" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="246" cy="108" r="6" fill="currentColor" fillOpacity="0.35" />
      </svg>
    )
  }

  if (estilo === 'degrade') {
    return (
      <svg viewBox="0 0 320 180" className={styles.svgArte} aria-hidden="true" focusable="false">
        <circle cx="160" cy="90" r="60" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" />
        <circle cx="160" cy="90" r="42" fill="none" stroke="currentColor" strokeOpacity="0.55" strokeWidth="2" />
        <path d="M88 56h144M104 78h112M118 100h84M132 122h56" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    )
  }

  if (estilo === 'navalha') {
    return (
      <svg viewBox="0 0 320 180" className={styles.svgArte} aria-hidden="true" focusable="false">
        <rect x="48" y="42" width="224" height="96" rx="12" fill="none" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.5" />
        <path d="M112 122 184 50l18 18-62 62a14 14 0 0 1-20 0l-8-8Z" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="m176 58 28-24 12 12-24 28" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M82 134h156" stroke="currentColor" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 320 180" className={styles.svgArte} aria-hidden="true" focusable="false">
      <rect x="108" y="54" width="76" height="64" rx="10" fill="none" stroke="currentColor" strokeWidth="2.4" />
      <path d="M184 68h14a14 14 0 0 1 0 28h-14" fill="none" stroke="currentColor" strokeWidth="2.4" />
      <path d="M96 130h104" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M130 34c-4 6-4 10 0 14M148 30c-4 6-4 10 0 14M166 34c-4 6-4 10 0 14" stroke="currentColor" strokeOpacity="0.65" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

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
            Oficina pensada para o seu conforto
          </h2>
          <p className={styles.subtitulo}>
            Painéis ilustrativos com proporção fixa para carregar rápido no celular sem deslocar a tela.
          </p>
        </div>

        <ul className={styles.grade}>
          {quadrosAmbiente.map((quadro, indice) => (
            <li key={quadro.id} className={styles.cartao}>
              <div className={`${styles.quadroVisual} ${styles[quadro.estilo]}`}>
                <span className={styles.numeroQuadro} aria-hidden="true">
                  0{indice + 1}
                </span>
                <div className={styles.arteWrap}>
                  <ArteQuadro estilo={quadro.estilo} />
                </div>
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
