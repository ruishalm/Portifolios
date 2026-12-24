import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import {
  IconAlert,
  IconClock,
  IconFlame,
  IconInfo,
  IconLock,
  IconMapPin,
  IconPhone,
  IconRefresh,
  IconWheat,
} from '../components/Icons'
import { PostSkeleton } from '../components/PostSkeleton'
import { StatusBadge } from '../components/StatusBadge'
import { SITE_INFO } from '../data/site'
import { loadStore, resetDemoStore } from '../lib/store'
import styles from './Home.module.css'

export function Home({ theme, onToggleTheme, onOpenAbout }) {
  const [status, setStatus] = useState('loading')
  const [postagens, setPostagens] = useState([])
  const [errorMessage, setErrorMessage] = useState('')

  const carregarVitrine = useCallback(() => {
    setStatus('loading')
    setErrorMessage('')

    const timer = window.setTimeout(() => {
      const result = loadStore()
      if (!result.ok) {
        setStatus('error')
        setErrorMessage(result.error || 'Não foi possível carregar as fornadas.')
        return
      }

      setPostagens(result.data.postagens)
      setStatus(result.data.postagens.length === 0 ? 'empty' : 'success')
    }, 220)

    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    const cancel = carregarVitrine()
    return cancel
  }, [carregarVitrine])

  const handleRestoreDemo = () => {
    const restored = resetDemoStore()
    if (!restored.ok) {
      setStatus('error')
      setErrorMessage(restored.error || 'Não foi possível restaurar os dados.')
      return
    }
    setPostagens(restored.data.postagens)
    setStatus('success')
    setErrorMessage('')
  }

  return (
    <div className={styles.page}>
      <a href="#conteudo-principal" className="skip-link">
        Pular para o conteúdo
      </a>

      <Header
        theme={theme}
        onToggleTheme={onToggleTheme}
        onOpenAbout={onOpenAbout}
        variant="home"
      />

      <main id="conteudo-principal" className={styles.main}>
        <section className={styles.hero} aria-labelledby="titulo-hero">
          <div className={`${styles.container} ${styles.heroGrid}`}>
            <div className={styles.heroContent}>
              <span className={styles.kicker}>
                <IconFlame size={15} />
                <span>Fornadas artesanais diárias</span>
              </span>
              <h1 id="titulo-hero" className={styles.heroTitle}>
                Pães de fermentação lenta assados em pequenas levas
              </h1>
              <p className={styles.heroLead}>{SITE_INFO.descricao}</p>
              <div className={styles.heroActions}>
                <a href="#fornadas" className={styles.primaryBtn}>
                  Ver fornadas do dia
                </a>
                <a href="#localizacao" className={styles.secondaryBtn}>
                  Horários e endereço
                </a>
              </div>
            </div>

            <aside className={styles.heroCard} aria-label="Destaque do forno">
              <div className={styles.heroArtFrame}>
                <svg
                  className={styles.heroArtSvg}
                  viewBox="0 0 240 150"
                  fill="none"
                  aria-hidden="true"
                >
                  <ellipse cx="120" cy="118" rx="88" ry="12" fill="currentColor" opacity="0.16" />
                  <path
                    d="M44 102c0-36 34-62 76-62s76 26 76 62c0 8-6 14-14 14H58c-8 0-14-6-14-14Z"
                    fill="currentColor"
                  />
                  <path
                    d="M84 56c6 12 6 26 0 38M120 48c7 14 7 30 0 44M156 56c6 12 6 26 0 38"
                    stroke="var(--surface)"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M96 26c-4-7-2-13 3-18M120 22c-4-7-2-13 3-18M144 26c-4-7-2-13 3-18"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    opacity="0.7"
                  />
                </svg>
              </div>
              <div className={styles.heroCardCaption}>
                <h2 className={styles.heroCardTitle}>Vitrine integrada ao balcão</h2>
                <p className={styles.heroCardText}>
                  Os pães e quitandas abaixo são carregados diretamente do Painel do Funcionário.
                </p>
              </div>
            </aside>
          </div>
        </section>

        <section id="fornadas" className={styles.section} aria-labelledby="titulo-fornadas">
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2 id="titulo-fornadas" className={styles.sectionTitle}>
                Fornadas e produtos do dia
              </h2>
              <p className={styles.sectionLead}>
                Acompanhe o que está saindo do forno agora e experimente publicar ou remover itens no Painel do Funcionário.
              </p>
            </div>

            {status === 'loading' && <PostSkeleton count={4} />}

            {status === 'error' && (
              <div className={`${styles.stateBox} ${styles.stateError}`} role="alert">
                <h3 className={styles.stateTitle}>
                  <IconAlert size={20} />
                  <span>Não foi possível carregar a vitrine</span>
                </h3>
                <p className={styles.stateText}>{errorMessage}</p>
                <div className={styles.stateActions}>
                  <button type="button" className={styles.primaryBtn} onClick={carregarVitrine}>
                    <IconRefresh size={16} />
                    <span>Tentar novamente</span>
                  </button>
                  <button type="button" className={styles.secondaryBtn} onClick={handleRestoreDemo}>
                    Restaurar vitrine de exemplo
                  </button>
                </div>
              </div>
            )}

            {status === 'empty' && (
              <div className={styles.stateBox}>
                <h3 className={styles.stateTitle}>
                  <IconInfo size={20} />
                  <span>Nenhuma fornada publicada no momento</span>
                </h3>
                <p className={styles.stateText}>
                  Todas as postagens foram removidas no painel interno. Acesse o Painel do Funcionário para publicar novas fornadas ou restaure os itens de exemplo.
                </p>
                <div className={styles.stateActions}>
                  <Link to="/admin" className={styles.primaryBtn}>
                    <IconLock size={16} />
                    <span>Abrir painel do funcionário</span>
                  </Link>
                  <button type="button" className={styles.secondaryBtn} onClick={handleRestoreDemo}>
                    <IconRefresh size={16} />
                    <span>Restaurar vitrine de exemplo</span>
                  </button>
                </div>
              </div>
            )}

            {status === 'success' && (
              <div className={styles.postsGrid}>
                {postagens.map((item) => (
                  <article key={item.id} className={styles.postCard}>
                    <div className={styles.postMeta}>
                      <StatusBadge label={item.status} />
                      <span className={styles.postCategory}>{item.categoria}</span>
                    </div>
                    <h3 className={styles.postTitle}>{item.titulo}</h3>
                    <p className={styles.postSummary}>{item.resumo}</p>
                    <div className={styles.postFooter}>
                      {item.preco ? (
                        <span className={styles.postPrice}>{item.preco}</span>
                      ) : (
                        <span className={styles.postPriceMuted}>Consulte no balcão</span>
                      )}
                      <span className={styles.postPriceMuted}>Por {item.autorNome}</span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        <section id="sobre" className={styles.sectionAlt} aria-labelledby="titulo-sobre">
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2 id="titulo-sobre" className={styles.sectionTitle}>
                Nosso jeito de assar
              </h2>
              <p className={styles.sectionLead}>
                Receitas simples, tempo de maturação respeitado e controle diário direto pela equipe da casa.
              </p>
            </div>

            <div className={styles.pillarsGrid}>
              {SITE_INFO.pilares.map((pilar) => (
                <article key={pilar.id} className={styles.pillarCard}>
                  <span className={styles.pillarIcon}>
                    <IconWheat size={20} />
                  </span>
                  <h3 className={styles.pillarTitle}>{pilar.titulo}</h3>
                  <p className={styles.pillarText}>{pilar.descricao}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="localizacao" className={styles.section} aria-labelledby="titulo-localizacao">
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2 id="titulo-localizacao" className={styles.sectionTitle}>
                Horários e endereço
              </h2>
              <p className={styles.sectionLead}>
                Visite a padaria no bairro da Vila Madalena ou ligue para reservar fornadas inteiras.
              </p>
            </div>

            <div className={styles.infoGrid}>
              <article className={styles.infoCard}>
                <h3 className={styles.infoCardHeader}>
                  <IconMapPin size={20} className={styles.infoIcon} />
                  <span>Onde estamos</span>
                </h3>
                <address className={styles.address}>
                  <span>{SITE_INFO.endereco.logradouro}</span>
                  <span>
                    {SITE_INFO.endereco.bairro}, {SITE_INFO.endereco.cidade} — {SITE_INFO.endereco.estado}
                  </span>
                  <span>CEP {SITE_INFO.endereco.cep}</span>
                </address>
                <a href={SITE_INFO.telefoneHref} className={styles.phoneLink}>
                  <IconPhone size={18} />
                  <span>{SITE_INFO.telefone}</span>
                </a>
              </article>

              <article className={styles.infoCard}>
                <h3 className={styles.infoCardHeader}>
                  <IconClock size={20} className={styles.infoIcon} />
                  <span>Funcionamento</span>
                </h3>
                <ul className={styles.hoursList}>
                  {SITE_INFO.horarios.map((item) => (
                    <li key={item.dias} className={styles.hoursItem}>
                      <span className={styles.hoursDays}>{item.dias}</span>
                      <span className={styles.hoursValue}>{item.horario}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>
      </main>

      <Footer onOpenAbout={onOpenAbout} showAdminLink />
    </div>
  )
}
