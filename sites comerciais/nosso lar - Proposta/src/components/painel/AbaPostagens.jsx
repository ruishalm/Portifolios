import { useEffect, useState } from 'react'
import { listarProjetos, publicarProjeto, apagarProjeto } from '../../lib/projetos.js'
import { temPermissao } from '../../lib/painel.js'
import { ambientes } from '../../data/site.js'
import comum from './comum.module.css'
import styles from './AbaPostagens.module.css'

// Postagens da galeria: publicar com prévia da foto, descrição e destaque;
// apagar só com a permissão apagarPostagens.
export default function AbaPostagens({ funcionario }) {
  const podeCriar = temPermissao(funcionario, 'criarPostagens')
  const podeApagar = temPermissao(funcionario, 'apagarPostagens')
  const [posts, setPosts] = useState(null)
  const [titulo, setTitulo] = useState('')
  const [ambiente, setAmbiente] = useState(ambientes[0])
  const [descricao, setDescricao] = useState('')
  const [destaque, setDestaque] = useState(false)
  const [arquivo, setArquivo] = useState(null)
  const [previa, setPrevia] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [confirmando, setConfirmando] = useState('')
  const [msg, setMsg] = useState('')
  const [erro, setErro] = useState('')

  async function carregar() {
    try { setPosts(await listarProjetos()) }
    catch { setErro('Não deu para carregar as postagens.'); setPosts([]) }
  }
  useEffect(() => { carregar() }, [])
  useEffect(() => () => { if (previa) URL.revokeObjectURL(previa) }, [previa])

  function escolherFoto(e) {
    const f = e.target.files[0] || null
    setArquivo(f)
    setPrevia(f ? URL.createObjectURL(f) : '')
  }

  async function publicar(e) {
    e.preventDefault(); setErro(''); setMsg('')
    if (!arquivo) { setErro('Escolha uma foto.'); return }
    setEnviando(true)
    try {
      await publicarProjeto({ titulo, ambiente, descricao, destaque, arquivo,
        autor: funcionario.nome || funcionario.email })
      setMsg('Projeto publicado. Já aparece na galeria da página inicial.')
      setTitulo(''); setDescricao(''); setDestaque(false); setArquivo(null); setPrevia('')
      e.target.reset()
      await carregar()
    } catch (err) {
      setErro(err.code === 'permission-denied' || err.code === 'storage/unauthorized'
        ? 'Seu cargo não permite publicar postagens.'
        : err.message || 'Não deu para publicar agora.')
    } finally { setEnviando(false) }
  }

  async function apagar(post) {
    setErro(''); setMsg('')
    try {
      await apagarProjeto(post)
      setMsg(`Postagem "${post.titulo}" apagada.`)
      setConfirmando('')
      await carregar()
    } catch {
      setErro('Não deu para apagar. Seu cargo permite apagar postagens?')
    }
  }

  return (
    <div>
      {erro && <p className={comum.erro} role="alert">{erro}</p>}
      {msg && <p className={comum.ok} role="status">{msg}</p>}

      {podeCriar ? (
        <form className={comum.form} onSubmit={publicar}>
          <h2 className={comum.tituloSecao}>Postar projeto entregue</h2>
          <label>Título
            <input required maxLength={120} value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              placeholder="Ex.: Cozinha modulada branca" /></label>
          <label>Ambiente
            <select value={ambiente} onChange={(e) => setAmbiente(e.target.value)}>
              {ambientes.map((a) => <option key={a}>{a}</option>)}
            </select></label>
          <label>Descrição
            <textarea value={descricao} maxLength={400}
              onChange={(e) => setDescricao(e.target.value)}
              placeholder="O que foi entregue, material, bairro. Sem preço: valor é no orçamento." /></label>
          <label>Foto
            <input type="file" accept="image/*" required onChange={escolherFoto} /></label>
          {previa && <img className={styles.previa} src={previa} alt="Prévia da foto escolhida" />}
          <label className={comum.check}>
            <input type="checkbox" checked={destaque}
              onChange={(e) => setDestaque(e.target.checked)} />
            <span>Destaque na galeria</span></label>
          <button className={comum.botao} type="submit" disabled={enviando}>
            {enviando ? 'Publicando...' : 'Publicar na galeria'}</button>
        </form>
      ) : (
        <p className={comum.vazio}>Seu cargo não publica postagens. Fale com a gerência se precisar.</p>
      )}

      <h2 className={comum.tituloSecao} style={{ marginTop: '2.2rem' }}>Publicadas</h2>
      {posts === null ? (
        <div className={styles.grade} aria-label="Carregando postagens">
          <div className={comum.skeleton} /><div className={comum.skeleton} />
        </div>
      ) : posts.length === 0 ? (
        <p className={comum.vazio}>Nenhuma postagem ainda. A primeira foto de projeto entregue entra aqui.</p>
      ) : (
        <ul className={styles.grade}>
          {posts.map((p) => (
            <li key={p.id} className={`${comum.cartao} ${styles.post}`}>
              <img src={p.foto} alt={p.titulo} loading="lazy" />
              <h3>{p.titulo}</h3>
              <p className={styles.meta}>{p.ambiente}{p.autor ? ` · por ${p.autor}` : ''}</p>
              {p.descricao && <p>{p.descricao}</p>}
              {p.destaque && <div className={comum.selos}><span className={comum.selo}>Destaque</span></div>}
              {podeApagar && (
                <div className={comum.acoes}>
                  {confirmando === p.id ? (
                    <>
                      <button className={comum.botaoPerigo} onClick={() => apagar(p)}>
                        Confirmar apagar</button>
                      <button className={comum.botaoSecundario}
                        onClick={() => setConfirmando('')}>Cancelar</button>
                    </>
                  ) : (
                    <button className={comum.botaoPerigo}
                      onClick={() => setConfirmando(p.id)}>Apagar</button>
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
