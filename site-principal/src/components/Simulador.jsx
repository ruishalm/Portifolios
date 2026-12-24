import { useEffect, useMemo, useState } from 'react'
import { frentes } from '../data/site.js'
import { consultarDominioBR } from '../lib/dominio.js'
import { calcularFaixa, formatarMoeda, montarLinkWhatsApp } from '../lib/whatsapp.js'
import {
  IconeAlerta,
  IconeBusca,
  IconeCheck,
  IconeCopiar,
  IconeErro,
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

export default function Simulador({ selecaoExterna }) {
  const [frenteId, setFrenteId] = useState('sites')
  const [selecionados, setSelecionados] = useState([])
  const [presetAtivo, setPresetAtivo] = useState('nivel-1')
  const [subPresetAtivo, setSubPresetAtivo] = useState('')
  const [avisoAjuste, setAvisoAjuste] = useState('')
  const [incluirManutencao, setIncluirManutencao] = useState(false)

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
    if (!selecaoExterna) return
    const alvo = frentes.find((item) => item.id === selecaoExterna.frenteId)
    if (!alvo) return
    const preset = alvo.presets.find((item) => item.id === selecaoExterna.presetId) || alvo.presets[0]
    setFrenteId(alvo.id)
    setSelecionados(Array.isArray(preset.modulos) ? preset.modulos : [])
    setPresetAtivo(preset.id)
    setSubPresetAtivo('')
    setAvisoAjuste(`Formato carregado: ${alvo.titulo}, ${preset.nome}.`)
    setCopiaStatus('idle')
  }, [selecaoExterna])

  function trocarFrente(novoId) {
    const alvo = frentes.find((item) => item.id === novoId)
    if (!alvo) return
    const primeiro = alvo.presets[0]
    setFrenteId(alvo.id)
    setSelecionados(Array.isArray(primeiro.modulos) ? primeiro.modulos : [])
    setPresetAtivo(primeiro.id)
    setSubPresetAtivo('')
    setAvisoAjuste('')
    setCopiaStatus('idle')
  }

  function aplicarPreset(preset) {
    if (preset.id === 'custom') {
      setPresetAtivo('custom')
      setAvisoAjuste('Modo Sob Medida ativado. Marque os recursos desejados abaixo.')
      setCopiaStatus('idle')
      return
    }
    const proximos = Array.isArray(preset.modulos) ? preset.modulos : []
    setSelecionados(proximos)
    setPresetAtivo(preset.id)
    setSubPresetAtivo('')
    setAvisoAjuste(`Nível ${preset.numeral} selecionado: ${preset.nome}.`)
    setCopiaStatus('idle')
  }

  function aplicarSubPreset(sub) {
    const expandido = expandirDependencias(frente, sub.modulos)
    setSelecionados(expandido.ids)
    setPresetAtivo('custom')
    setSubPresetAtivo(sub.id)
    setAvisoAjuste(`Modelo Sob Medida aplicado: ${sub.nome}.`)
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

  const valorManutencao = useMemo(() => {
    const proporcional = Math.round((valorBaseTotal * frente.manutencaoPercentual) / 10) * 10
    return Math.max(frente.manutencaoMinima, proporcional)
  }, [frente, valorBaseTotal])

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
    linhas.push(
      `Estimativa inicial: ${formatarMoeda(faixa.minimo)} a ${formatarMoeda(faixa.maximo)}`,
    )
    if (incluirManutencao) {
      linhas.push(`Manutenção mensal opcional: ${formatarMoeda(valorManutencao)} por mês`)
    }
    linhas.push('Sei que é um valor estimado para iniciarmos a negociação do escopo.')
    return linhas.join('\n')
  }, [
    dominioEscolhido,
    faixa.maximo,
    faixa.minimo,
    frente.id,
    frente.titulo,
    incluirManutencao,
    modulosAtivos,
    presetAtualObj.nome,
    presetAtualObj.numeral,
    valorManutencao,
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
            Simulador de projeto e estimativa
          </h2>
          <p className={styles.faixaTransparencia}>
            <IconeAlerta tamanho={18} />
            <span>
              Sem chamar no privado só para descobrir preço. Monte a configuração abaixo e veja a
              faixa estimada na hora.
            </span>
          </p>
        </div>

        <div className={styles.abas} role="tablist" aria-label="Frentes de serviço">
          {frentes.map((item) => {
            const ativa = item.id === frente.id
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={ativa}
                className={`${styles.aba} ${ativa ? styles.abaAtiva : ''}`}
                onClick={() => trocarFrente(item.id)}
              >
                {item.titulo}
              </button>
            )
          })}
        </div>

        <div className={styles.layout}>
          <div className={styles.configurador}>
            <p className={styles.resumoFrente}>{frente.resumo}</p>

            <div className={styles.bloco}>
              <h3 className={styles.subtitulo}>Nível base</h3>
              <div className={styles.presets}>
                {frente.presets.map((preset) => {
                  const ativo = preset.id === presetAtivo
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
                        {ativo && (
                          <span className={styles.badgeAtivo}>
                            <IconeCheck tamanho={14} />
                            <span>Ativo</span>
                          </span>
                        )}
                      </span>
                      <span className={styles.presetNome}>{preset.nome}</span>
                      <span className={styles.presetResumo}>{preset.resumo}</span>
                    </button>
                  )
                })}
              </div>

              {avisoAjuste && (
                <p className={styles.avisoLive} role="status" aria-live="polite">
                  <IconeAlerta tamanho={16} />
                  <span>{avisoAjuste}</span>
                </p>
              )}

              {frente.subPresets && presetAtivo === 'custom' && (
                <div className={styles.subPresets}>
                  <p className={styles.subPresetsLabel}>Modelos prontos para Sob Medida</p>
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

            {modulosEstrutura.length > 0 && (
              <div className={styles.bloco}>
                <h3 className={styles.subtitulo}>Estrutura do projeto</h3>
                <div className={styles.listaModulos}>
                  {modulosEstrutura.map((mod) => {
                    const marcado = selecionados.includes(mod.id)
                    const dependenteAtivo = frente.modulos.some(
                      (outro) => outro.requer.includes(mod.id) && selecionados.includes(outro.id),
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
                              Necessário para outro recurso ativo
                            </span>
                          )}
                        </span>
                      </label>
                    )
                  })}
                </div>
              </div>
            )}

            <div className={styles.bloco}>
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
                            Ativa junto: {nomesReq.join(', ')}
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

            {frente.id === 'sites' && (
              <div className={styles.bloco}>
                <h3 className={styles.subtitulo}>Consulta de domínio .com.br</h3>
                <p className={styles.dominioDica}>
                  O domínio fica sempre registrado no seu CPF ou CNPJ pelo Registro.br. Eu entro
                  como contato técnico para configurar DNS e HTTPS.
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

              <div className={styles.valorCaixa}>
                <span className={styles.valorLabel}>Investimento único estimado</span>
                <strong className={styles.valorFaixa}>
                  {formatarMoeda(faixa.minimo)} a {formatarMoeda(faixa.maximo)}
                </strong>
                <span className={styles.valorRef}>
                  Referência central: {formatarMoeda(valorBaseTotal)}
                </span>
              </div>

              <label className={styles.manutencaoBox}>
                <input
                  type="checkbox"
                  checked={incluirManutencao}
                  onChange={(e) => setIncluirManutencao(e.target.checked)}
                  className={styles.checkbox}
                />
                <span className={styles.manutencaoCorpo}>
                  <span className={styles.manutencaoTitulo}>Manutenção mensal opcional</span>
                  <span className={styles.manutencaoDesc}>
                    10% da referência do projeto, com mínimo de R$ 100 por mês.
                  </span>
                  <strong className={styles.manutencaoValor}>
                    {formatarMoeda(valorManutencao)} por mês
                  </strong>
                </span>
              </label>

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
                Este valor é uma proposta inicial estimada. Tudo é negociável e ajustado ao porte
                do seu negócio e ao escopo real, podendo ficar menor ou maior após a conversa.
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
