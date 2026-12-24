import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { credenciaisDemo, statusOrdem } from '../data/site.js'
import {
  carregarPainelCliente,
  entrarCliente,
  obterSessaoClienteAtual,
  sairCliente,
  solicitarAgendamento,
} from '../lib/store.js'
import {
  IconAlert,
  IconCar,
  IconCheckCircle,
  IconClock,
  IconShield,
  IconUser,
} from '../components/Icons.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import styles from './Cliente.module.css'

const SUGESTOES_SERVICO = [
  'Revisão programada de quilometragem',
  'Troca de óleo e filtros',
  'Inspeção de freios e suspensão',
  'Diagnóstico de luz de injeção',
]

export default function Cliente() {
  const [clienteSessao, setClienteSessao] = useState(() => obterSessaoClienteAtual())
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [entrando, setEntrando] = useState(false)
  const [erroLogin, setErroLogin] = useState('')

  const [carregandoDados, setCarregandoDados] = useState(false)
  const [erroDados, setErroDados] = useState('')
  const [veiculos, setVeiculos] = useState([])
  const [ordens, setOrdens] = useState([])
  const [filtroStatus, setFiltroStatus] = useState('Todos')

  // Estados do formulário de agendamento: idle | loading | error | success
  const [estadoAgendamento, setEstadoAgendamento] = useState('idle')
  const [erroAgendamento, setErroAgendamento] = useState('')
  const [ordemCriada, setOrdemCriada] = useState(null)

  const [veiculoId, setVeiculoId] = useState('')
  const [novoModelo, setNovoModelo] = useState('')
  const [novaPlaca, setNovaPlaca] = useState('')
  const [novoAno, setNovoAno] = useState('2022')
  const [servico, setServico] = useState('')
  const [dataDesejada, setDataDesejada] = useState(() => {
    const amanha = new Date()
    amanha.setDate(amanha.getDate() + 2)
    return amanha.toISOString().slice(0, 10)
  })
  const [observacao, setObservacao] = useState('')
  const [simularErroEnvio, setSimularErroEnvio] = useState(false)

  async function atualizarDadosCliente(id) {
    setCarregandoDados(true)
    setErroDados('')
    try {
      const res = await carregarPainelCliente(id)
      setVeiculos(res.veiculos)
      setOrdens(res.ordens)
      setVeiculoId((atual) => {
        if (atual && res.veiculos.some((v) => v.id === atual)) return atual
        return res.veiculos[0]?.id || 'novo'
      })
    } catch (err) {
      setErroDados(err.message || 'Não foi possível carregar os dados do cliente.')
    } finally {
      setCarregandoDados(false)
    }
  }

  useEffect(() => {
    if (clienteSessao?.id) {
      atualizarDadosCliente(clienteSessao.id)
    }
  }, [clienteSessao?.id])

  const mapaVeiculos = useMemo(() => {
    const mapa = new Map()
    for (const v of veiculos) {
      mapa.set(v.id, v)
    }
    return mapa
  }, [veiculos])

  const ordensFiltradas = useMemo(() => {
    if (filtroStatus === 'Todos') return ordens
    return ordens.filter((o) => o.status === filtroStatus)
  }, [ordens, filtroStatus])

  async function aoEntrar(e) {
    e.preventDefault()
    setErroLogin('')
    setEntrando(true)
    try {
      const autenticado = await entrarCliente(email, senha)
      setClienteSessao(autenticado)
      setSenha('')
      setEstadoAgendamento('idle')
      setOrdemCriada(null)
    } catch (err) {
      setErroLogin(err.message || 'Não foi possível entrar agora.')
    } finally {
      setEntrando(false)
    }
  }

  function aoSair() {
    sairCliente()
    setClienteSessao(null)
    setVeiculos([])
    setOrdens([])
    setErroDados('')
    setEstadoAgendamento('idle')
    setOrdemCriada(null)
  }

  async function enviarAgendamento(e, ignorarSimulacao = false) {
    if (e) e.preventDefault()
    if (!clienteSessao) return

    setEstadoAgendamento('loading')
    setErroAgendamento('')
    try {
      const res = await solicitarAgendamento({
        clienteId: clienteSessao.id,
        veiculoId,
        novoModelo,
        novaPlaca,
        novoAno,
        servico,
        dataDesejada,
        observacao,
        simularErro: ignorarSimulacao ? false : simularErroEnvio,
      })
      setOrdemCriada(res.ordem)
      setEstadoAgendamento('success')
      setServico('')
      setObservacao('')
      setNovoModelo('')
      setNovaPlaca('')
      setSimularErroEnvio(false)
      await atualizarDadosCliente(clienteSessao.id)
      setVeiculoId(res.veiculo.id)
    } catch (err) {
      setErroAgendamento(err.message || 'Não foi possível concluir o agendamento.')
      setEstadoAgendamento('error')
    }
  }

  function tentarNovamenteEnvio() {
    setSimularErroEnvio(false)
    enviarAgendamento(null, true)
  }

  if (!clienteSessao) {
    return (
      <div className={styles.pagina}>
        <div className={styles.container}>
          <div className={styles.cabecalhoPagina}>
            <Link className={styles.voltar} to="/">
              Voltar ao início
            </Link>
            <h1 className={styles.titulo}>Área do cliente</h1>
            <p className={styles.subtitulo}>
              Consulte apenas os seus veículos, acompanhe o andamento das ordens de
              serviço e solicite novas revisões.
            </p>
          </div>

          <div className={styles.loginGrid}>
            <form className={styles.cartaoForm} onSubmit={aoEntrar}>
              <h2 className={styles.subtituloCard}>Acesso com e-mail e senha</h2>

              {erroLogin && (
                <div className={styles.alertaErro} role="alert">
                  <IconAlert size={18} />
                  <span>{erroLogin}</span>
                </div>
              )}

              <label className={styles.campo}>
                E-mail cadastrado
                <input
                  type="email"
                  required
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="cliente@demo.com"
                />
              </label>

              <label className={styles.campo}>
                Senha
                <input
                  type="password"
                  required
                  autoComplete="current-password"
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  placeholder="Digite sua senha"
                />
              </label>

              <button
                type="submit"
                className={styles.botaoPrimario}
                disabled={entrando}
              >
                {entrando ? 'Validando acesso...' : 'Entrar na área do cliente'}
              </button>
            </form>

            <aside className={styles.cartaoDemo} aria-label="Contas de demonstração">
              <div className={styles.demoTitulo}>
                <IconShield size={18} />
                <h2>Bancada de demonstração</h2>
              </div>

              <p className={styles.demoTexto}>
                Use a conta principal para ver veículos e ordens em todos os estados. Para
                validar o isolamento de dados entre contas, entre com o segundo cliente.
              </p>

              <div className={styles.demoBloco}>
                <p>
                  <strong>{credenciaisDemo.clientePrincipal.nome}</strong>
                </p>
                <p className={styles.demoCred}>
                  E-mail: <code>{credenciaisDemo.clientePrincipal.email}</code>
                  <br />
                  Senha: <code>{credenciaisDemo.clientePrincipal.senha}</code>
                </p>
                <button
                  type="button"
                  className={styles.botaoSecundario}
                  onClick={() => {
                    setEmail(credenciaisDemo.clientePrincipal.email)
                    setSenha(credenciaisDemo.clientePrincipal.senha)
                    setErroLogin('')
                  }}
                >
                  Preencher cliente padrão
                </button>
              </div>

              <div className={styles.demoBloco}>
                <p>
                  <strong>{credenciaisDemo.clienteSecundario.nome}</strong>
                </p>
                <p className={styles.demoCred}>
                  E-mail: <code>{credenciaisDemo.clienteSecundario.email}</code>
                  <br />
                  Senha: <code>{credenciaisDemo.clienteSecundario.senha}</code>
                </p>
                <button
                  type="button"
                  className={styles.botaoSecundario}
                  onClick={() => {
                    setEmail(credenciaisDemo.clienteSecundario.email)
                    setSenha(credenciaisDemo.clienteSecundario.senha)
                    setErroLogin('')
                  }}
                >
                  Preencher segundo cliente isolado
                </button>
              </div>
            </aside>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.pagina}>
      <div className={styles.container}>
        <div className={styles.topoAutenticado}>
          <div className={styles.identidadeCliente}>
            <span className={styles.seloIsolamento}>
              <IconShield size={15} />
              <span>Dados isolados desta conta</span>
            </span>
            <h1 className={styles.titulo}>Olá, {clienteSessao.nome}</h1>
            <p className={styles.subtitulo}>
              <IconUser size={15} />
              <span>{clienteSessao.email}</span>
            </p>
          </div>

          <button type="button" className={styles.botaoSecundario} onClick={aoSair}>
            Sair da área do cliente
          </button>
        </div>

        {erroDados && (
          <div className={styles.alertaErro} role="alert">
            <IconAlert size={18} />
            <div className={styles.erroAcoes}>
              <span>{erroDados}</span>
              <button
                type="button"
                className={styles.botaoSecundario}
                onClick={() => atualizarDadosCliente(clienteSessao.id)}
              >
                Tentar novamente
              </button>
            </div>
          </div>
        )}

        <section className={styles.secao} aria-labelledby="titulo-veiculos">
          <h2 id="titulo-veiculos" className={styles.tituloSecao}>
            Meus veículos cadastrados
          </h2>

          {carregandoDados ? (
            <ul className={styles.gradeVeiculos} aria-label="Carregando veículos">
              <li className={styles.skeletonCard} />
              <li className={styles.skeletonCard} />
            </ul>
          ) : veiculos.length === 0 ? (
            <p className={styles.caixaVazia}>
              Nenhum veículo vinculado a esta conta ainda. Você pode cadastrar um ao
              solicitar seu primeiro agendamento abaixo.
            </p>
          ) : (
            <ul className={styles.gradeVeiculos}>
              {veiculos.map((v) => (
                <li key={v.id} className={styles.cardVeiculo}>
                  <div className={styles.veiculoTopo}>
                    <span className={styles.veiculoIcone}>
                      <IconCar size={18} />
                    </span>
                    <span className={styles.placa}>{v.placa}</span>
                  </div>
                  <h3 className={styles.veiculoModelo}>{v.modelo}</h3>
                  <p className={styles.veiculoMeta}>
                    Ano {v.ano} · {v.cor}
                  </p>
                  <p className={styles.veiculoKm}>
                    Quilometragem registrada: {v.km.toLocaleString('pt-BR')} km
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className={styles.secao} aria-labelledby="titulo-ordens">
          <div className={styles.ordensHeader}>
            <h2 id="titulo-ordens" className={styles.tituloSecao}>
              Minhas ordens de serviço
            </h2>

            <div className={styles.filtros} role="group" aria-label="Filtrar por estado">
              {['Todos', ...statusOrdem].map((st) => (
                <button
                  key={st}
                  type="button"
                  aria-pressed={filtroStatus === st}
                  className={`${styles.filtroBotao} ${
                    filtroStatus === st ? styles.filtroAtivo : ''
                  }`}
                  onClick={() => setFiltroStatus(st)}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {carregandoDados ? (
            <ul className={styles.listaOrdens} aria-label="Carregando ordens de serviço">
              <li className={styles.skeletonOrdem} />
              <li className={styles.skeletonOrdem} />
              <li className={styles.skeletonOrdem} />
            </ul>
          ) : ordensFiltradas.length === 0 ? (
            <p className={styles.caixaVazia}>
              {ordens.length === 0
                ? 'Você ainda não possui ordens de serviço registradas.'
                : `Nenhuma ordem encontrada com o estado "${filtroStatus}".`}
            </p>
          ) : (
            <ul className={styles.listaOrdens}>
              {ordensFiltradas.map((os) => {
                const veic = mapaVeiculos.get(os.veiculoId)
                return (
                  <li key={os.id} className={styles.cardOrdem}>
                    <div className={styles.ordemTopo}>
                      <div className={styles.ordemIdent}>
                        <span className={styles.codigoOs}>{os.codigo}</span>
                        <h3 className={styles.ordemTitulo}>{os.servico}</h3>
                        {veic && (
                          <p className={styles.ordemVeiculo}>
                            {veic.modelo} · Placa {veic.placa}
                          </p>
                        )}
                      </div>
                      <StatusBadge status={os.status} />
                    </div>

                    <dl className={styles.detalhesOs}>
                      <div>
                        <dt>Entrada</dt>
                        <dd>{os.dataEntrada}</dd>
                      </div>
                      <div>
                        <dt>Previsão</dt>
                        <dd>{os.previsao}</dd>
                      </div>
                      <div>
                        <dt>Estimativa</dt>
                        <dd>{os.valorEstimado}</dd>
                      </div>
                      <div>
                        <dt>Responsável</dt>
                        <dd>{os.tecnico}</dd>
                      </div>
                    </dl>

                    {os.observacao && (
                      <p className={styles.ordemObs}>
                        <IconClock size={15} />
                        <span>{os.observacao}</span>
                      </p>
                    )}
                  </li>
                )
              })}
            </ul>
          )}
        </section>

        <section className={styles.secao} aria-labelledby="titulo-agendamento">
          <div className={styles.cabecalhoSecao}>
            <h2 id="titulo-agendamento" className={styles.tituloSecao}>
              Solicitar novo agendamento de revisão
            </h2>
            <p className={styles.subtitulo}>
              O pedido cria imediatamente uma ordem de serviço pendente em análise na sua
              lista acima.
            </p>
          </div>

          {estadoAgendamento === 'success' && ordemCriada && (
            <div className={styles.alertaSucesso} role="status">
              <IconCheckCircle size={20} />
              <div>
                <p>
                  <strong>Agendamento registrado com sucesso: {ordemCriada.codigo}</strong>
                </p>
                <p>
                  Sua solicitação entrou na lista como <strong>Em análise</strong> para{' '}
                  {ordemCriada.dataEntrada}.
                </p>
              </div>
            </div>
          )}

          {estadoAgendamento === 'error' && (
            <div className={styles.alertaErro} role="alert">
              <IconAlert size={20} />
              <div className={styles.erroAcoes}>
                <p>{erroAgendamento}</p>
                <button
                  type="button"
                  className={styles.botaoSecundario}
                  onClick={tentarNovamenteEnvio}
                >
                  Tentar novamente
                </button>
              </div>
            </div>
          )}

          {estadoAgendamento === 'loading' ? (
            <div
              className={styles.skeletonAgendamento}
              aria-label="Enviando solicitação de agendamento"
            />
          ) : (
            <form className={styles.cartaoForm} onSubmit={(e) => enviarAgendamento(e)}>
              <div className={styles.formGrid}>
                <label className={styles.campo}>
                  Veículo da sua garagem
                  <select
                    value={veiculoId}
                    onChange={(e) => setVeiculoId(e.target.value)}
                  >
                    {veiculos.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.modelo} — {v.placa}
                      </option>
                    ))}
                    <option value="novo">Cadastrar outro veículo</option>
                  </select>
                </label>

                <label className={styles.campo}>
                  Data preferencial
                  <input
                    type="date"
                    required
                    value={dataDesejada}
                    onChange={(e) => setDataDesejada(e.target.value)}
                  />
                </label>
              </div>

              {veiculoId === 'novo' && (
                <div className={styles.novoVeiculoBox}>
                  <label className={styles.campo}>
                    Modelo do veículo
                    <input
                      type="text"
                      required
                      value={novoModelo}
                      onChange={(e) => setNovoModelo(e.target.value)}
                      placeholder="Exemplo: Toyota Corolla XEi 2.0"
                    />
                  </label>
                  <label className={styles.campo}>
                    Placa
                    <input
                      type="text"
                      required
                      maxLength={8}
                      value={novaPlaca}
                      onChange={(e) => setNovaPlaca(e.target.value.toUpperCase())}
                      placeholder="ABC1D23"
                    />
                  </label>
                  <label className={styles.campo}>
                    Ano
                    <input
                      type="number"
                      min="1980"
                      max="2027"
                      value={novoAno}
                      onChange={(e) => setNovoAno(e.target.value)}
                    />
                  </label>
                </div>
              )}

              <div className={styles.campo}>
                <label htmlFor="campo-servico">Serviço ou revisão desejada</label>
                <input
                  id="campo-servico"
                  type="text"
                  required
                  maxLength={140}
                  value={servico}
                  onChange={(e) => setServico(e.target.value)}
                  placeholder="Descreva a revisão ou sintoma observado"
                />
                <div className={styles.sugestoes}>
                  {SUGESTOES_SERVICO.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={styles.chipSugestao}
                      onClick={() => setServico(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <label className={styles.campo}>
                Observações adicionais
                <textarea
                  maxLength={320}
                  value={observacao}
                  onChange={(e) => setObservacao(e.target.value)}
                  placeholder="Informe horário de preferência ou ruídos percebidos."
                />
              </label>

              <label className={styles.checkDemo}>
                <input
                  type="checkbox"
                  checked={simularErroEnvio}
                  onChange={(e) => setSimularErroEnvio(e.target.checked)}
                />
                <span>
                  Simular falha no envio para testar o estado de erro e recuperação
                </span>
              </label>

              <div className={styles.acoesForm}>
                <button type="submit" className={styles.botaoPrimario}>
                  Enviar solicitação de revisão
                </button>
              </div>
            </form>
          )}
        </section>
      </div>
    </div>
  )
}
