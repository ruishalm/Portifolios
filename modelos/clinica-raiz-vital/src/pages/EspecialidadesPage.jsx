import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRightIcon,
  CheckCircleIcon,
  SearchIcon,
} from '../components/Icons'
import { StatusBanner } from '../components/StatusBanner'
import { areasFiltro, especialidadesLista } from '../data/site'
import styles from './EspecialidadesPage.module.css'

export function EspecialidadesPage() {
  const [areaAtiva, setAreaAtiva] = useState('Todas')
  const [busca, setBusca] = useState('')
  const [carregando, setCarregando] = useState(false)
  const searchId = useId()
  const timerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [])

  function selecionarArea(novaArea) {
    if (novaArea === areaAtiva) return
    setAreaAtiva(novaArea)
    setCarregando(true)
    if (timerRef.current) window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => {
      setCarregando(false)
    }, 240)
  }

  function limparFiltros() {
    setAreaAtiva('Todas')
    setBusca('')
    setCarregando(false)
  }

  const filtradas = useMemo(() => {
    const termo = busca.trim().toLowerCase()
    return especialidadesLista.filter((item) => {
      const bateArea = areaAtiva === 'Todas' || item.area === areaAtiva
      if (!bateArea) return false
      if (!termo) return true
      const texto = [item.titulo, item.area, item.descricao, ...item.indicacoes]
        .join(' ')
        .toLowerCase()
      return texto.includes(termo)
    })
  }, [areaAtiva, busca])

  return (
    <div className={styles.page}>
      <header className={styles.intro}>
        <h1 className={styles.title}>Especialidades e frentes de cuidado</h1>
        <p className={styles.lead}>
          Filtre por área ou pesquise por objetivo para ver a duração média, modalidade e indicações de cada atendimento.
        </p>
      </header>

      <section className={styles.filterPanel} aria-label="Filtros de especialidades">
        <div className={styles.filterRow} role="group" aria-label="Filtrar por área">
          {areasFiltro.map((area) => {
            const ativo = areaAtiva === area
            return (
              <button
                key={area}
                type="button"
                aria-pressed={ativo}
                onClick={() => selecionarArea(area)}
                className={`${styles.filterButton} ${ativo ? styles.filterButtonActive : ''}`.trim()}
              >
                {area}
              </button>
            )
          })}
        </div>

        <div className={styles.searchWrap}>
          <label htmlFor={searchId} className={styles.searchLabel}>
            Buscar por tema ou necessidade
          </label>
          <div className={styles.searchFieldBox}>
            <span className={styles.searchIcon}>
              <SearchIcon size={18} />
            </span>
            <input
              id={searchId}
              type="search"
              value={busca}
              onChange={(event) => setBusca(event.target.value)}
              placeholder="Exemplo: sono, coluna, check-up, alimentação"
              className={styles.searchInput}
            />
          </div>
        </div>
      </section>

      <p className={styles.resultsMeta} role="status" aria-live="polite">
        {carregando
          ? 'Atualizando especialidades...'
          : `${filtradas.length} ${filtradas.length === 1 ? 'atendimento encontrado' : 'atendimentos encontrados'}`}
      </p>

      <section aria-busy={carregando} aria-label="Lista de especialidades">
        {carregando ? (
          <div className={styles.grid}>
            {[1, 2, 3, 4].map((slot) => (
              <div key={slot} className={styles.skeletonCard} aria-hidden="true">
                <div className={`${styles.skeletonBar} ${styles.skTag}`} />
                <div className={`${styles.skeletonBar} ${styles.skTitle}`} />
                <div className={`${styles.skeletonBar} ${styles.skLine}`} />
                <div className={`${styles.skeletonBar} ${styles.skLineShort}`} />
                <div className={`${styles.skeletonBar} ${styles.skFooter}`} />
              </div>
            ))}
          </div>
        ) : filtradas.length === 0 ? (
          <StatusBanner
            variant="info"
            title="Nenhuma especialidade corresponde ao filtro atual"
            message="Não encontramos atendimentos com essa combinação de área e termo buscado. Limpe os filtros para visualizar todas as opções disponíveis."
            actions={
              <button
                type="button"
                className={styles.resetButton}
                onClick={limparFiltros}
              >
                Limpar filtros
              </button>
            }
          />
        ) : (
          <div className={styles.grid}>
            {filtradas.map((item) => (
              <article key={item.id} className={styles.card}>
                <div className={styles.cardTop}>
                  <span className={styles.areaTag}>{item.area}</span>
                  <span className={styles.metaText}>
                    {item.duracao} · {item.modalidade}
                  </span>
                </div>

                <h2 className={styles.cardTitle}>{item.titulo}</h2>
                <p className={styles.cardDesc}>{item.descricao}</p>

                <ul className={styles.indList}>
                  {item.indicacoes.map((ind) => (
                    <li key={ind} className={styles.indItem}>
                      <span className={styles.indIcon}>
                        <CheckCircleIcon size={16} />
                      </span>
                      <span>{ind}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to={`/contato?area=${encodeURIComponent(item.area)}`}
                  className={styles.cardAction}
                >
                  <span>Solicitar horário em {item.area}</span>
                  <ArrowRightIcon size={17} />
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
