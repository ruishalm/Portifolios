import { useEffect, useId, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  AlertTriangleIcon,
  ArrowRightIcon,
  ClockIcon,
  MapPinIcon,
  PhoneIcon,
} from '../components/Icons'
import { StatusBanner } from '../components/StatusBanner'
import { areasFiltro, siteConfig } from '../data/site'
import styles from './ContatoPage.module.css'

const AREAS_OPCOES = areasFiltro.filter((area) => area !== 'Todas')

const ESTADO_INICIAL = {
  nome: '',
  telefone: '',
  area: AREAS_OPCOES[0],
  modalidade: 'Presencial',
  turno: 'Manhã',
  observacoes: '',
  simularFalha: false,
}

export function ContatoPage() {
  const [searchParams] = useSearchParams()
  const areaParam = searchParams.get('area')
  const areaInicial = AREAS_OPCOES.includes(areaParam)
    ? areaParam
    : AREAS_OPCOES[0]

  const [form, setForm] = useState({
    ...ESTADO_INICIAL,
    area: areaInicial,
  })
  const [errosCampos, setErrosCampos] = useState({})
  const [status, setStatus] = useState('idle')
  const [protocolo, setProtocolo] = useState('')

  const baseId = useId()
  const nomeRef = useRef(null)
  const telefoneRef = useRef(null)
  const timerRef = useRef(null)

  useEffect(() => {
    if (areaParam && AREAS_OPCOES.includes(areaParam)) {
      setForm((prev) => ({ ...prev, area: areaParam }))
    }
  }, [areaParam])

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [])

  function atualizarCampo(campo, valor) {
    setForm((prev) => ({ ...prev, [campo]: valor }))
    if (errosCampos[campo]) {
      setErrosCampos((prev) => {
        const proximo = { ...prev }
        delete proximo[campo]
        return proximo
      })
    }
  }

  function validarFormulario() {
    const novosErros = {}
    if (!form.nome.trim()) {
      novosErros.nome = 'Informe seu nome para identificarmos a solicitação.'
    }
    if (form.telefone.replace(/\D/g, '').length < 8) {
      novosErros.telefone = 'Informe um telefone ou WhatsApp com DDD.'
    }
    setErrosCampos(novosErros)

    if (novosErros.nome) {
      nomeRef.current?.focus()
      return false
    }
    if (novosErros.telefone) {
      telefoneRef.current?.focus()
      return false
    }
    return true
  }

  function executarEnvio() {
    if (!validarFormulario()) return
    setStatus('loading')

    if (timerRef.current) window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => {
      if (form.simularFalha) {
        setStatus('error')
        return
      }
      const codigo = `RV-${String(Date.now()).slice(-6)}`
      setProtocolo(codigo)
      setStatus('success')
    }, 650)
  }

  function handleSubmit(event) {
    event.preventDefault()
    executarEnvio()
  }

  function reiniciarFormulario() {
    setForm({ ...ESTADO_INICIAL, area: areaInicial })
    setErrosCampos({})
    setProtocolo('')
    setStatus('idle')
  }

  const nomeId = `${baseId}-nome`
  const nomeErroId = `${baseId}-nome-erro`
  const telId = `${baseId}-tel`
  const telErroId = `${baseId}-tel-erro`
  const areaId = `${baseId}-area`
  const modalidadeId = `${baseId}-modalidade`
  const turnoId = `${baseId}-turno`
  const obsId = `${baseId}-obs`
  const falhaId = `${baseId}-falha`

  return (
    <div className={styles.page}>
      <header className={styles.intro}>
        <h1 className={styles.title}>Pré-agendamento demonstrativo</h1>
        <p className={styles.lead}>
          Este formulário demonstra os quatro estados obrigatórios de retorno visual: estado inicial, carregamento com espaço reservado, erro recuperável e confirmação com resumo.
        </p>
      </header>

      <div className={styles.layout}>
        <section className={styles.mainPanel} aria-label="Formulário de pré-agendamento">
          {status === 'loading' ? (
            <div
              className={styles.skeletonWrap}
              role="status"
              aria-busy="true"
              aria-live="polite"
            >
              <p className={styles.skeletonNote}>
                Registrando solicitação de pré-agendamento...
              </p>
              <div className={`${styles.skeletonBar} ${styles.skHeading}`} aria-hidden="true" />
              <div className={`${styles.skeletonBar} ${styles.skField}`} aria-hidden="true" />
              <div className={`${styles.skeletonBar} ${styles.skField}`} aria-hidden="true" />
              <div className={`${styles.skeletonBar} ${styles.skField}`} aria-hidden="true" />
              <div className={`${styles.skeletonBar} ${styles.skArea}`} aria-hidden="true" />
              <div className={`${styles.skeletonBar} ${styles.skButton}`} aria-hidden="true" />
            </div>
          ) : status === 'success' ? (
            <>
              <StatusBanner
                variant="success"
                title="Solicitação registrada em modo demonstrativo"
                message="Em um site publicado com integração ativa, a recepção receberia estes dados imediatamente para confirmar o melhor horário."
                actions={
                  <>
                    <button
                      type="button"
                      className={styles.submitButton}
                      onClick={reiniciarFormulario}
                    >
                      Fazer nova solicitação
                    </button>
                    <Link to="/" className={styles.secondaryButton}>
                      Voltar ao início
                    </Link>
                  </>
                }
              >
                <ul className={styles.summaryList} aria-label="Resumo do pré-agendamento">
                  <li className={styles.summaryRow}>
                    <span className={styles.summaryKey}>Protocolo simulado</span>
                    <span>{protocolo}</span>
                  </li>
                  <li className={styles.summaryRow}>
                    <span className={styles.summaryKey}>Paciente</span>
                    <span>{form.nome.trim()}</span>
                  </li>
                  <li className={styles.summaryRow}>
                    <span className={styles.summaryKey}>Contato</span>
                    <span>{form.telefone.trim()}</span>
                  </li>
                  <li className={styles.summaryRow}>
                    <span className={styles.summaryKey}>Especialidade</span>
                    <span>{form.area}</span>
                  </li>
                  <li className={styles.summaryRow}>
                    <span className={styles.summaryKey}>Preferência</span>
                    <span>
                      {form.modalidade} · Turno da {form.turno.toLowerCase()}
                    </span>
                  </li>
                  {form.observacoes.trim() ? (
                    <li className={styles.summaryRow}>
                      <span className={styles.summaryKey}>Observações</span>
                      <span>{form.observacoes.trim()}</span>
                    </li>
                  ) : null}
                </ul>
              </StatusBanner>
            </>
          ) : (
            <>
              {status === 'error' ? (
                <StatusBanner
                  variant="error"
                  title="Falha simulada ao enviar a solicitação"
                  message="Nenhuma informação foi perdida. Desmarque a caixa de simulação abaixo se quiser concluir o envio ou clique em Tentar novamente para testar a repetição."
                  actions={
                    <button
                      type="button"
                      className={styles.retryButton}
                      onClick={executarEnvio}
                    >
                      Tentar novamente
                    </button>
                  }
                />
              ) : (
                <StatusBanner
                  variant="info"
                  title="Ambiente de demonstração"
                  message="Nenhum dado é gravado fora do seu navegador. Preencha os campos para testar o fluxo completo."
                />
              )}

              <form className={styles.form} onSubmit={handleSubmit} noValidate>
                <div className={styles.fieldRow}>
                  <div className={styles.field}>
                    <label htmlFor={nomeId} className={styles.label}>
                      Nome completo <span className={styles.requiredMark}>*</span>
                    </label>
                    <input
                      ref={nomeRef}
                      id={nomeId}
                      type="text"
                      autoComplete="name"
                      required
                      value={form.nome}
                      onChange={(event) => atualizarCampo('nome', event.target.value)}
                      aria-invalid={Boolean(errosCampos.nome)}
                      aria-describedby={errosCampos.nome ? nomeErroId : undefined}
                      placeholder="Ex.: Mariana Siqueira"
                      className={`${styles.input} ${errosCampos.nome ? styles.inputInvalid : ''}`.trim()}
                    />
                    {errosCampos.nome ? (
                      <span id={nomeErroId} className={styles.fieldError} role="alert">
                        <AlertTriangleIcon size={16} />
                        <span>{errosCampos.nome}</span>
                      </span>
                    ) : null}
                  </div>

                  <div className={styles.field}>
                    <label htmlFor={telId} className={styles.label}>
                      Telefone ou WhatsApp <span className={styles.requiredMark}>*</span>
                    </label>
                    <input
                      ref={telefoneRef}
                      id={telId}
                      type="tel"
                      autoComplete="tel"
                      required
                      value={form.telefone}
                      onChange={(event) => atualizarCampo('telefone', event.target.value)}
                      aria-invalid={Boolean(errosCampos.telefone)}
                      aria-describedby={errosCampos.telefone ? telErroId : undefined}
                      placeholder="Ex.: 00 91234-5678"
                      className={`${styles.input} ${errosCampos.telefone ? styles.inputInvalid : ''}`.trim()}
                    />
                    {errosCampos.telefone ? (
                      <span id={telErroId} className={styles.fieldError} role="alert">
                        <AlertTriangleIcon size={16} />
                        <span>{errosCampos.telefone}</span>
                      </span>
                    ) : null}
                  </div>
                </div>

                <div className={styles.fieldRow}>
                  <div className={styles.field}>
                    <label htmlFor={areaId} className={styles.label}>
                      Especialidade desejada
                    </label>
                    <select
                      id={areaId}
                      value={form.area}
                      onChange={(event) => atualizarCampo('area', event.target.value)}
                      className={styles.select}
                    >
                      {AREAS_OPCOES.map((area) => (
                        <option key={area} value={area}>
                          {area}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className={styles.field}>
                    <label htmlFor={modalidadeId} className={styles.label}>
                      Modalidade preferida
                    </label>
                    <select
                      id={modalidadeId}
                      value={form.modalidade}
                      onChange={(event) => atualizarCampo('modalidade', event.target.value)}
                      className={styles.select}
                    >
                      <option value="Presencial">Presencial</option>
                      <option value="Teleconsulta">Teleconsulta</option>
                    </select>
                  </div>
                </div>

                <div className={styles.field}>
                  <label htmlFor={turnoId} className={styles.label}>
                    Turno de preferência
                  </label>
                  <select
                    id={turnoId}
                    value={form.turno}
                    onChange={(event) => atualizarCampo('turno', event.target.value)}
                    className={styles.select}
                  >
                    <option value="Manhã">Manhã</option>
                    <option value="Tarde">Tarde</option>
                    <option value="Qualquer horário disponível">
                      Qualquer horário disponível
                    </option>
                  </select>
                </div>

                <div className={styles.field}>
                  <label htmlFor={obsId} className={styles.label}>
                    Observações opcionais
                  </label>
                  <textarea
                    id={obsId}
                    value={form.observacoes}
                    onChange={(event) => atualizarCampo('observacoes', event.target.value)}
                    placeholder="Conte brevemente seu objetivo ou melhor horário para retorno."
                    className={styles.textarea}
                  />
                </div>

                <label htmlFor={falhaId} className={styles.checkboxCard}>
                  <input
                    id={falhaId}
                    type="checkbox"
                    checked={form.simularFalha}
                    onChange={(event) =>
                      atualizarCampo('simularFalha', event.target.checked)
                    }
                    className={styles.checkboxInput}
                  />
                  <span className={styles.checkboxTextGroup}>
                    <span className={styles.checkboxTitle}>Simular falha de envio</span>
                    <span className={styles.checkboxHint}>
                      Marque para testar o estado de erro recuperável sem perder os dados preenchidos.
                    </span>
                  </span>
                </label>

                <button type="submit" className={styles.submitButton}>
                  <span>Enviar solicitação</span>
                  <ArrowRightIcon size={18} />
                </button>
              </form>
            </>
          )}
        </section>

        <aside className={styles.asideCard} aria-label="Informações de contato da clínica">
          <h2 className={styles.asideTitle}>Atendimento presencial e digital</h2>
          <p className={styles.asideText}>
            Estrutura clara para que o paciente saiba exatamente onde ir, em qual horário ligar e como será atendido.
          </p>

          <ul className={styles.infoList}>
            <li className={styles.infoItem}>
              <span className={styles.infoIcon}>
                <MapPinIcon size={18} />
              </span>
              <address className={styles.addressText}>{siteConfig.endereco}</address>
            </li>
            <li className={styles.infoItem}>
              <span className={styles.infoIcon}>
                <ClockIcon size={18} />
              </span>
              <span>{siteConfig.horario}</span>
            </li>
            <li className={styles.infoItem}>
              <span className={styles.infoIcon}>
                <PhoneIcon size={18} />
              </span>
              <span>Recepção demonstrativa: {siteConfig.telefoneExibicao}</span>
            </li>
          </ul>
        </aside>
      </div>
    </div>
  )
}
