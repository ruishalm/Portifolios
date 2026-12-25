import { Link } from 'react-router-dom'
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ClockIcon,
  CompassIcon,
  LayersIcon,
  MapPinIcon,
} from '../components/Icons'
import { atalhosHome, pilaresCuidado, siteConfig } from '../data/site'
import styles from './HomePage.module.css'

const PILLAR_ICONS = {
  clock: ClockIcon,
  layers: LayersIcon,
  compass: CompassIcon,
}

export function HomePage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>Saúde integrada e acolhimento</span>
          <h1 id="hero-title" className={styles.title}>
            {siteConfig.slogan}
          </h1>
          <p className={styles.subtitle}>{siteConfig.subtitulo}</p>

          <div className={styles.heroActions}>
            <Link to="/contato" className={styles.primaryButton}>
              <span>Solicitar pré-agendamento</span>
              <ArrowRightIcon size={18} />
            </Link>
            <Link to="/especialidades" className={styles.secondaryButton}>
              Conhecer especialidades
            </Link>
          </div>
        </div>

        <ul className={styles.statList} aria-label="Resumo do atendimento">
          <li className={styles.statItem}>
            <span className={styles.statIcon}>
              <CheckCircleIcon size={20} />
            </span>
            <div>
              <span className={styles.statLabel}>Quatro áreas integradas</span>
              <span className={styles.statDesc}>
                Nutrição, Fisioterapia, Psicologia e Clínica Geral no mesmo espaço.
              </span>
            </div>
          </li>
          <li className={styles.statItem}>
            <span className={styles.statIcon}>
              <CheckCircleIcon size={20} />
            </span>
            <div>
              <span className={styles.statLabel}>Consultas de 45 a 60 minutos</span>
              <span className={styles.statDesc}>
                Tempo protegido para avaliação calma, dúvidas e plano realista.
              </span>
            </div>
          </li>
          <li className={styles.statItem}>
            <span className={styles.statIcon}>
              <CheckCircleIcon size={20} />
            </span>
            <div>
              <span className={styles.statLabel}>Presencial ou teleconsulta</span>
              <span className={styles.statDesc}>
                Flexibilidade entre atendimento na clínica e sala de vídeo segura.
              </span>
            </div>
          </li>
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="espaco-title">
        <div className={styles.sectionHeader}>
          <h2 id="espaco-title" className={styles.sectionTitle}>
            Nosso espaço
          </h2>
          <p className={styles.sectionLead}>
            Ambiente calmo, iluminação natural e salas preparadas para cada especialidade.
          </p>
        </div>

        <div className={styles.spaceGrid}>
          <figure className={styles.spaceFigure}>
            <img
              src={`${import.meta.env.BASE_URL}img/recepcao.webp`}
              alt="Recepção clara com madeira natural, plantas e tons suaves"
              loading="lazy"
              className={styles.spacePhoto}
            />
            <figcaption className={styles.spacePill}>Recepção acolhedora</figcaption>
          </figure>

          <figure className={`${styles.spaceFigure} ${styles.spaceFigureOffset}`}>
            <img
              src={`${import.meta.env.BASE_URL}img/consultorio.webp`}
              alt="Consultório minimalista com janelas amplas e mobiliário de madeira clara"
              loading="lazy"
              className={styles.spacePhoto}
            />
            <figcaption className={styles.spacePill}>Salas com luz natural</figcaption>
          </figure>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="atalhos-title">
        <div className={styles.sectionHeader}>
          <h2 id="atalhos-title" className={styles.sectionTitle}>
            Explore a clínica
          </h2>
          <p className={styles.sectionLead}>
            Cada página reúne informações claras para você decidir com tranquilidade antes mesmo da primeira consulta.
          </p>
        </div>

        <ol className={styles.editorialList}>
          {atalhosHome.map((item, index) => (
            <li key={item.to} className={styles.editorialRow}>
              <Link to={item.to} className={styles.editorialLink}>
                <span className={styles.editorialNum}>0{index + 1}</span>
                <div className={styles.editorialCopy}>
                  <h3 className={styles.editorialTitle}>{item.titulo}</h3>
                  <p className={styles.editorialBody}>{item.resumo}</p>
                </div>
                <span className={styles.editorialAction}>
                  <span>{item.acao}</span>
                  <ArrowRightIcon size={18} />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.section} aria-labelledby="pilares-title">
        <div className={styles.sectionHeader}>
          <h2 id="pilares-title" className={styles.sectionTitle}>
            Pilares do atendimento
          </h2>
          <p className={styles.sectionLead}>
            Acolhimento técnico com linguagem acessível, sem promessas milagrosas e sem correria na recepção.
          </p>
        </div>

        <div className={styles.pillarGrid}>
          {pilaresCuidado.map((pilar) => {
            const Icon = PILLAR_ICONS[pilar.icone] || CompassIcon
            return (
              <article key={pilar.id} className={styles.pillarPanel}>
                <span className={styles.pillarIconBox}>
                  <Icon size={22} />
                </span>
                <h3 className={styles.pillarTitle}>{pilar.titulo}</h3>
                <p className={styles.pillarBody}>{pilar.descricao}</p>
              </article>
            )
          })}
        </div>
      </section>

      <section className={styles.visitBand} aria-labelledby="visita-title">
        <div className={styles.sectionHeader}>
          <h2 id="visita-title" className={styles.sectionTitle}>
            Onde e quando atendemos
          </h2>
          <div className={styles.visitDetails}>
            <address className={styles.visitItem}>
              <span className={styles.visitIcon}>
                <MapPinIcon size={19} />
              </span>
              <span>{siteConfig.endereco}</span>
            </address>
            <p className={styles.visitItem}>
              <span className={styles.visitIcon}>
                <ClockIcon size={19} />
              </span>
              <span>{siteConfig.horario}</span>
            </p>
          </div>
        </div>

        <Link to="/contato" className={styles.primaryButton}>
          <span>Agendar horário</span>
          <ArrowRightIcon size={18} />
        </Link>
      </section>
    </div>
  )
}
