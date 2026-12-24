import { useEffect, useState } from 'react'
import {
  PERMISSOES,
  alternarAtivoFuncionario,
  apagarCargo,
  atualizarCargoFuncionario,
  criarFuncionario,
  gerarSenhaProvisoria,
  listarEquipeECargos,
  permissoesVazias,
  removerFuncionario,
  salvarCargo,
  temPermissao,
} from '../../lib/store.js'
import { IconAlert, IconCheckCircle, IconLock } from '../Icons.jsx'
import comum from './comum.module.css'
import styles from './AbaEquipe.module.css'

function resumirPermissoes(permissoes) {
  if (permissoes?.plenos) return ['Plenos poderes']
  const ativas = PERMISSOES.filter(
    (p) => p.chave !== 'plenos' && permissoes?.[p.chave]
  ).map((p) => p.rotulo)
  return ativas.length > 0 ? ativas : ['Somente leitura']
}

export default function AbaEquipe({ funcionario }) {
  const podeGerenciar = temPermissao(funcionario, 'gerenciarEquipe')
  const podePlenos = temPermissao(funcionario, 'plenos')

  const [equipe, setEquipe] = useState(null)
  const [cargos, setCargos] = useState(null)
  const [erroCarga, setErroCarga] = useState('')

  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState(() => gerarSenhaProvisoria())
  const [cargoId, setCargoId] = useState('')
  const [acessoCriado, setAcessoCriado] = useState(null)

  const [cargoForm, setCargoForm] = useState({
    id: '',
    nome: '',
    permissoes: permissoesVazias(),
  })
  const [confirmando, setConfirmando] = useState('')
  const [msg, setMsg] = useState('')
  const [erro, setErro] = useState('')

  async function carregar() {
    if (!podeGerenciar) return
    setErroCarga('')
    setEquipe(null)
    setCargos(null)
    try {
      const res = await listarEquipeECargos(funcionario)
      setCargos(res.cargos)
      setEquipe(res.equipe)
      setCargoId((atual) => {
        if (atual && res.cargos.some((c) => c.id === atual)) return atual
        return (
          res.cargos.find((c) => c.nome === 'Atendente')?.id ||
          res.cargos[0]?.id ||
          ''
        )
      })
    } catch (err) {
      setErroCarga(err.message || 'Não foi possível carregar a equipe.')
      setCargos([])
      setEquipe([])
    }
  }

  useEffect(() => {
    carregar()
  }, [podeGerenciar])

  if (!podeGerenciar) {
    return (
      <div className={comum.aviso} role="note">
        <IconLock size={20} />
        <div>
          <h2 className={comum.subtituloSecao}>Acesso restrito à gerência</h2>
          <p>
            Seu cargo atual é <strong>{funcionario.cargoNome}</strong> e não possui
            permissão para cadastrar funcionários ou editar cargos. Solicite autorização
            à gerência caso precise administrar a equipe.
          </p>
        </div>
      </div>
    )
  }

  async function criar(e) {
    e.preventDefault()
    setErro('')
    setMsg('')
    setAcessoCriado(null)
    try {
      const criado = await criarFuncionario({
        nome,
        email,
        senhaProvisoria: senha,
        cargoId,
        ator: funcionario,
      })
      setAcessoCriado({
        nome: criado.nome,
        email: criado.email,
        cargo: criado.cargoNome,
        senha,
      })
      setNome('')
      setEmail('')
      setSenha(gerarSenhaProvisoria())
      await carregar()
    } catch (err) {
      setErro(err.message || 'Não foi possível criar a conta.')
    }
  }

  async function copiarAcesso() {
    if (!acessoCriado) return
    const texto = [
      'Acesso ao Painel do funcionário — Oficina Ponto Certo',
      `Nome: ${acessoCriado.nome}`,
      `Cargo: ${acessoCriado.cargo}`,
      `E-mail: ${acessoCriado.email}`,
      `Senha provisória: ${acessoCriado.senha}`,
      'No primeiro acesso o sistema exige a troca da senha.',
    ].join('\n')
    try {
      await navigator.clipboard.writeText(texto)
      setMsg('Dados de acesso copiados para a área de transferência.')
    } catch {
      setErro('Não foi possível copiar automaticamente. Copie os dados exibidos abaixo.')
    }
  }

  async function salvarCargoSubmit(e) {
    e.preventDefault()
    setErro('')
    setMsg('')
    try {
      await salvarCargo({
        id: cargoForm.id || undefined,
        nome: cargoForm.nome,
        permissoes: cargoForm.permissoes,
        ator: funcionario,
      })
      setMsg(
        cargoForm.id
          ? 'Cargo atualizado e permissões da equipe sincronizadas.'
          : 'Novo cargo reutilizável criado.'
      )
      setCargoForm({ id: '', nome: '', permissoes: permissoesVazias() })
      await carregar()
    } catch (err) {
      setErro(err.message || 'Não foi possível salvar o cargo.')
    }
  }

  async function excluirCargo(cargo) {
    setErro('')
    setMsg('')
    try {
      await apagarCargo(cargo.id, funcionario)
      setMsg(`Cargo "${cargo.nome}" removido.`)
      setConfirmando('')
      await carregar()
    } catch (err) {
      setErro(err.message || 'Não foi possível remover o cargo.')
    }
  }

  async function mudarCargoPessoa(pessoa, novoCargoId) {
    setErro('')
    setMsg('')
    try {
      await atualizarCargoFuncionario(pessoa.id, novoCargoId, funcionario)
      setMsg(`Cargo de ${pessoa.nome} atualizado.`)
      await carregar()
    } catch (err) {
      setErro(err.message || 'Não foi possível alterar o cargo.')
    }
  }

  async function alternarAtivo(pessoa) {
    setErro('')
    setMsg('')
    try {
      await alternarAtivoFuncionario(pessoa.id, funcionario)
      setMsg(
        pessoa.ativo === false
          ? `${pessoa.nome} foi reativado.`
          : `${pessoa.nome} foi desativado.`
      )
      await carregar()
    } catch (err) {
      setErro(err.message || 'Não foi possível alterar o acesso.')
    }
  }

  async function removerPessoa(pessoa) {
    setErro('')
    setMsg('')
    try {
      await removerFuncionario(pessoa.id, funcionario)
      setMsg(`Conta de ${pessoa.nome} removida.`)
      setConfirmando('')
      await carregar()
    } catch (err) {
      setErro(err.message || 'Não foi possível remover a conta.')
    }
  }

  if (equipe === null || cargos === null) {
    return (
      <ul className={comum.lista} aria-label="Carregando equipe e cargos">
        <li className={comum.skeleton} />
        <li className={comum.skeleton} />
      </ul>
    )
  }

  return (
    <div className={styles.wrap}>
      {erro && (
        <div className={comum.erro} role="alert">
          <IconAlert size={18} />
          <span>{erro}</span>
        </div>
      )}

      {erroCarga && (
        <div className={comum.erro} role="alert">
          <IconAlert size={18} />
          <div>
            <p>{erroCarga}</p>
            <button type="button" className={comum.botaoSecundario} onClick={carregar}>
              Tentar novamente
            </button>
          </div>
        </div>
      )}

      {msg && (
        <div className={comum.ok} role="status">
          <IconCheckCircle size={18} />
          <span>{msg}</span>
        </div>
      )}

      <form className={comum.form} onSubmit={criar}>
        <h2 className={comum.tituloSecao}>Criar conta de funcionário</h2>
        <p className={comum.dica}>
          Toda conta criada recebe uma senha provisória. No primeiro acesso o sistema exige
          a troca obrigatória da senha antes de liberar o painel.
        </p>

        <div className={styles.gradeCampos}>
          <label className={comum.campo}>
            Nome completo
            <input
              type="text"
              required
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Exemplo: Patrícia Mendes"
            />
          </label>

          <label className={comum.campo}>
            E-mail
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="patricia@pontocerto.exemplo"
            />
          </label>
        </div>

        <div className={styles.gradeCampos}>
          <label className={comum.campo}>
            Cargo
            <select value={cargoId} onChange={(e) => setCargoId(e.target.value)}>
              {cargos.map((c) => (
                <option
                  key={c.id}
                  value={c.id}
                  disabled={c.permissoes?.plenos && !podePlenos}
                >
                  {c.nome}
                </option>
              ))}
            </select>
          </label>

          <div className={comum.campo}>
            <label htmlFor="senha-provisoria">Senha provisória</label>
            <div className={comum.linhaCampo}>
              <input
                id="senha-provisoria"
                type="text"
                required
                minLength={6}
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
              />
              <button
                type="button"
                className={comum.botaoSecundario}
                onClick={() => setSenha(gerarSenhaProvisoria())}
              >
                Gerar nova
              </button>
            </div>
          </div>
        </div>

        <div className={comum.acoes}>
          <button type="submit" className={comum.botao}>
            Criar funcionário
          </button>
        </div>
      </form>

      {acessoCriado && (
        <section className={styles.cartaoAcesso} aria-live="polite">
          <h3 className={comum.subtituloSecao}>Conta criada com senha provisória</h3>
          <p>
            <strong>{acessoCriado.nome}</strong> foi cadastrado no cargo{' '}
            <strong>{acessoCriado.cargo}</strong>.
          </p>
          <p className={styles.dadosAcesso}>
            E-mail: <code>{acessoCriado.email}</code> | Senha provisória:{' '}
            <code>{acessoCriado.senha}</code>
          </p>
          <p className={comum.dica}>
            Teste saindo do painel e entrando com estes dados para ver a troca obrigatória
            de senha no primeiro acesso.
          </p>
          <div className={comum.acoes}>
            <button
              type="button"
              className={comum.botaoSecundario}
              onClick={copiarAcesso}
            >
              Copiar acesso
            </button>
          </div>
        </section>
      )}

      <section aria-labelledby="titulo-equipe-ativa">
        <h2 id="titulo-equipe-ativa" className={comum.tituloSecao}>
          Equipe cadastrada
        </h2>
        <ul className={comum.lista}>
          {equipe.map((pessoa) => {
            const ehProprio = pessoa.id === funcionario.id
            return (
              <li key={pessoa.id} className={comum.cartao}>
                <div className={styles.topoPessoa}>
                  <div>
                    <h3 className={styles.nomePessoa}>{pessoa.nome}</h3>
                    <p className={comum.dica}>{pessoa.email}</p>
                  </div>
                  <div className={comum.selos}>
                    <span className={comum.selo}>{pessoa.cargoNome}</span>
                    {pessoa.primeiroAcesso && (
                      <span className={comum.seloAlerta}>Primeiro acesso pendente</span>
                    )}
                    {pessoa.ativo === false && (
                      <span className={comum.seloAlerta}>Desativado</span>
                    )}
                  </div>
                </div>

                <div className={styles.controlesPessoa}>
                  <label className={comum.campo}>
                    Cargo atribuído
                    <select
                      value={pessoa.cargoId}
                      disabled={ehProprio}
                      onChange={(e) => mudarCargoPessoa(pessoa, e.target.value)}
                    >
                      {cargos.map((c) => (
                        <option
                          key={c.id}
                          value={c.id}
                          disabled={c.permissoes?.plenos && !podePlenos}
                        >
                          {c.nome}
                        </option>
                      ))}
                    </select>
                  </label>

                  {!ehProprio && (
                    <div className={comum.acoes}>
                      <button
                        type="button"
                        className={comum.botaoSecundario}
                        onClick={() => alternarAtivo(pessoa)}
                      >
                        {pessoa.ativo === false ? 'Reativar conta' : 'Desativar conta'}
                      </button>

                      {podePlenos &&
                        (confirmando === pessoa.id ? (
                          <>
                            <button
                              type="button"
                              className={comum.botaoPerigo}
                              onClick={() => removerPessoa(pessoa)}
                            >
                              Confirmar remoção
                            </button>
                            <button
                              type="button"
                              className={comum.botaoSecundario}
                              onClick={() => setConfirmando('')}
                            >
                              Cancelar
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            className={comum.botaoPerigo}
                            onClick={() => setConfirmando(pessoa.id)}
                          >
                            Remover
                          </button>
                        ))}
                    </div>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      </section>

      <section aria-labelledby="titulo-cargos">
        <h2 id="titulo-cargos" className={comum.tituloSecao}>
          Cargos reutilizáveis e níveis de acesso
        </h2>

        <ul className={styles.gradeCargos}>
          {cargos.map((cargo) => (
            <li key={cargo.id} className={comum.cartao}>
              <div className={styles.topoPessoa}>
                <h3 className={styles.nomePessoa}>{cargo.nome}</h3>
                {cargo.sistema && <span className={comum.selo}>Padrão</span>}
              </div>

              <div className={comum.selos}>
                {resumirPermissoes(cargo.permissoes).map((rotulo) => (
                  <span key={rotulo} className={comum.selo}>
                    {rotulo}
                  </span>
                ))}
              </div>

              <div className={comum.acoes}>
                <button
                  type="button"
                  className={comum.botaoSecundario}
                  onClick={() =>
                    setCargoForm({
                      id: cargo.id,
                      nome: cargo.nome,
                      permissoes: { ...permissoesVazias(), ...cargo.permissoes },
                    })
                  }
                >
                  Editar cargo
                </button>

                {!cargo.sistema &&
                  (confirmando === cargo.id ? (
                    <>
                      <button
                        type="button"
                        className={comum.botaoPerigo}
                        onClick={() => excluirCargo(cargo)}
                      >
                        Confirmar apagar
                      </button>
                      <button
                        type="button"
                        className={comum.botaoSecundario}
                        onClick={() => setConfirmando('')}
                      >
                        Cancelar
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      className={comum.botaoPerigo}
                      onClick={() => setConfirmando(cargo.id)}
                    >
                      Apagar cargo
                    </button>
                  ))}
              </div>
            </li>
          ))}
        </ul>

        <form
          className={`${comum.form} ${styles.formCargo}`}
          onSubmit={salvarCargoSubmit}
        >
          <h3 className={comum.subtituloSecao}>
            {cargoForm.id ? 'Editar cargo existente' : 'Criar novo cargo'}
          </h3>

          <label className={comum.campo}>
            Nome do cargo
            <input
              type="text"
              required
              maxLength={60}
              value={cargoForm.nome}
              onChange={(e) => setCargoForm({ ...cargoForm, nome: e.target.value })}
              placeholder="Exemplo: Consultor técnico"
            />
          </label>

          <fieldset className={comum.checks}>
            <legend>Níveis de acesso</legend>
            {PERMISSOES.map((perm) => (
              <label key={perm.chave} className={comum.check}>
                <input
                  type="checkbox"
                  checked={Boolean(cargoForm.permissoes[perm.chave])}
                  disabled={perm.chave === 'plenos' && !podePlenos}
                  onChange={(e) =>
                    setCargoForm({
                      ...cargoForm,
                      permissoes: {
                        ...cargoForm.permissoes,
                        [perm.chave]: e.target.checked,
                      },
                    })
                  }
                />
                <span>
                  <strong>{perm.rotulo}</strong> —{' '}
                  <span className={comum.dica}>{perm.descricao}</span>
                </span>
              </label>
            ))}
          </fieldset>

          <div className={comum.acoes}>
            <button type="submit" className={comum.botao}>
              {cargoForm.id ? 'Salvar cargo' : 'Criar cargo'}
            </button>
            {cargoForm.id && (
              <button
                type="button"
                className={comum.botaoSecundario}
                onClick={() =>
                  setCargoForm({ id: '', nome: '', permissoes: permissoesVazias() })
                }
              >
                Cancelar edição
              </button>
            )}
          </div>
        </form>
      </section>
    </div>
  )
}
