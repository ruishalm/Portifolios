import { useState } from 'react'
import { Link } from 'react-router-dom'
import { credenciaisDemo } from '../data/site.js'
import {
  concluirPrimeiroAcesso,
  entrarFuncionario,
  obterSessaoFuncionarioAtual,
  resetarDemonstracao,
  sairFuncionario,
} from '../lib/store.js'
import AbaEquipe from '../components/painel/AbaEquipe.jsx'
import AbaFornecedores from '../components/painel/AbaFornecedores.jsx'
import AbaPostagens from '../components/painel/AbaPostagens.jsx'
import { IconAlert, IconCheckCircle, IconLock, IconShield } from '../components/Icons.jsx'
import styles from './Admin.module.css'

const ABAS = [
  { id: 'postagens', rotulo: 'Postagens' },
  { id: 'equipe', rotulo: 'Equipe' },
  { id: 'fornecedores', rotulo: 'Fornecedores' },
]

export default function Admin() {
  const [funcionario, setFuncionario] = useState(() => obterSessaoFuncionarioAtual())
  const [aba, setAba] = useState('postagens')

  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [entrando, setEntrando] = useState(false)

  const [senhaAtual, setSenhaAtual] = useState('')
  const [novaSenha, setNovaSenha] = useState('')
  const [confirmaSenha, setConfirmaSenha] = useState('')
  const [trocandoSenha, setTrocandoSenha] = useState(false)

  const [confirmandoReset, setConfirmandoReset] = useState(false)
  const [erro, setErro] = useState('')
  const [msg, setMsg] = useState('')

  async function aoEntrar(e) {
    e.preventDefault()
    setErro('')
    setMsg('')
    setEntrando(true)
    try {
      const autenticado = await entrarFuncionario(email, senha)
      setFuncionario(autenticado)
      setSenha('')
      setAba('postagens')
    } catch (err) {
      setErro(err.message || 'Não foi possível entrar no painel.')
    } finally {
      setEntrando(false)
    }
  }

  function aoSair() {
    sairFuncionario()
    setFuncionario(null)
    setAba('postagens')
    setErro('')
    setMsg('')
    setSenhaAtual('')
    setNovaSenha('')
    setConfirmaSenha('')
  }

  async function aoTrocarSenha(e) {
    e.preventDefault()
    setErro('')
    setMsg('')
    if (novaSenha.length < 6) {
      setErro('A nova senha precisa ter pelo menos 6 caracteres.')
      return
    }
    if (novaSenha !== confirmaSenha) {
      setErro('A confirmação da nova senha não confere.')
      return
    }
    setTrocandoSenha(true)
    try {
      const atualizado = await concluirPrimeiroAcesso(
        funcionario.id,
        senhaAtual,
        novaSenha
      )
      setFuncionario(atualizado)
      setSenhaAtual('')
      setNovaSenha('')
      setConfirmaSenha('')
      setMsg('Senha pessoal salva com sucesso. Painel liberado.')
    } catch (err) {
      setErro(err.message || 'Não foi possível atualizar a senha.')
    } finally {
      setTrocandoSenha(false)
    }
  }

  function restaurarPadrao() {
    resetarDemonstracao()
    setConfirmandoReset(false)
    aoSair()
    setMsg('Dados de demonstração restaurados ao estado inicial.')
  }

  return (
    <div className={styles.pagina}>
      <div className={styles.container}>
        <div className={styles.cabecalho}>
          <Link className={styles.voltar} to="/">
            Voltar ao início
          </Link>
          <h1 className={styles.titulo}>Painel do funcionário</h1>
          <p className={styles.subtitulo}>
            Administração de postagens, equipe com cargos reutilizáveis e lista de
            fornecedores.
          </p>
        </div>

        {erro && (
          <div className={styles.erro} role="alert">
            <IconAlert size={18} />
            <span>{erro}</span>
          </div>
        )}

        {msg && (
          <div className={styles.ok} role="status">
            <IconCheckCircle size={18} />
            <span>{msg}</span>
          </div>
        )}

        {!funcionario && (
          <div className={styles.loginGrid}>
            <form className={styles.cartaoForm} onSubmit={aoEntrar}>
              <h2 className={styles.subtituloCard}>Acesso restrito da equipe</h2>
              <p className={styles.dica}>
                Autenticação exclusiva por e-mail e senha corporativa.
              </p>

              <label className={styles.campo}>
                E-mail
                <input
                  type="email"
                  required
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="gerente@gerencia.com"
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

              <button type="submit" className={styles.botao} disabled={entrando}>
                {entrando ? 'Entrando...' : 'Entrar no painel'}
              </button>
            </form>

            <aside className={styles.cartaoDemo} aria-label="Bancada de demonstração">
              <div className={styles.demoTitulo}>
                <IconShield size={18} />
                <h2>Bancada de demonstração</h2>
              </div>

              <p className={styles.dica}>
                Alterne entre as contas abaixo para testar plenos poderes e restrições por
                cargo.
              </p>

              <div className={styles.demoBloco}>
                <p>
                  <strong>Gerência com plenos poderes</strong>
                </p>
                <p className={styles.demoCred}>
                  E-mail: <code>{credenciaisDemo.gerente.email}</code>
                  <br />
                  Senha: <code>{credenciaisDemo.gerente.senha}</code>
                </p>
                <button
                  type="button"
                  className={styles.botaoSecundario}
                  onClick={() => {
                    setEmail(credenciaisDemo.gerente.email)
                    setSenha(credenciaisDemo.gerente.senha)
                    setErro('')
                  }}
                >
                  Preencher Gerência
                </button>
              </div>

              <div className={styles.demoBloco}>
                <p>
                  <strong>Atendente com acesso restrito</strong>
                </p>
                <p className={styles.demoCred}>
                  E-mail: <code>{credenciaisDemo.atendente.email}</code>
                  <br />
                  Senha: <code>{credenciaisDemo.atendente.senha}</code>
                </p>
                <button
                  type="button"
                  className={styles.botaoSecundario}
                  onClick={() => {
                    setEmail(credenciaisDemo.atendente.email)
                    setSenha(credenciaisDemo.atendente.senha)
                    setErro('')
                  }}
                >
                  Preencher Atendente
                </button>
              </div>
            </aside>
          </div>
        )}

        {funcionario && funcionario.primeiroAcesso && (
          <form className={styles.cartaoForm} onSubmit={aoTrocarSenha}>
            <div className={styles.primeiroTopo}>
              <IconLock size={20} />
              <h2 className={styles.subtituloCard}>Primeiro acesso obrigatório</h2>
            </div>

            <p className={styles.dica}>
              Olá, <strong>{funcionario.nome}</strong>. Sua conta foi criada com senha
              provisória. Defina uma senha pessoal para liberar o painel.
            </p>

            <label className={styles.campo}>
              Senha provisória atual
              <input
                type="password"
                required
                autoComplete="current-password"
                value={senhaAtual}
                onChange={(e) => setSenhaAtual(e.target.value)}
              />
            </label>

            <label className={styles.campo}>
              Nova senha pessoal
              <input
                type="password"
                required
                minLength={6}
                autoComplete="new-password"
                value={novaSenha}
                onChange={(e) => setNovaSenha(e.target.value)}
              />
            </label>

            <label className={styles.campo}>
              Repita a nova senha
              <input
                type="password"
                required
                minLength={6}
                autoComplete="new-password"
                value={confirmaSenha}
                onChange={(e) => setConfirmaSenha(e.target.value)}
              />
            </label>

            <div className={styles.acoes}>
              <button type="submit" className={styles.botao} disabled={trocandoSenha}>
                {trocandoSenha ? 'Salvando...' : 'Trocar senha e entrar'}
              </button>
              <button
                type="button"
                className={styles.botaoSecundario}
                onClick={aoSair}
              >
                Sair
              </button>
            </div>
          </form>
        )}

        {funcionario && !funcionario.primeiroAcesso && (
          <>
            <section className={styles.barraSessao} aria-label="Sessão ativa">
              <div className={styles.sessaoInfo}>
                <p className={styles.sessaoNome}>{funcionario.nome}</p>
                <p className={styles.dica}>{funcionario.email}</p>
              </div>

              <div className={styles.sessaoControles}>
                <span className={styles.cargoBadge}>Cargo: {funcionario.cargoNome}</span>

                {confirmandoReset ? (
                  <div className={styles.acoes}>
                    <button
                      type="button"
                      className={styles.botaoPerigo}
                      onClick={restaurarPadrao}
                    >
                      Confirmar restauração
                    </button>
                    <button
                      type="button"
                      className={styles.botaoSecundario}
                      onClick={() => setConfirmandoReset(false)}
                    >
                      Cancelar
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    className={styles.botaoSecundario}
                    onClick={() => setConfirmandoReset(true)}
                  >
                    Restaurar dados iniciais
                  </button>
                )}

                <button
                  type="button"
                  className={styles.botaoSecundario}
                  onClick={aoSair}
                >
                  Sair do painel
                </button>
              </div>
            </section>

            <div className={styles.abas} role="tablist" aria-label="Seções do painel">
              {ABAS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`tab-${item.id}`}
                  aria-selected={aba === item.id}
                  aria-controls={`painel-${item.id}`}
                  className={`${styles.aba} ${aba === item.id ? styles.abaAtiva : ''}`}
                  onClick={() => {
                    setAba(item.id)
                    setErro('')
                    setMsg('')
                  }}
                >
                  {item.rotulo}
                </button>
              ))}
            </div>

            <div
              role="tabpanel"
              id={`painel-${aba}`}
              aria-labelledby={`tab-${aba}`}
              className={styles.conteudoAba}
            >
              {aba === 'postagens' && <AbaPostagens funcionario={funcionario} />}
              {aba === 'equipe' && <AbaEquipe funcionario={funcionario} />}
              {aba === 'fornecedores' && <AbaFornecedores funcionario={funcionario} />}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
