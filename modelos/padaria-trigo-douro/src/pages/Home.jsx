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
                <img
                  src={`${import.meta.env.BASE_URL}img/pao-artesanal.webp`}
                  alt="Pão rústico de fermentação natural com casca dourada sobre tecido terracota"
                  className={styles.heroArchPhoto}
                />
                <span className={styles.heroArchBadge}>
                  Fornadas do dia · Painel ao vivo
                </span>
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

            <div className={styles.galleryGrid}>
              <figure className={styles.galleryItem}>
                <div className={styles.galleryFrame}>
                  <img
                    src={`${import.meta.env.BASE_URL}img/fornada.webp`}
                    alt="Pães artesanais crocantes recém-saídos do forno de pedra"
                    loading="lazy"
                    className={styles.galleryPhoto}
                  />
                </div>
                <figcaption className={styles.galleryCaption}>
                  Forno de pedra aceso toda manhã
                </figcaption>
              </figure>

              <figure className={styles.galleryItem}>
                <div className={styles.galleryFrame}>
                  <img
                    src={`${import.meta.env.BASE_URL}img/croissant.webp`}
                    alt="Croissants folhados de manteiga em bandeja de madeira"
                    loading="lazy"
                    className={styles.galleryPhoto}
                  />
                </div>
                <figcaption className={styles.galleryCaption}>
                  Folhados de manteiga assados na hora
                </figcaption>
              </figure>
            </div>

            <div className={styles.pillarsList}>
              {SITE_INFO.pilares.map((pilar, indice) => (
                <article key={pilar.id} className={styles.pillarRow}>
                  <p className={styles.pillarNumero} aria-hidden="true">
                    {String(indice + 1).padStart(2, '0')}
                  </p>
                  <div>
                    <h3 className={styles.pillarTitle}>{pilar.titulo}</h3>
                    <p className={styles.pillarText}>{pilar.descricao}</p>
                  </div>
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
                Visite a padaria na Vila Inventada ou ligue para reservar fornadas inteiras.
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
