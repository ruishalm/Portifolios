import { useEffect, useState } from 'react'
import { categoriasPostagem } from '../../data/site.js'
import {
  apagarPostagem,
  criarPostagem,
  listarPostagens,
  temPermissao,
} from '../../lib/store.js'
import { IconAlert, IconCheckCircle, IconInfo } from '../Icons.jsx'
import comum from './comum.module.css'
import styles from './AbaPostagens.module.css'

export default function AbaPostagens({ funcionario }) {
  const podeCriar = temPermissao(funcionario, 'criarPostagens')
  const podeApagar = temPermissao(funcionario, 'apagarPostagens')

  const [posts, setPosts] = useState(null)
  const [erroCarga, setErroCarga] = useState('')
  const [titulo, setTitulo] = useState('')
  const [categoria, setCategoria] = useState(categoriasPostagem[0])
  const [resumo, setResumo] = useState('')
  const [destaque, setDestaque] = useState(false)
  const [enviando, setEnviando] = useState(false)
  const [confirmando, setConfirmando] = useState('')
  const [msg, setMsg] = useState('')
  const [erro, setErro] = useState('')

  async function carregar() {
    setErroCarga('')
    setPosts(null)
    try {
      const lista = await listarPostagens()
      setPosts(lista)
    } catch (err) {
      setErroCarga(err.message || 'Não foi possível carregar as postagens.')
      setPosts([])
    }
  }

  useEffect(() => {
    carregar()
  }, [])

  async function publicar(e) {
    e.preventDefault()
    setErro('')
    setMsg('')
    setEnviando(true)
    try {
      await criarPostagem({
        titulo,
        categoria,
        resumo,
        destaque,
        ator: funcionario,
      })
      setMsg('Postagem publicada. Ela já aparece na página inicial da oficina.')
      setTitulo('')
      setResumo('')
      setDestaque(false)
      await carregar()
    } catch (err) {
      setErro(err.message || 'Não foi possível publicar agora.')
    } finally {
      setEnviando(false)
    }
  }

  async function excluir(post) {
    setErro('')
    setMsg('')
    try {
      await apagarPostagem(post.id, funcionario)
      setMsg(`Postagem "${post.titulo}" removida.`)
      setConfirmando('')
      await carregar()
    } catch (err) {
      setErro(err.message || 'Não foi possível remover a postagem.')
    }
  }

  return (
    <div className={styles.wrap}>
      {erro && (
        <div className={comum.erro} role="alert">
          <IconAlert size={18} />
          <span>{erro}</span>
        </div>
      )}

      {msg && (
        <div className={comum.ok} role="status">
          <IconCheckCircle size={18} />
          <span>{msg}</span>
        </div>
      )}

      {podeCriar ? (
        <form className={comum.form} onSubmit={publicar}>
          <h2 className={comum.tituloSecao}>Publicar aviso ou promoção</h2>

          <label className={comum.campo}>
            Título
            <input
              type="text"
              required
              maxLength={120}
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              placeholder="Exemplo: Alinhamento técnico com desconto em janeiro"
            />
          </label>

          <label className={comum.campo}>
            Categoria
            <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
              {categoriasPostagem.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </label>

          <label className={comum.campo}>
            Resumo para o cliente
            <textarea
              required
              maxLength={320}
              value={resumo}
              onChange={(e) => setResumo(e.target.value)}
              placeholder="Descreva condições, prazos ou orientações gerais."
            />
          </label>

          <label className={comum.check}>
            <input
              type="checkbox"
              checked={destaque}
              onChange={(e) => setDestaque(e.target.checked)}
            />
            <span>Destacar no topo da página inicial</span>
          </label>

          <div className={comum.acoes}>
            <button className={comum.botao} type="submit" disabled={enviando}>
              {enviando ? 'Publicando...' : 'Publicar aviso'}
            </button>
          </div>
        </form>
      ) : (
        <div className={comum.aviso} role="note">
          <IconInfo size={18} />
          <span>Seu cargo atual não permite criar postagens.</span>
        </div>
      )}

      <section aria-labelledby="titulo-publicadas">
        <h2 id="titulo-publicadas" className={comum.tituloSecao}>
          Avisos publicados
        </h2>

        {posts === null ? (
          <ul className={styles.grade} aria-label="Carregando postagens">
            <li className={comum.skeleton} />
            <li className={comum.skeleton} />
          </ul>
        ) : erroCarga ? (
          <div className={comum.erro} role="alert">
            <IconAlert size={18} />
            <div className={styles.erroBloco}>
              <p>{erroCarga}</p>
              <button type="button" className={comum.botaoSecundario} onClick={carregar}>
                Tentar novamente
              </button>
            </div>
          </div>
        ) : posts.length === 0 ? (
          <p className={comum.vazio}>
            Nenhuma postagem publicada no momento. Use o formulário acima para criar a
            primeira.
          </p>
        ) : (
          <ul className={styles.grade}>
            {posts.map((post) => (
              <li key={post.id} className={comum.cartao}>
                <div className={comum.selos}>
                  <span className={comum.selo}>{post.categoria}</span>
                  {post.destaque && <span className={comum.seloAlerta}>Destaque</span>}
                </div>

                <h3 className={styles.postTitulo}>{post.titulo}</h3>
                <p className={styles.meta}>
                  Publicado em {post.criadoEm} por {post.autor}
                </p>
                <p className={styles.resumo}>{post.resumo}</p>

                {podeApagar ? (
                  <div className={comum.acoes}>
                    {confirmando === post.id ? (
                      <>
                        <button
                          type="button"
                          className={comum.botaoPerigo}
                          onClick={() => excluir(post)}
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
                        onClick={() => setConfirmando(post.id)}
                      >
                        Apagar
                      </button>
                    )}
                  </div>
                ) : (
                  <p className={comum.dica}>
                    Remoção liberada apenas para cargos com permissão de apagar postagens.
                  </p>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
