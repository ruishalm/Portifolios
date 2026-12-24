import { useEffect, useState } from 'react'
import {
  PERMISSOES, permissoesVazias, temPermissao, semearCargosSeVazio,
  salvarCargo, apagarCargo, listarEquipe, criarConta, gerarSenhaProvisoria,
  atualizarFuncionario, removerFuncionario, EMAIL_GERENCIA,
} from '../../lib/painel.js'
import comum from './comum.module.css'
import styles from './AbaEquipe.module.css'

const rotulosAtivos = (permissoes) => permissoes?.plenos
  ? ['Plenos poderes']
  : PERMISSOES.filter((p) => p.chave !== 'plenos' && permissoes?.[p.chave])
      .map((p) => p.rotulo)

function ChecksPermissoes({ permissoes, aoMudar, podePlenos }) {
  return (
    <fieldset className={comum.checks}>
      <legend>Níveis de acesso</legend>
      {PERMISSOES.map((p) => (
        <label key={p.chave} className={comum.check}>
          <input type="checkbox" checked={Boolean(permissoes[p.chave])}
            disabled={p.chave === 'plenos' && !podePlenos}
            onChange={(e) => aoMudar({ ...permissoes, [p.chave]: e.target.checked })} />
          <span>{p.rotulo}
            <span className={comum.dica}> — {p.descricao}</span></span>
        </label>
      ))}
      {!podePlenos && (
        <p className={comum.dica}>Plenos poderes só quem já tem plenos poderes concede.</p>)}
    </fieldset>
  )
}

// Equipe e cargos. Gerência cria conta com senha provisória e cargo; a
// pessoa troca a senha no primeiro acesso. Cargo é reutilizável e editar
// um cargo atualiza as permissões de quem está nele.
export default function AbaEquipe({ funcionario }) {
  const podePlenos = temPermissao(funcionario, 'plenos')
  const [equipe, setEquipe] = useState(null)
  const [cargos, setCargos] = useState(null)
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState(() => gerarSenhaProvisoria())
  const [cargoId, setCargoId] = useState('')
  const [acessoCriado, setAcessoCriado] = useState(null)
  const [cargoForm, setCargoForm] = useState({ id: '', nome: '', permissoes: permissoesVazias() })
  const [confirmando, setConfirmando] = useState('')
  const [msg, setMsg] = useState('')
  const [erro, setErro] = useState('')

  async function carregar() {
    try {
      const [cs, eq] = await Promise.all([semearCargosSeVazio(), listarEquipe()])
      setCargos(cs); setEquipe(eq)
      setCargoId((atual) => atual || cs.find((c) => c.nome === 'Atendente')?.id || cs[0]?.id || '')
    } catch {
      setErro('Não deu para carregar a equipe.')
      setCargos([]); setEquipe([])
    }
  }
  useEffect(() => { carregar() }, [])

  async function criar(e) {
    e.preventDefault(); setErro(''); setMsg(''); setAcessoCriado(null)
    const cargo = cargos.find((c) => c.id === cargoId)
    if (!cargo) { setErro('Escolha um cargo.'); return }
    try {
      await criarConta({ nome, email, senhaProvisoria: senha, cargo })
      setAcessoCriado({ nome, email: email.trim().toLowerCase(), senha, cargo: cargo.nome })
      setNome(''); setEmail(''); setSenha(gerarSenhaProvisoria())
      await carregar()
    } catch (err) { setErro(err.message || 'Não deu para criar a conta.') }
  }

  async function copiarAcesso() {
    const texto = `Acesso ao Painel do funcionário — Nosso Lar\n` +
      `Nome: ${acessoCriado.nome}\nCargo: ${acessoCriado.cargo}\n` +
      `E-mail: ${acessoCriado.email}\nSenha provisória: ${acessoCriado.senha}\n` +
      `No primeiro acesso você troca a senha.`
    try { await navigator.clipboard.writeText(texto); setMsg('Acesso copiado. É só colar e mandar.') }
    catch { setErro('Não deu para copiar automaticamente. Copie os dados acima.') }
  }

  async function salvarCargoForm(e) {
    e.preventDefault(); setErro(''); setMsg('')
    try {
      await salvarCargo({ id: cargoForm.id || undefined,
        nome: cargoForm.nome.trim(), permissoes: cargoForm.permissoes })
      setMsg(cargoForm.id ? 'Cargo atualizado, permissões sincronizadas.' : 'Cargo criado.')
      setCargoForm({ id: '', nome: '', permissoes: permissoesVazias() })
      await carregar()
    } catch (err) { setErro(err.message || 'Não deu para salvar o cargo.') }
  }

  async function excluirCargo(cargo) {
    setErro(''); setMsg('')
    try {
      await apagarCargo(cargo.id)
      setMsg(`Cargo "${cargo.nome}" apagado.`)
      setConfirmando('')
      await carregar()
    } catch (err) { setErro(err.message || 'Não deu para apagar o cargo.') }
  }

  async function trocarCargo(pessoa, novoCargoId) {
    const cargo = cargos.find((c) => c.id === novoCargoId)
    if (!cargo) return
    setErro(''); setMsg('')
    try {
      await atualizarFuncionario(pessoa.uid, {
        cargoId: cargo.id, cargoNome: cargo.nome, permissoes: cargo.permissoes })
      setMsg(`${pessoa.nome || pessoa.email} agora é ${cargo.nome}.`)
      await carregar()
    } catch { setErro('Não deu para trocar o cargo.') }
  }

  async function alternarAtivo(pessoa) {
    setErro(''); setMsg('')
    try {
      await atualizarFuncionario(pessoa.uid, { ativo: pessoa.ativo === false })
      setMsg(pessoa.ativo === false
        ? `${pessoa.nome || pessoa.email} reativado.`
        : `${pessoa.nome || pessoa.email} desativado, sem acesso ao painel.`)
      await carregar()
    } catch { setErro('Não deu para alterar.') }
  }

  async function remover(pessoa) {
    setErro(''); setMsg('')
    try {
      await removerFuncionario(pessoa.uid)
      setMsg(`Acesso de ${pessoa.nome || pessoa.email} removido.`)
      setConfirmando('')
      await carregar()
    } catch { setErro('Não deu para remover. Remover acesso pede plenos poderes.') }
  }

  if (equipe === null || cargos === null) {
    return (
      <ul className={comum.lista} aria-label="Carregando equipe">
        <li className={comum.skeleton} /><li className={comum.skeleton} />
      </ul>
    )
  }

  return (
    <div>
      <h2 className={comum.tituloSecao}>Equipe</h2>
      {erro && <p className={comum.erro} role="alert">{erro}</p>}
      {msg && <p className={comum.ok} role="status">{msg}</p>}

      {acessoCriado && (
        <div className={styles.acesso} role="status">
          <strong>Conta criada. Mande este acesso pra pessoa:</strong>
          <code>{acessoCriado.nome} · {acessoCriado.cargo}</code>
          <code>E-mail: {acessoCriado.email}</code>
          <code>Senha provisória: {acessoCriado.senha}</code>
          <span className={comum.dica}>No primeiro acesso ela troca a senha.</span>
          <div className={comum.acoes}>
            <button className={comum.botao} onClick={copiarAcesso}>Copiar acesso</button>
            <button className={comum.botaoSecundario}
              onClick={() => setAcessoCriado(null)}>Fechar</button>
          </div>
        </div>
      )}

      <ul className={comum.lista} style={{ marginTop: '1rem' }}>
        {equipe.map((pessoa) => (
          <li key={pessoa.uid}
            className={`${comum.cartao} ${styles.pessoa} ${pessoa.ativo === false ? styles.inativo : ''}`}>
            <h3>{pessoa.nome || pessoa.email}</h3>
            <p className={styles.meta}>
              {pessoa.email} · {pessoa.cargoNome || 'Sem cargo'}
              {pessoa.ativo === false ? ' · desativado' : ''}
              {pessoa.primeiroAcesso ? ' · aguardando primeiro acesso' : ''}
            </p>
            <div className={comum.selos}>
              {rotulosAtivos(pessoa.permissoes).map((r) => (
                <span key={r} className={comum.selo}>{r}</span>))}
            </div>
            {pessoa.email !== EMAIL_GERENCIA && pessoa.uid !== funcionario.uid && (
              <>
                <label className={comum.form} style={{ marginTop: '.9rem' }}>Cargo
                  <select value={pessoa.cargoId || ''}
                    onChange={(e) => trocarCargo(pessoa, e.target.value)}>
                    <option value="" disabled>Escolher cargo</option>
                    {cargos.map((c) => <option key={c.id} value={c.id}>{c.nome}</option>)}
                  </select></label>
                <div className={comum.acoes}>
                  <button className={comum.botaoSecundario}
                    onClick={() => alternarAtivo(pessoa)}>
                    {pessoa.ativo === false ? 'Reativar' : 'Desativar'}</button>
                  {podePlenos && (confirmando === pessoa.uid ? (
                    <button className={comum.botaoPerigo} onClick={() => remover(pessoa)}>
                      Confirmar remover acesso</button>
                  ) : (
                    <button className={comum.botaoPerigo}
                      onClick={() => setConfirmando(pessoa.uid)}>Remover acesso</button>
                  ))}
                </div>
              </>
            )}
          </li>
        ))}
      </ul>

      <form className={comum.form} style={{ marginTop: '2.2rem' }} onSubmit={criar}>
        <h3 className={comum.tituloSecao}>Nova conta</h3>
        <label>Nome
          <input required value={nome} onChange={(e) => setNome(e.target.value)}
            placeholder="Nome da pessoa" /></label>
        <label>E-mail
          <input required type="email" value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="pessoa@exemplo.com" /></label>
        <label>Cargo
          <select required value={cargoId} onChange={(e) => setCargoId(e.target.value)}>
            {cargos.map((c) => <option key={c.id} value={c.id}>{c.nome}</option>)}
          </select>
          <span className={comum.dica}>
            {rotulosAtivos(cargos.find((c) => c.id === cargoId)?.permissoes).join(' · ') || 'Sem acessos'}
          </span></label>
        <label>Senha provisória
          <span className={styles.senhaLinha}>
            <input required minLength={6} value={senha}
              onChange={(e) => setSenha(e.target.value)} />
            <button className={comum.botaoSecundario} type="button"
              onClick={() => setSenha(gerarSenhaProvisoria())}>Gerar outra</button>
          </span>
          <span className={comum.dica}>A pessoa troca no primeiro acesso.</span></label>
        <button className={comum.botao} type="submit">Criar conta</button>
      </form>

      <h3 className={comum.tituloSecao} style={{ marginTop: '2.2rem' }}>Cargos</h3>
      <ul className={comum.lista}>
        {cargos.map((cargo) => (
          <li key={cargo.id} className={`${comum.cartao} ${styles.pessoa}`}>
            <h3>{cargo.nome}</h3>
            <div className={comum.selos}>
              {rotulosAtivos(cargo.permissoes).map((r) => (
                <span key={r} className={comum.selo}>{r}</span>))}
            </div>
            <div className={comum.acoes}>
              <button className={comum.botaoSecundario} onClick={() => setCargoForm({
                id: cargo.id, nome: cargo.nome,
                permissoes: { ...permissoesVazias(), ...cargo.permissoes } })}>
                Editar</button>
              {confirmando === `cargo-${cargo.id}` ? (
                <button className={comum.botaoPerigo} onClick={() => excluirCargo(cargo)}>
                  Confirmar apagar cargo</button>
              ) : (
                <button className={comum.botaoPerigo}
                  onClick={() => setConfirmando(`cargo-${cargo.id}`)}>Apagar</button>
              )}
            </div>
          </li>
        ))}
      </ul>

      <form className={comum.form} style={{ marginTop: '1.6rem' }} onSubmit={salvarCargoForm}>
        <h3 className={comum.tituloSecao}>
          {cargoForm.id ? `Editar cargo ${cargoForm.nome}` : 'Novo cargo'}</h3>
        <label>Nome do cargo
          <input required value={cargoForm.nome}
            onChange={(e) => setCargoForm({ ...cargoForm, nome: e.target.value })}
            placeholder="Ex.: Vendedor, Montador, Gerente de loja" /></label>
        <ChecksPermissoes permissoes={cargoForm.permissoes} podePlenos={podePlenos}
          aoMudar={(permissoes) => setCargoForm({ ...cargoForm, permissoes })} />
        <div className={comum.acoes}>
          <button className={comum.botao} type="submit">
            {cargoForm.id ? 'Salvar cargo' : 'Criar cargo'}</button>
          {cargoForm.id && (
            <button className={comum.botaoSecundario} type="button"
              onClick={() => setCargoForm({ id: '', nome: '', permissoes: permissoesVazias() })}>
              Cancelar edição</button>
          )}
        </div>
      </form>
    </div>
  )
}
