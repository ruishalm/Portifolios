import { useEffect, useMemo, useState } from 'react'
import { frentes } from '../data/site.js'
import { consultarDominioBR } from '../lib/dominio.js'
import { calcularFaixa, calcularPlanoAnual, formatarMoeda, montarLinkWhatsApp } from '../lib/whatsapp.js'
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

function mesmoConjunto(a, b) {
  if (a.length !== b.length) return false
  const setA = new Set(a)
  return b.every((id) => setA.has(id))
}

function expandirDependencias(frente, ids) {
  const conjunto = new Set(ids)
  const ativadosAutomaticamente = new Set()
  let mudou = true

  while (mudou) {
    mudou = false
    for (const id of Array.from(conjunto)) {
      const mod = frente.modulos.find((m) => m.id === id)
      if (!mod) continue
      for (const req of mod.requer) {
        if (!conjunto.has(req)) {
          conjunto.add(req)
          ativadosAutomaticamente.add(req)
          mudou = true
        }
      }
    }
  }

  return {
    ids: Array.from(conjunto),
    ativadosAutomaticamente: Array.from(ativadosAutomaticamente),
  }
}

function identificarPreset(frente, ids) {
  const match = frente.presets.find(
    (preset) => Array.isArray(preset.modulos) && mesmoConjunto(preset.modulos, ids),
  )
  return match ? match.id : 'custom'
}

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
  const [selecionados, setSelecionados] = useState([])
  const [presetAtivo, setPresetAtivo] = useState('nivel-1')
  const [subPresetAtivo, setSubPresetAtivo] = useState('')
  const [avisoAjuste, setAvisoAjuste] = useState('')
  const [modalidade, setModalidade] = useState('plano12')
  const [mostrarExtras, setMostrarExtras] = useState(false)

  const [dominioInput, setDominioInput] = useState('')
  const [dominioEstado, setDominioEstado] = useState('empty')
  const [dominioResultado, setDominioResultado] = useState(null)
  const [dominioErro, setDominioErro] = useState('')
  const [dominioEscolhido, setDominioEscolhido] = useState('')

  const [copiaStatus, setCopiaStatus] = useState('idle')

  const frente = useMemo(
    () => frentes.find((item) => item.id === frenteId) || frentes[0],
    [frenteId],
  )

  useEffect(() => {
    const alvo = frentes.find((item) => item.id === frenteId) || frentes[0]
    const primeiro = alvo.presets[0]
    setSelecionados(Array.isArray(primeiro.modulos) ? primeiro.modulos : [])
    setPresetAtivo(primeiro.id)
    setSubPresetAtivo('')
    setAvisoAjuste('')
    setMostrarExtras(false)
    setCopiaStatus('idle')
  }, [frenteId])

  function aplicarPreset(preset) {
    if (preset.id === 'custom') {
      setPresetAtivo('custom')
      setMostrarExtras(true)
      setAvisoAjuste('Sob Medida ativo. Marque os recursos abaixo.')
      setCopiaStatus('idle')
      return
    }
    const proximos = Array.isArray(preset.modulos) ? preset.modulos : []
    setSelecionados(proximos)
    setPresetAtivo(preset.id)
    setSubPresetAtivo('')
    setMostrarExtras(false)
    setAvisoAjuste(`Nível ${preset.numeral}: ${preset.nome}.`)
    setCopiaStatus('idle')
  }

  function aplicarSubPreset(sub) {
    const expandido = expandirDependencias(frente, sub.modulos)
    setSelecionados(expandido.ids)
    setPresetAtivo('custom')
    setSubPresetAtivo(sub.id)
    setMostrarExtras(true)
    setAvisoAjuste(`Preset aplicado: ${sub.nome}.`)
    setCopiaStatus('idle')
  }

  function alternarModulo(modulo) {
    const estaAtivo = selecionados.includes(modulo.id)
    const mensagens = []
    let proximosIds = []

    if (estaAtivo) {
      const dependentes = frente.modulos.filter(
        (m) => m.requer.includes(modulo.id) && selecionados.includes(m.id),
      )
      const remover = new Set([modulo.id, ...dependentes.map((d) => d.id)])
      proximosIds = selecionados.filter((id) => !remover.has(id))
      if (dependentes.length > 0) {
        mensagens.push(
          `Removido junto por dependência: ${dependentes.map((d) => d.titulo).join(', ')}.`,
        )
      }
    } else {
      let base = [...selecionados, modulo.id]
      if (modulo.exclui.length > 0) {
        const removidos = frente.modulos.filter(
          (m) => modulo.exclui.includes(m.id) && base.includes(m.id),
        )
        if (removidos.length > 0) {
          base = base.filter((id) => !modulo.exclui.includes(id))
          mensagens.push(`Substituiu ${removidos.map((r) => r.titulo).join(', ')}.`)
        }
      }
      const expandido = expandirDependencias(frente, base)
      proximosIds = expandido.ids
      if (expandido.ativadosAutomaticamente.length > 0) {
        const nomesReq = expandido.ativadosAutomaticamente
          .map((id) => frente.modulos.find((m) => m.id === id)?.titulo)
          .filter(Boolean)
        mensagens.push(`Dependências ativadas automaticamente: ${nomesReq.join(', ')}.`)
      }
    }

    const novoPreset = identificarPreset(frente, proximosIds)
    if (presetAtivo !== 'custom' && novoPreset === 'custom') {
      mensagens.unshift('Alterado automaticamente para Sob Medida.')
    }

    setSelecionados(proximosIds)
    setPresetAtivo(novoPreset)
    setSubPresetAtivo('')
    setAvisoAjuste(mensagens.join(' '))
    setCopiaStatus('idle')
  }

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
      setDominioErro(erro?.message || 'Não foi possível consultar o domínio agora.')
      setDominioEstado('error')
    }
  }

  function alternarDominioNaProposta(fqdn) {
    if (dominioEscolhido === fqdn) {
      setDominioEscolhido('')
      return
    }
    setDominioEscolhido(fqdn)
    if (frente.id === 'sites' && !selecionados.includes('dominioAssistido')) {
      const proximos = [...selecionados, 'dominioAssistido']
      const novoPreset = identificarPreset(frente, proximos)
      setSelecionados(proximos)
      setPresetAtivo(novoPreset)
      setAvisoAjuste(
        novoPreset === 'custom'
          ? `Domínio ${fqdn} anexado e módulo assistido incluído. Alterado para Sob Medida.`
          : `Domínio ${fqdn} anexado à estimativa.`,
      )
    }
  }

  const modulosAtivos = useMemo(
    () => frente.modulos.filter((m) => selecionados.includes(m.id)),
    [frente, selecionados],
  )

  const valorBaseTotal = useMemo(
    () => frente.baseValor + modulosAtivos.reduce((acc, item) => acc + item.valor, 0),
    [frente, modulosAtivos],
  )

  const faixa = useMemo(() => calcularFaixa(valorBaseTotal), [valorBaseTotal])

  const planoAnual = useMemo(() => calcularPlanoAnual(valorBaseTotal), [valorBaseTotal])

  const presetAtualObj =
    frente.presets.find((item) => item.id === presetAtivo) ||
    frente.presets[frente.presets.length - 1]

  const notasExternas = useMemo(
    () => modulosAtivos.map((m) => m.notaCustoExtra).filter(Boolean),
    [modulosAtivos],
  )

  const modulosEstrutura = useMemo(
    () => frente.modulos.filter((m) => m.grupo === 'estrutura'),
    [frente],
  )

  const modulosAdicionais = useMemo(
    () => frente.modulos.filter((m) => m.grupo !== 'estrutura'),
    [frente],
  )

  const resumoTexto = useMemo(() => {
    const linhas = [
      'Olá, Rafa. Montei uma estimativa inicial no seu portfólio:',
      `Frente: ${frente.titulo}`,
      `Formato: ${presetAtualObj.numeral} - ${presetAtualObj.nome}`,
    ]
    if (modulosAtivos.length > 0) {
      linhas.push(`Recursos: ${modulosAtivos.map((m) => m.titulo).join(', ')}`)
    } else {
      linhas.push('Recursos: Configuração base do nível inicial')
    }
    if (frente.id === 'sites' && dominioEscolhido) {
      linhas.push(`Domínio consultado: ${dominioEscolhido} (disponível)`)
    }
    if (modalidade === 'plano12') {
      linhas.push('Modalidade: Plano 12 meses com manutenção')
      linhas.push(
        `Entrada estimada: ${formatarMoeda(planoAnual.entrada)} + 12x de ${formatarMoeda(planoAnual.mensal)} por mês`,
      )
      linhas.push(`Total em 12 meses: ${formatarMoeda(planoAnual.totalAnual)}`)
    } else {
      linhas.push('Modalidade: Entrega única sem mensalidade')
      linhas.push(
        `Estimativa inicial: ${formatarMoeda(faixa.minimo)} a ${formatarMoeda(faixa.maximo)}`,
      )
    }
    linhas.push('Sei que é um valor estimado para iniciarmos a negociação do escopo.')
    return linhas.join('\n')
  }, [
    dominioEscolhido,
    faixa.maximo,
    faixa.minimo,
    frente.id,
    frente.titulo,
    modalidade,
    modulosAtivos,
    planoAnual.entrada,
    planoAnual.mensal,
    planoAnual.totalAnual,
    presetAtualObj.nome,
    presetAtualObj.numeral,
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

  const presetsComCapa = useMemo(
    () => frente.presets.filter((preset) => Boolean(preset.capaModelo)),
    [frente],
  )
  const presetCustom = useMemo(
    () => frente.presets.find((preset) => preset.id === 'custom'),
    [frente],
  )
  const temSitesModelo = presetsComCapa.length > 0

  return (
    <section id="simulador" className={styles.secao} aria-labelledby="simulador-titulo">
      <div className={styles.container}>
        <div className={styles.cabecalho}>
          <p className={styles.tag}>Orçamento aberto</p>
          <h2 id="simulador-titulo" className={styles.titulo}>
            {frente.titulo}
          </h2>
          <p className={styles.faixaTransparencia}>
            <IconeAlerta tamanho={18} />
            <span>Preços abertos. Compare plano 12 meses e entrega única.</span>
          </p>
        </div>

        <div className={styles.layout}>
          <div className={styles.configurador}>
            <p className={styles.resumoFrente}>{frente.resumo}</p>

            <div className={styles.bloco}>
              <h3 className={styles.subtitulo}>
                {temSitesModelo ? 'Modelos ao vivo' : 'Nível base'}
              </h3>

              {temSitesModelo ? (
                <>
                  <div className={styles.modelosGrid}>
                    {presetsComCapa.map((preset) => {
                      const ativo = preset.id === presetAtivo
                      const valorPreset = calcularValorPreset(frente, preset)
                      return (
                        <article
                          key={preset.id}
                          className={`${styles.modeloCard} ${ativo ? styles.modeloCardAtivo : ''}`}
                        >
                          <div className={styles.modeloBrowserBar} aria-hidden="true">
                            <span className={styles.browserDots}>
                              <span />
                              <span />
                              <span />
                            </span>
                            <span className={styles.browserUrl}>{preset.urlModelo}</span>
                          </div>
                          <div className={styles.modeloCapaWrap}>
                            <img
                              src={preset.capaModelo}
                              alt={`Prévia do modelo ${preset.nomeModelo}`}
                              loading="lazy"
                              className={styles.modeloCapa}
                            />
                          </div>
                          <div className={styles.modeloCorpo}>
                            <div className={styles.modeloMeta}>
                              <span className={styles.modeloNivel}>
                                {ativo && <IconeCheck tamanho={13} />}
                                <span>
                                  {preset.numeral} · {preset.nome}
                                </span>
                              </span>
                              <span className={styles.modeloPreco}>
                                {formatarMoeda(valorPreset)}
                              </span>
                            </div>
                            <h4 className={styles.modeloTitulo}>{preset.nomeModelo}</h4>
                            <p className={styles.modeloResumo}>{preset.resumo}</p>
                            <div className={styles.modeloAcoes}>
                              <button
                                type="button"
                                className={`${styles.btnSelecionarModelo} ${
                                  ativo ? styles.btnSelecionarAtivo : ''
                                }`}
                                aria-pressed={ativo}
                                onClick={() => aplicarPreset(preset)}
                              >
                                {ativo && <IconeCheck tamanho={14} />}
                                <span>{ativo ? 'Selecionado' : 'Selecionar'}</span>
                              </button>
                              <a
                                href={preset.urlModelo}
                                target="_blank"
                                rel="noreferrer"
                                className={styles.btnAbrirModelo}
                              >
                                <span>Abrir site</span>
                                <IconeExterno tamanho={14} />
                              </a>
                            </div>
                          </div>
                        </article>
                      )
                    })}
                  </div>

                  {presetCustom && (
                    <button
                      type="button"
                      className={`${styles.customBar} ${
                        presetAtivo === 'custom' ? styles.customBarAtivo : ''
                      }`}
                      onClick={() => aplicarPreset(presetCustom)}
                      aria-pressed={presetAtivo === 'custom'}
                    >
                      <span className={styles.customBarEsq}>
                        <span className={styles.presetNumeral}>{presetCustom.numeral}</span>
                        <span className={styles.customBarTexto}>
                          <span className={styles.presetNome}>{presetCustom.nome}</span>
                          <span className={styles.presetResumo}>{presetCustom.resumo}</span>
                        </span>
                      </span>
                      {presetAtivo === 'custom' ? (
                        <span className={styles.badgeAtivo}>
                          <IconeCheck tamanho={14} />
                          <span>Ativo</span>
                        </span>
                      ) : (
                        <span className={styles.customBarAcao}>Configurar</span>
                      )}
                    </button>
                  )}
                </>
              ) : (
                <div className={styles.presets}>
                  {frente.presets.map((preset) => {
                    const ativo = preset.id === presetAtivo
                    const valorPreset =
                      preset.id === 'custom' ? null : calcularValorPreset(frente, preset)
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        className={`${styles.presetBtn} ${ativo ? styles.presetAtivo : ''}`}
                        onClick={() => aplicarPreset(preset)}
                        aria-pressed={ativo}
                      >
                        <span className={styles.presetTopo}>
                          <span className={styles.presetNumeral}>{preset.numeral}</span>
                          {ativo ? (
                            <span className={styles.badgeAtivo}>
                              <IconeCheck tamanho={14} />
                              <span>Ativo</span>
                            </span>
                          ) : (
                            valorPreset !== null && (
                              <span className={styles.presetPreco}>
                                {formatarMoeda(valorPreset)}
                              </span>
                            )
                          )}
                        </span>
                        <span className={styles.presetNome}>{preset.nome}</span>
                        <span className={styles.presetResumo}>{preset.resumo}</span>
                      </button>
                    )
                  })}
                </div>
              )}

              {avisoAjuste && (
                <p className={styles.avisoLive} role="status" aria-live="polite">
                  <IconeAlerta tamanho={16} />
                  <span>{avisoAjuste}</span>
                </p>
              )}

              {frente.subPresets && presetAtivo === 'custom' && (
                <div className={styles.subPresets}>
                  <p className={styles.subPresetsLabel}>Presets rápidos</p>
                  <div className={styles.subPresetsGrade}>
                    {frente.subPresets.map((sub) => {
                      const ativo = sub.id === subPresetAtivo
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          className={`${styles.subPresetBtn} ${ativo ? styles.subPresetAtivo : ''}`}
                          onClick={() => aplicarSubPreset(sub)}
                          aria-pressed={ativo}
                        >
                          <span className={styles.subPresetNome}>{sub.nome}</span>
                          <span className={styles.subPresetResumo}>{sub.resumo}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>

            <div className={styles.blocoExtras}>
              <button
                type="button"
                className={`${styles.extrasToggleBtn} ${
                  mostrarExtras ? styles.extrasToggleAberto : ''
                }`}
                aria-expanded={mostrarExtras}
                aria-controls="simulador-extras"
                onClick={() => setMostrarExtras((prev) => !prev)}
              >
                <span className={styles.extrasToggleTitulo}>
                  {mostrarExtras ? 'Ocultar recursos' : 'Personalizar recursos'}
                </span>
                <span className={styles.extrasToggleBadge}>
                  {selecionados.length} {selecionados.length === 1 ? 'ativo' : 'ativos'}
                </span>
              </button>

              {mostrarExtras && (
                <div id="simulador-extras" className={styles.extrasPainel}>
                  {modulosEstrutura.length > 0 && (
                    <div className={styles.grupoModulos}>
                      <h3 className={styles.subtitulo}>Estrutura do projeto</h3>
                      <div className={styles.listaModulos}>
                        {modulosEstrutura.map((mod) => {
                          const marcado = selecionados.includes(mod.id)
                          const dependenteAtivo = frente.modulos.some(
                            (outro) =>
                              outro.requer.includes(mod.id) && selecionados.includes(outro.id),
                          )
                          return (
                            <label
                              key={mod.id}
                              className={`${styles.modulo} ${marcado ? styles.moduloMarcado : ''}`}
                            >
                              <input
                                type="checkbox"
                                checked={marcado}
                                onChange={() => alternarModulo(mod)}
                                className={styles.checkbox}
                              />
                              <span className={styles.moduloCorpo}>
                                <span className={styles.moduloTopo}>
                                  <span className={styles.moduloTitulo}>{mod.titulo}</span>
                                  <span className={styles.moduloValor}>
                                    + {formatarMoeda(mod.valor)}
                                  </span>
                                </span>
                                <span className={styles.moduloDesc}>{mod.descricao}</span>
                                {dependenteAtivo && (
                                  <span className={styles.moduloBadge}>
                                    Obrigatório por outro item
                                  </span>
                                )}
                              </span>
                            </label>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  <div className={styles.grupoModulos}>
                    <h3 className={styles.subtitulo}>Recursos adicionais</h3>
                    <div className={styles.listaModulos}>
                      {modulosAdicionais.map((mod) => {
                        const marcado = selecionados.includes(mod.id)
                        const nomesReq = mod.requer
                          .map((id) => frente.modulos.find((m) => m.id === id)?.titulo)
                          .filter(Boolean)
                        return (
                          <label
                            key={mod.id}
                            className={`${styles.modulo} ${marcado ? styles.moduloMarcado : ''}`}
                          >
                            <input
                              type="checkbox"
                              checked={marcado}
                              onChange={() => alternarModulo(mod)}
                              className={styles.checkbox}
                            />
                            <span className={styles.moduloCorpo}>
                              <span className={styles.moduloTopo}>
                                <span className={styles.moduloTitulo}>{mod.titulo}</span>
                                <span className={styles.moduloValor}>
                                  + {formatarMoeda(mod.valor)}
                                </span>
                              </span>
                              <span className={styles.moduloDesc}>{mod.descricao}</span>
                              {nomesReq.length > 0 && (
                                <span className={styles.moduloBadge}>
                                  Ativa: {nomesReq.join(', ')}
                                </span>
                              )}
                              {mod.notaCustoExtra && (
                                <span className={styles.moduloNota}>{mod.notaCustoExtra}</span>
                              )}
                            </span>
                          </label>
                        )
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {frente.id === 'sites' && (
              <div className={styles.bloco}>
                <h3 className={styles.subtitulo}>Consulta de domínio .com.br</h3>
                <p className={styles.dominioDica}>
                  Registro no seu CPF ou CNPJ. DNS e HTTPS configurados.
                </p>

                <form className={styles.dominioForm} onSubmit={executarConsultaDominio}>
                  <label htmlFor="campo-dominio" className={styles.srOnly}>
                    Nome do domínio desejado
                  </label>
                  <input
                    id="campo-dominio"
                    type="text"
                    value={dominioInput}
                    onChange={(e) => setDominioInput(e.target.value)}
                    placeholder="minhaempresa.com.br"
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

                <div className={styles.dominioStatusBox} aria-live="polite">
                  {dominioEstado === 'empty' && (
                    <p className={styles.dominioEmpty}>
                      Digite o nome desejado para consultar disponibilidade ao vivo na base do
                      Registro.br.
                    </p>
                  )}

                  {dominioEstado === 'loading' && (
                    <div className={styles.dominioSkeleton} role="status" aria-label="Consultando domínio">
                      <span className={styles.skeletonLinhaMaior} />
                      <span className={styles.skeletonLinhaMenor} />
                    </div>
                  )}

                  {dominioEstado === 'error' && (
                    <div className={styles.statusErro} role="alert">
                      <p className={styles.statusLinha}>
                        <IconeErro tamanho={18} />
                        <strong>Falha na consulta:</strong> {dominioErro}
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
                        {dominioResultado.status === 'registrado' && <IconeAlerta tamanho={18} />}
                        {dominioResultado.status === 'indisponivel' && <IconeErro tamanho={18} />}
                        <strong>{dominioResultado.fqdn}</strong>
                        <span>
                          {dominioResultado.status === 'disponivel'
                            ? 'Disponível para registro'
                            : dominioResultado.status === 'registrado'
                              ? 'Já registrado por outra pessoa'
                              : 'Indisponível para registro'}
                        </span>
                      </p>

                      {dominioResultado.motivos.length > 0 && (
                        <p className={styles.statusDetalhe}>
                          {dominioResultado.motivos.join(' ')}
                        </p>
                      )}

                      {dominioResultado.status === 'disponivel' && (
                        <button
                          type="button"
                          className={styles.btnIncluirDominio}
                          onClick={() => alternarDominioNaProposta(dominioResultado.fqdn)}
                        >
                          {dominioEscolhido === dominioResultado.fqdn
                            ? 'Remover domínio da proposta'
                            : 'Incluir domínio na proposta'}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <aside className={styles.resumo} aria-label="Resumo da estimativa">
            <div className={styles.resumoCard}>
              <p className={styles.resumoEyebrow}>Resumo da estimativa</p>
              <p className={styles.resumoModo}>
                <span className={styles.resumoNumeral}>{presetAtualObj.numeral}</span>
                <span>
                  {frente.titulo} — {presetAtualObj.nome}
                </span>
              </p>

              <div
                className={styles.modalidades}
                role="group"
                aria-label="Modalidade de contratação"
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
                    Total em 12 meses: {formatarMoeda(planoAnual.totalAnual)} com manutenção
                    inclusa.
                    {planoAnual.economia > 0
                      ? ` Economia de ${formatarMoeda(planoAnual.economia)} sobre o valor único.`
                      : ''}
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
                    {formatarMoeda(faixa.minimo)} a {formatarMoeda(faixa.maximo)}
                  </strong>
                  <span className={styles.modalidadeDetalhe}>
                    Referência central {formatarMoeda(valorBaseTotal)}, sem mensalidade.
                  </span>
                </button>
              </div>

              <ul className={styles.listaResumo}>
                <li>
                  <span>Base {frente.titulo}</span>
                  <span>{formatarMoeda(frente.baseValor)}</span>
                </li>
                {modulosAtivos.map((mod) => (
                  <li key={mod.id}>
                    <span>{mod.titulo}</span>
                    <span>+ {formatarMoeda(mod.valor)}</span>
                  </li>
                ))}
                {frente.id === 'sites' && dominioEscolhido && (
                  <li>
                    <span>Domínio selecionado</span>
                    <span>{dominioEscolhido}</span>
                  </li>
                )}
              </ul>

              {notasExternas.length > 0 && (
                <div className={styles.notasExternas}>
                  <p className={styles.notasTitulo}>Custos externos pagos à parte</p>
                  <ul>
                    {notasExternas.map((nota) => (
                      <li key={nota}>{nota}</li>
                    ))}
                  </ul>
                </div>
              )}

              <p className={styles.avisoNegociacao}>
                Estimativa inicial negociável conforme porte e escopo real.
              </p>

              <div className={styles.acoesResumo}>
                <a
                  href={linkWhatsApp}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.btnEnviar}
                >
                  <IconeWhatsApp tamanho={18} />
                  <span>Enviar estimativa no WhatsApp</span>
                </a>

                <button type="button" className={styles.btnCopiar} onClick={copiarResumo}>
                  <IconeCopiar tamanho={17} />
                  <span>Copiar resumo</span>
                </button>

                {presetAtualObj.urlModelo && (
                  <a
                    href={presetAtualObj.urlModelo}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.btnModelo}
                  >
                    <span>Abrir modelo ao vivo</span>
                    <IconeExterno tamanho={16} />
                  </a>
                )}
              </div>

              {copiaStatus === 'ok' && (
                <p className={styles.feedbackOk} role="status">
                  <IconeCheck tamanho={16} />
                  <span>Resumo copiado para a área de transferência.</span>
                </p>
              )}
              {copiaStatus === 'erro' && (
                <p className={styles.feedbackErro} role="alert">
                  <IconeErro tamanho={16} />
                  <span>Não foi possível copiar automaticamente. Use o botão do WhatsApp.</span>
                </p>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
