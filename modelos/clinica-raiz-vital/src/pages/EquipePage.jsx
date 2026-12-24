import { Link } from 'react-router-dom'
import { ArrowRightIcon } from '../components/Icons'
import { equipeClinica } from '../data/site'
import styles from './EquipePage.module.css'

function TypographicAvatar({ iniciais, corFundo, corTexto }) {
  return (
    <svg
      width="72"
      height="72"
      viewBox="0 0 72 72"
      fill="none"
      aria-hidden="true"
      className={styles.avatarWrap}
    >
      <rect width="72" height="72" rx="18" fill={corFundo} />
      <circle
        cx="36"
        cy="36"
        r="29"
        stroke={corTexto}
        strokeOpacity="0.22"
        strokeWidth="1.5"
      />
      <text
        x="36"
        y="43"
        textAnchor="middle"
        fill={corTexto}
        fontFamily="Lora, Georgia, serif"
        fontSize="24"
        fontWeight="700"
      >
        {iniciais}
      </text>
    </svg>
  )
}

export function EquipePage() {
  return (
    <div className={styles.page}>
      <header className={styles.intro}>
        <h1 className={styles.title}>Equipe multidisciplinar</h1>
        <p className={styles.lead}>
          Profissionais fictícios criados para demonstrar apresentação de currículo, registro de conselho e encaminhamento direto para agendamento.
        </p>
      </header>

      <section className={styles.grid} aria-label="Profissionais da clínica">
        {equipeClinica.map((pessoa) => (
          <article key={pessoa.id} className={styles.card}>
            <div className={styles.headerRow}>
              <TypographicAvatar
                iniciais={pessoa.iniciais}
                corFundo={pessoa.corFundo}
                corTexto={pessoa.corTexto}
              />
              <div className={styles.identity}>
                <span className={styles.areaTag}>{pessoa.area}</span>
                <h2 className={styles.name}>{pessoa.nome}</h2>
                <span className={styles.registry}>{pessoa.registro}</span>
              </div>
            </div>

            <p className={styles.formation}>{pessoa.formacao}</p>
            <p className={styles.bio}>{pessoa.bio}</p>

            <ul className={styles.highlightList} aria-label="Focos de atuação">
              {pessoa.destaques.map((item) => (
                <li key={item} className={styles.highlightItem}>
                  {item}
                </li>
              ))}
            </ul>

            <Link
              to={`/contato?area=${encodeURIComponent(pessoa.area)}`}
              className={styles.actionLink}
            >
              <span>Agendar em {pessoa.area}</span>
              <ArrowRightIcon size={17} />
            </Link>
          </article>
        ))}
      </section>
    </div>
  )
}
