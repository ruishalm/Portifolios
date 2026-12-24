import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { firebaseConfigurado } from '../lib/firebase.js'
import {
  observarSessao, entrar, sair, esqueciSenha, concluirPrimeiroAcesso,
  temPermissao,
} from '../lib/painel.js'
import AbaPostagens from '../components/painel/AbaPostagens.jsx'
import AbaEquipe from '../components/painel/AbaEquipe.jsx'
import AbaFornecedores from '../components/painel/AbaFornecedores.jsx'
import comum from '../components/painel/comum.module.css'
import styles from './Admin.module.css'

// Painel do funcionário (/admin, também /painel): Postagens, Equipe e
// Fornecedores. Login só por e-mail e senha, sem botão de entrar com
// Google (o provedor Google continua ativo no Firebase, só não aparece
// aqui — painel de loja é e-mail e senha). Conta nova entra com senha
// provisória e troca no primeiro acesso antes de ver o painel.
const ABAS = [
  { id: 'postagens', rotulo: 'Postagens' },
  { id: 'equipe', rotulo: 'Equipe' },
  { id: 'fornecedores', rotulo: 'Fornecedores' },
]

export default function Admin() {
  const [sessao, setSessao] = useState({ estado: 'carregando', funcionario: null })
  const [aba, setAba] = useState('postagens')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [senhaAtual, setSenhaAtual] = useState('')
  const [novaSenha, setNovaSenha] = useState('')
  const [confirmaSenha, setConfirmaSenha] = useState('')
  const [temaClaro, setTemaClaro] = useState(() =>
    localStorage.getItem('painel-tema') === 'claro')
  const [msg, setMsg] = useState('')
  const [erro, setErro] = useState('')

  useEffect(() => observarSessao(setSessao), [])
  useEffect(() => {
    localStorage.setItem('painel-tema', temaClaro ? 'claro' : 'escuro')
  }, [temaClaro])

  const funcionario = sessao.funcionario
  const abasVisiveis = ABAS.filter((a) =>
    a.id !== 'equipe' || temPermissao(funcionario, 'gerenciarEquipe'))

  async function entrarPainel(e) {
    e.preventDefault(); setErro(''); setMsg('')
    try {
      const f = await entrar(email, senha)
      setSessao({ estado: 'dentro', funcionario: f })
      setSenha('')
    } catch (err) {
      setErro(firebaseConfigurado
        ? 'E-mail ou senha não conferem.'
        : err.message)
    }
  }

  async function sairPainel() {
    await sair()
    setSessao({ estado: 'fora', funcionario: null })
    setAba('postagens')
  }

  async function recuperarSenha() {
    setErro(''); setMsg('')
    if (!email.trim()) { setErro('Preencha o e-mail primeiro.'); return }
    try {
      await esqueciSenha(email)
      setMsg('Se esse e-mail tiver conta, o link de troca de senha foi enviado.')
    } catch (err) { setErro(err.message || 'Não deu para enviar o link.') }
  }

  async function trocarSenha(e) {
    e.preventDefault(); setErro(''); setMsg('')
    if (novaSenha.length < 6) { setErro('A nova senha precisa de pelo menos 6 caracteres.'); return }
    if (novaSenha !== confirmaSenha) { setErro('As senhas novas não batem.'); return }
    if (novaSenha === senhaAtual) { setErro('A nova senha tem que ser diferente da provisória.'); return }
    try {
      const f = await concluirPrimeiroAcesso(funcionario, senhaAtual, novaSenha)
      setSessao({ estado: 'dentro', funcionario: f })
      setSenhaAtual(''); setNovaSenha(''); setConfirmaSenha('')
      setMsg('Senha trocada. Bem-vindo ao painel.')
    } catch (err) {
      setErro(err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential'
        ? 'A senha provisória não confere.'
        : err.message || 'Não deu para trocar a senha.')
    }
  }

  return (
    <main id="conteudo" className={`${styles.pagina} ${temaClaro ? styles.claro : ''}`}>
      <div className={styles.miolo}>
        <div className={styles.topo}>
          <Link className={styles.voltar} to="/">← Voltar ao site</Link>
          <button className={styles.tema} onClick={() => setTemaClaro(!temaClaro)}
            aria-pressed={temaClaro}>
            {temaClaro ? 'Tema escuro' : 'Tema claro'}</button>
        </div>
        <p className={styles.marca}>Nosso lar</p>
        <h1 className={styles.titulo}>Painel do funcionário</h1>
        <hr className={styles.linha} />

        {!firebaseConfigurado && (
          <p className={styles.aviso} role="note">Modo demonstração: o Firebase ainda não foi
            ligado, então os dados ficam neste navegador. Entre como
            gerencia@gerencia.com ou atendente@gerencia.com, senha qualquer.</p>)}
        {erro && <p className={styles.erro} role="alert">{erro}</p>}
        {msg && <p className={styles.ok} role="status">{msg}</p>}

        {sessao.estado === 'carregando' && (
          <div className={comum.skeleton} aria-label="Carregando painel" />)}

        {(sessao.estado === 'fora' || sessao.estado === 'sem-acesso') && (
          <>
            {sessao.estado === 'sem-acesso' && (
              <p className={styles.erro} role="alert">
                Essa conta não tem acesso a este painel. Fale com a gerência.</p>)}
            <form className={comum.form} onSubmit={entrarPainel}>
              <label>E-mail
                <input type="email" required autoComplete="username" value={email}
                  onChange={(e) => setEmail(e.target.value)} /></label>
              <label>Senha
                <input type="password" required autoComplete="current-password" value={senha}
                  onChange={(e) => setSenha(e.target.value)} /></label>
              <button className={comum.botao} type="submit">Entrar</button>
              <button className={styles.esqueci} type="button" onClick={recuperarSenha}>
                Esqueci minha senha</button>
            </form>
          </>
        )}

        {sessao.estado === 'dentro' && funcionario?.primeiroAcesso && (
          <form className={comum.form} onSubmit={trocarSenha}>
            <h2 className={comum.tituloSecao}>Primeiro acesso</h2>
            <p>Olá, {funcionario.nome || funcionario.email}. Troque a senha
              provisória por uma sua para liberar o painel.</p>
            <label>Senha provisória
              <input type="password" required autoComplete="current-password"
                value={senhaAtual} onChange={(e) => setSenhaAtual(e.target.value)} /></label>
            <label>Nova senha
              <input type="password" required minLength={6} autoComplete="new-password"
                value={novaSenha} onChange={(e) => setNovaSenha(e.target.value)} /></label>
            <label>Repita a nova senha
              <input type="password" required minLength={6} autoComplete="new-password"
                value={confirmaSenha} onChange={(e) => setConfirmaSenha(e.target.value)} /></label>
            <button className={comum.botao} type="submit">Trocar senha e entrar</button>
            <button className={styles.esqueci} type="button" onClick={sairPainel}>Sair</button>
          </form>
        )}

        {sessao.estado === 'dentro' && funcionario && !funcionario.primeiroAcesso && (
          <>
            <div className={styles.quem}>
              <div>
                <strong>{funcionario.nome || funcionario.email}</strong>
                <span>{funcionario.cargoNome || 'Funcionário'} · {funcionario.email}</span>
              </div>
              <button className={styles.sair} onClick={sairPainel}>Sair</button>
            </div>

            <div className={styles.abas} role="tablist" aria-label="Áreas do painel">
              {abasVisiveis.map((a) => (
                <button key={a.id} role="tab" aria-selected={aba === a.id}
                  className={`${styles.aba} ${aba === a.id ? styles.abaAtiva : ''}`}
                  onClick={() => setAba(a.id)}>{a.rotulo}</button>
              ))}
            </div>

            <section role="tabpanel">
              {aba === 'postagens' && <AbaPostagens funcionario={funcionario} />}
              {aba === 'equipe' && temPermissao(funcionario, 'gerenciarEquipe') &&
                <AbaEquipe funcionario={funcionario} />}
              {aba === 'fornecedores' && <AbaFornecedores funcionario={funcionario} />}
            </section>
          </>
        )}
      </div>
    </main>
  )
}
