import { useEffect, useMemo, useState } from 'react'
import { frentes } from '../data/site.js'
import { consultarDominioBR } from '../lib/dominio.js'
import { calcularPlanoAnual, formatarMoeda, montarLinkWhatsApp } from '../lib/whatsapp.js'
import {
  IconeAlerta,
  IconeBusca,
  IconeCheck,
  IconeCopiar,
  IconeErro,
  IconeExterno,
  IconeWhatsApp,
} from './Icones.jsx'
import styles from './Simulador.module.css'

function calcularValorPreset(frente, preset) {
  if (!Array.isArray(preset.modulos)) return frente.baseValor
  return (
    frente.baseValor +
    preset.modulos.reduce((acc, id) => {
      const mod = frente.modulos.find((item) => item.id === id)
      return acc + (mod ? mod.valor : 0)
    }, 0)
  )
}

export default function Simulador({ frenteId = 'sites' }) {
  const frente = useMemo(
    () => frentes.find((item) => item.id === frenteId) || frentes[0],
    [frenteId],
  )

  const tiers = useMemo(
    () => frente.presets.filter((preset) => Array.isArray(preset.modulos)),
    [frente],
  )

  const outrosServicos = useMemo(
    () => frente.modulos.filter((mod) => mod.grupo !== 'estrutura'),
    [frente],
  )

  const [tierAtivo, setTierAtivo] = useState(() => tiers[0]?.id || '')
  const [servicoExtraId, setServicoExtraId] = useState('')
  const [modalidade, setModalidade] = useState('plano12')

  const [dominioInput, setDominioInput] = useState('')
  const [dominioEstado, setDominioEstado] = useState('idle')
  const [dominioResultado, setDominioResultado] = useState(null)
  const [dominioErro, setDominioErro] = useState('')

  const [copiaStatus, setCopiaStatus] = useState('idle')

  useEffect(() => {
    const alvo = frentes.find((item) => item.id === frenteId) || frentes[0]
    const primeiroTier = alvo.presets.find((preset) => Array.isArray(preset.modulos))
    setTierAtivo(primeiroTier?.id || '')
    setServicoExtraId('')
    setCopiaStatus('idle')
  }, [frenteId])

  const tierAtual = useMemo(
    () => tiers.find((item) => item.id === tierAtivo) || tiers[0],
    [tiers, tierAtivo],
  )

  const servicoExtra = useMemo(
    () => outrosServicos.find((mod) => mod.id === servicoExtraId) || null,
    [outrosServicos, servicoExtraId],
  )

  const valorTier = useMemo(
    () => (tierAtual ? calcularValorPreset(frente, tierAtual) : frente.baseValor),
    [frente, tierAtual],
  )

  const valorTotal = valorTier + (servicoExtra ? servicoExtra.valor : 0)

  const planoAnual = useMemo(() => calcularPlanoAnual(valorTotal), [valorTotal])

  async function executarConsultaDominio(evento) {
    if (evento) evento.preventDefault()
    setDominioEstado('loading')
    setDominioErro('')
    setDominioResultado(null)

    try {
      const resultado = await consultarDominioBR(dominioInput)
      setDominioResultado(resultado)
      setDominioEstado('success')
    } catch (erro) {
      setDominioErro(erro?.message || 'Não foi possível consultar agora.')
      setDominioEstado('error')
    }
  }

  const resumoTexto = useMemo(() => {
    const linhas = [
      'Olá, Rafa. Quero fechar um orçamento:',
      `${frente.titulo}: ${tierAtual ? `${tierAtual.numeral} - ${tierAtual.nome}` : frente.titulo}`,
    ]
    if (servicoExtra) {
      linhas.push(`Adicional: ${servicoExtra.titulo}`)
    }
    if (frente.id === 'sites' && dominioResultado?.status === 'disponivel') {
      linhas.push(`Domínio: ${dominioResultado.fqdn}`)
    }
    if (modalidade === 'plano12') {
      linhas.push(
        `Plano 12 meses: ${formatarMoeda(planoAnual.entrada)} + 12x ${formatarMoeda(planoAnual.mensal)}`,
      )
    } else {
      linhas.push(`Entrega única: ${formatarMoeda(valorTotal)}`)
    }
    return linhas.join('\n')
  }, [
    dominioResultado,
    frente.id,
    frente.titulo,
    modalidade,
    planoAnual.entrada,
    planoAnual.mensal,
    servicoExtra,
    tierAtual,
    valorTotal,
  ])

  async function copiarResumo() {
    if (!navigator.clipboard || !navigator.clipboard.writeText) {
      setCopiaStatus('erro')
      return
    }
    try {
      await navigator.clipboard.writeText(resumoTexto)
      setCopiaStatus('ok')
    } catch {
      setCopiaStatus('erro')
    }
  }

  const linkWhatsApp = montarLinkWhatsApp(resumoTexto)

  return (
    <section id="simulador" className={styles.secao} aria-labelledby="simulador-titulo">
      <div className={styles.container}>
        <div className={styles.cabecalho}>
          <p className={styles.tag}>Orçamento aberto</p>
          <h2 id="simulador-titulo" className={styles.titulo}>
            {frente.titulo}
          </h2>
        </div>

        <div className={styles.layout}>
          <div className={styles.configurador}>
            <div className={styles.bloco}>
              <h3 className={styles.subtitulo}>Níveis</h3>
              <div className={styles.tiersGrid}>
                {tiers.map((tier) => {
                  const ativo = tier.id === tierAtual?.id
                  const valor = calcularValorPreset(frente, tier)
                  return (
                    <article
                      key={tier.id}
                      className={`${styles.tierCard} ${ativo ? styles.tierCardAtivo : ''}`}
                    >
                      <button
                        type="button"
                        className={styles.tierSelectBtn}
                        aria-pressed={ativo}
                        onClick={() => {
                          setTierAtivo(tier.id)
                          setCopiaStatus('idle')
                        }}
                      >
                        <span className={styles.tierTopo}>
                          <span className={styles.tierNumeralWrap}>
                            <span className={styles.tierNumeral}>{tier.numeral}</span>
                            {ativo && (
                              <span className={styles.badgeAtivo}>
                                <IconeCheck tamanho={13} />
                                <span>Ativo</span>
                              </span>
                            )}
                          </span>
                          <span className={styles.tierPreco}>{formatarMoeda(valor)}</span>
                        </span>
                        <span className={styles.tierNome}>{tier.nome}</span>
                        <span className={styles.tierResumo}>{tier.resumo}</span>
                      </button>

                      {tier.urlModelo && (
                        <a
                          href={tier.urlModelo}
                          target="_blank"
                          rel="noreferrer"
                          className={styles.tierDemoLink}
                        >
                          <span>Ver demo</span>
                          <IconeExterno tamanho={14} />
                        </a>
                      )}
                    </article>
                  )
                })}
              </div>
            </div>

            {outrosServicos.length > 0 && (
              <div className={styles.bloco}>
                <h3 className={styles.subtitulo}>Outros serviços</h3>
                <label htmlFor="select-outro-servico" className={styles.srOnly}>
                  Selecionar outro serviço
                </label>
                <select
                  id="select-outro-servico"
                  className={styles.servicoSelect}
                  value={servicoExtraId}
                  onChange={(e) => {
                    setServicoExtraId(e.target.value)
                    setCopiaStatus('idle')
                  }}
                >
                  <option value="">Nenhum adicional</option>
                  {outrosServicos.map((mod) => (
                    <option key={mod.id} value={mod.id}>
                      {mod.titulo} (+ {formatarMoeda(mod.valor)})
                    </option>
                  ))}
                </select>

                {servicoExtra && (
                  <div className={styles.servicoDetalhe}>
                    <div className={styles.servicoDetalheTexto}>
                      <p className={styles.servicoDesc}>{servicoExtra.descricao}</p>
                      {servicoExtra.notaCustoExtra && (
                        <p className={styles.servicoNota}>{servicoExtra.notaCustoExtra}</p>
                      )}
                    </div>
                    <button
                      type="button"
                      className={styles.btnRemoverExtra}
                      onClick={() => {
                        setServicoExtraId('')
                        setCopiaStatus('idle')
                      }}
                    >
                      Remover
                    </button>
                  </div>
                )}
              </div>
            )}

            {frente.id === 'sites' && (
              <div className={styles.bloco}>
                <h3 className={styles.subtitulo}>
                  Consulte se o seusite.com.br está disponível
                </h3>

                <form className={styles.dominioForm} onSubmit={executarConsultaDominio}>
                  <label htmlFor="campo-dominio" className={styles.srOnly}>
                    Domínio desejado
                  </label>
                  <input
                    id="campo-dominio"
                    type="text"
                    value={dominioInput}
                    onChange={(e) => setDominioInput(e.target.value)}
                    placeholder="seusite.com.br"
                    autoComplete="off"
                    className={styles.dominioInput}
                  />
                  <button
                    type="submit"
                    className={styles.dominioBtn}
                    disabled={dominioEstado === 'loading'}
                  >
                    <IconeBusca tamanho={17} />
                    <span>{dominioEstado === 'loading' ? 'Consultando' : 'Consultar'}</span>
                  </button>
                </form>

                {dominioEstado !== 'idle' && (
                  <div className={styles.dominioStatusBox} aria-live="polite">
                    {dominioEstado === 'loading' && (
                      <div
                        className={styles.dominioSkeleton}
                        role="status"
                        aria-label="Consultando domínio"
                      >
                        <span className={styles.skeletonLinhaMaior} />
                        <span className={styles.skeletonLinhaMenor} />
                      </div>
                    )}

                    {dominioEstado === 'error' && (
                      <div className={styles.statusErro} role="alert">
                        <p className={styles.statusLinha}>
                          <IconeErro tamanho={18} />
                          <span>{dominioErro}</span>
                        </p>
                        <button
                          type="button"
                          className={styles.btnSecundarioPequeno}
                          onClick={() => executarConsultaDominio()}
                        >
                          Tentar novamente
                        </button>
                      </div>
                    )}

                    {dominioEstado === 'success' && dominioResultado && (
                      <div
                        className={
                          dominioResultado.status === 'disponivel'
                            ? styles.statusOk
                            : dominioResultado.status === 'registrado'
                              ? styles.statusWarn
                              : styles.statusErro
                        }
                      >
                        <p className={styles.statusLinha}>
                          {dominioResultado.status === 'disponivel' && <IconeCheck tamanho={18} />}
                          {dominioResultado.status === 'registrado' && (
                            <IconeAlerta tamanho={18} />
                          )}
                          {dominioResultado.status === 'indisponivel' && (
                            <IconeErro tamanho={18} />
                          )}
                          <strong>{dominioResultado.fqdn}</strong>
                          <span>
                            {dominioResultado.status === 'disponivel'
                              ? 'Disponível'
                              : dominioResultado.status === 'registrado'
                                ? 'Já registrado'
                                : 'Indisponível'}
                          </span>
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          <aside className={styles.resumo} aria-label="Resumo do orçamento">
            <div className={styles.resumoCard}>
              <p className={styles.resumoEyebrow}>Estimativa</p>
              {tierAtual && (
                <p className={styles.resumoModo}>
                  <span className={styles.resumoNumeral}>{tierAtual.numeral}</span>
                  <span>{tierAtual.nome}</span>
                </p>
              )}

              <div
                className={styles.modalidades}
                role="group"
                aria-label="Forma de pagamento"
              >
                <button
                  type="button"
                  aria-pressed={modalidade === 'plano12'}
                  className={`${styles.modalidadeCard} ${
                    modalidade === 'plano12' ? styles.modalidadeAtiva : ''
                  }`}
                  onClick={() => setModalidade('plano12')}
                >
                  <span className={styles.modalidadeTopo}>
                    <span className={styles.modalidadeNome}>Plano 12 meses</span>
                    <span className={styles.seloVantagem}>Mais vantajoso</span>
                  </span>
                  <strong className={styles.modalidadeValor}>
                    {formatarMoeda(planoAnual.entrada)} + 12x {formatarMoeda(planoAnual.mensal)}
                  </strong>
                  <span className={styles.modalidadeDetalhe}>
                    Total {formatarMoeda(planoAnual.totalAnual)} · manutenção inclusa
                  </span>
                </button>

                <button
                  type="button"
                  aria-pressed={modalidade === 'unico'}
                  className={`${styles.modalidadeCard} ${
                    modalidade === 'unico' ? styles.modalidadeAtiva : ''
                  }`}
                  onClick={() => setModalidade('unico')}
                >
                  <span className={styles.modalidadeTopo}>
                    <span className={styles.modalidadeNome}>Entrega única</span>
                  </span>
                  <strong className={styles.modalidadeValor}>
                    {formatarMoeda(valorTotal)}
                  </strong>
                  <span className={styles.modalidadeDetalhe}>Sem mensalidade</span>
                </button>
              </div>

              {servicoExtra && tierAtual && (
                <ul className={styles.listaResumo}>
                  <li>
                    <span>{tierAtual.nome}</span>
                    <span>{formatarMoeda(valorTier)}</span>
                  </li>
                  <li>
                    <span>{servicoExtra.titulo}</span>
                    <span>+ {formatarMoeda(servicoExtra.valor)}</span>
                  </li>
                </ul>
              )}

              {servicoExtra?.notaCustoExtra && (
                <p className={styles.notaExternaLinha}>{servicoExtra.notaCustoExtra}</p>
              )}

              <p className={styles.avisoNegociacao}>
                Preço aproximado. Vamos fazer o negócio perfeito para você.
              </p>

              <div className={styles.acoesResumo}>
                <a
                  href={linkWhatsApp}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.btnEnviar}
                >
                  <IconeWhatsApp tamanho={18} />
                  <span>Enviar no WhatsApp</span>
                </a>

                <button type="button" className={styles.btnCopiar} onClick={copiarResumo}>
                  <IconeCopiar tamanho={17} />
                  <span>Copiar resumo</span>
                </button>
              </div>

              {copiaStatus === 'ok' && (
                <p className={styles.feedbackOk} role="status">
                  <IconeCheck tamanho={16} />
                  <span>Resumo copiado.</span>
                </p>
              )}
              {copiaStatus === 'erro' && (
                <p className={styles.feedbackErro} role="alert">
                  <IconeErro tamanho={16} />
                  <span>Falha ao copiar. Use o botão do WhatsApp.</span>
                </p>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
