import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { firebaseConfigurado, getFirebase } from '../lib/firebase.js'
import { publicarProjeto } from '../lib/projetos.js'
import { ambientes } from '../data/site.js'
import styles from './Admin.module.css'

// Área da loja: login + postar foto de projeto.
// Login só por e-mail e senha, sem botão de entrar com Google
// (o provedor Google continua ativo no Firebase, só não aparece aqui).
// Sem Firebase configurado é demonstração visual (ver README) — não é login de verdade.
export default function Admin() {
  const [logado, setLogado] = useState(false)
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [titulo, setTitulo] = useState('')
  const [ambiente, setAmbiente] = useState(ambientes[0])
  const [arquivo, setArquivo] = useState(null)
  const [msg, setMsg] = useState('')
  const [erro, setErro] = useState('')

  // Com Firebase ligado, recarregar a página mantém o login.
  useEffect(() => {
    if (!firebaseConfigurado) return
    let cancelar = () => {}
    getFirebase().then(({ auth, authMod }) => {
      cancelar = authMod.onAuthStateChanged(auth, (u) => setLogado(Boolean(u)))
    })
    return () => cancelar()
  }, [])

  async function sair() {
    if (firebaseConfigurado) {
      const { auth, authMod } = await getFirebase()
      await authMod.signOut(auth)
    }
    setLogado(false)
  }

  async function entrar(e) {
    e.preventDefault(); setErro('')
    if (!firebaseConfigurado) { setLogado(true); return }
    try {
      const { auth, authMod } = await getFirebase()
      await authMod.signInWithEmailAndPassword(auth, email, senha)
      setLogado(true)
    } catch { setErro('E-mail ou senha não conferem.') }
  }
  async function publicar(e) {
    e.preventDefault(); setErro(''); setMsg('')
    if (!arquivo) { setErro('Escolha uma foto.'); return }
    try {
      await publicarProjeto({ titulo, ambiente, arquivo })
      setMsg('Projeto publicado! Já aparece na galeria da página inicial.')
      setTitulo(''); setArquivo(null); e.target.reset()
    } catch (err) {
      setErro(err.code === 'permission-denied' || err.code === 'storage/unauthorized'
        ? 'Este login não tem permissão neste site. Confira a allowlist/claim do site (README da raiz).'
        : err.message || 'Não deu para publicar agora.')
    }
  }
  return (
    <main id="conteudo" className={styles.pagina}>
      <p><Link className={styles.voltar} to="/">← Voltar ao site</Link></p>
      <h1 className={styles.titulo}>Área da loja</h1>
      {!firebaseConfigurado && (
        <p className={styles.aviso} role="note">Modo demonstração: o Firebase ainda não foi
          ligado, então o login é só visual e as fotos ficam neste navegador.
          Para valer, seguir o passo a passo do README.</p>)}
      {erro && <p className={styles.erro} role="alert">{erro}</p>}
      {msg && <p className={styles.ok} role="status">{msg}</p>}
      {!logado ? (
        <form className={styles.form} onSubmit={entrar}>
          <label>E-mail<input type="email" required autoComplete="username"
            value={email} onChange={(e) => setEmail(e.target.value)} /></label>
          <label>Senha<input type="password" required autoComplete="current-password"
            value={senha} onChange={(e) => setSenha(e.target.value)} /></label>
          <button type="submit">Entrar</button>
        </form>
      ) : (
        <form className={styles.form} onSubmit={publicar}>
          <h2>Postar projeto entregue</h2>
          <p><button type="button" onClick={sair}>Sair</button></p>
          <label>Título<input required value={titulo}
            onChange={(e) => setTitulo(e.target.value)} placeholder="Ex.: Cozinha modulada branca" /></label>
          <label>Ambiente
            <select value={ambiente} onChange={(e) => setAmbiente(e.target.value)}>
              {ambientes.map((a) => <option key={a}>{a}</option>)}
            </select></label>
          <label>Foto<input type="file" accept="image/*" required
            onChange={(e) => setArquivo(e.target.files[0])} /></label>
          <button type="submit">Publicar na galeria</button>
        </form>
      )}
    </main>
  )
}
