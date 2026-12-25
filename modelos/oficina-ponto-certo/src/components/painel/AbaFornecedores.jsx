import { useEffect, useMemo, useRef, useState } from 'react'
import {
  apagarFornecedor,
  listarFornecedores,
  salvarFornecedor,
  temPermissao,
} from '../../lib/store.js'
import { IconAlert, IconCheckCircle, IconInfo, IconPhone } from '../Icons.jsx'
import comum from './comum.module.css'
import styles from './AbaFornecedores.module.css'

const soDigitos = (texto) => (texto || '').replace(/\D/g, '')

export default function AbaFornecedores({ funcionario }) {
  const podeEditar = temPermissao(funcionario, 'editarFornecedores')
  const podeContatar = temPermissao(funcionario, 'contatarClientes')

  const [lista, setLista] = useState(null)
  const [erroCarga, setErroCarga] = useState('')
  const [busca, setBusca] = useState('')
  const [editando, setEditando] = useState(null)
  const [form, setForm] = useState({
    nome: '',
    ramo: '',
    telefone: '',
    observacao: '',
  })
  const [confirmando, setConfirmando] = useState('')
  const [msg, setMsg] = useState('')
  const [erro, setErro] = useState('')
  const [wppDemo, setWppDemo] = useState({ aberto: false, nome: '' })
  const origemWppRef = useRef(null)
  const fecharWppRef = useRef(null)

  useEffect(() => {
    if (!wppDemo.aberto) return undefined
    window.requestAnimationFrame(() => {
      fecharWppRef.current?.focus()
    })
    const aoTeclar = (e) => {
      if (e.key === 'Escape') {
        setWppDemo({ aberto: false, nome: '' })
        window.requestAnimationFrame(() => origemWppRef.current?.focus())
      }
    }
    window.addEventListener('keydown', aoTeclar)
    return () => window.removeEventListener('keydown', aoTeclar)
  }, [wppDemo.aberto])

  function fecharModalWpp() {
    setWppDemo({ aberto: false, nome: '' })
    window.requestAnimationFrame(() => origemWppRef.current?.focus())
  }

  async function carregar() {
    setErroCarga('')
    setLista(null)
    try {
      const dados = await listarFornecedores()
      setLista(dados)
    } catch (err) {
      setErroCarga(err.message || 'Não foi possível carregar os fornecedores.')
      setLista([])
    }
  }

  useEffect(() => {
    carregar()
  }, [])

  const filtrados = useMemo(() => {
    if (!lista) return []
    const termo = busca.trim().toLowerCase()
    if (!termo) return lista
    return lista.filter((f) =>
      [f.nome, f.ramo, f.telefone, f.observacao].join(' ').toLowerCase().includes(termo)
    )
  }, [lista, busca])

  async function salvar(e) {
    e.preventDefault()
    setErro('')
    setMsg('')
    try {
      await salvarFornecedor({
        id: editando || undefined,
        ...form,
        ator: funcionario,
      })
      setMsg(editando ? 'Fornecedor atualizado.' : 'Fornecedor adicionado à lista.')
      setForm({ nome: '', ramo: '', telefone: '', observacao: '' })
      setEditando(null)
      await carregar()
    } catch (err) {
      setErro(err.message || 'Não foi possível salvar o fornecedor.')
    }
  }

  async function excluir(fornecedor) {
    setErro('')
    setMsg('')
    try {
      await apagarFornecedor(fornecedor.id, funcionario)
      setMsg(`Fornecedor "${fornecedor.nome}" removido.`)
      setConfirmando('')
      await carregar()
    } catch (err) {
      setErro(err.message || 'Não foi possível remover o fornecedor.')
    }
  }

  return (
    <div className={styles.wrap}>
      <div>
        <h2 className={comum.tituloSecao}>Fornecedores de autopeças e telefones úteis</h2>
        <p className={comum.dica}>
          Contatos rápidos da oficina para cotação de peças, lubrificantes e componentes
          elétricos.
        </p>
      </div>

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

      <div className={styles.buscaBox}>
        <label className={comum.campo}>
          Filtrar fornecedores
          <input
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Busque por nome, linha de peças ou telefone"
          />
        </label>
      </div>

      {lista === null ? (
        <ul className={comum.lista} aria-label="Carregando fornecedores">
          <li className={comum.skeleton} />
          <li className={comum.skeleton} />
        </ul>
      ) : erroCarga ? (
        <div className={comum.erro} role="alert">
          <IconAlert size={18} />
          <div>
            <p>{erroCarga}</p>
            <button type="button" className={comum.botaoSecundario} onClick={carregar}>
              Tentar novamente
            </button>
          </div>
        </div>
      ) : filtrados.length === 0 ? (
        <p className={comum.vazio}>
          {lista.length === 0
            ? 'Nenhum fornecedor cadastrado até o momento.'
            : 'Nenhum fornecedor corresponde ao termo buscado.'}
        </p>
      ) : (
        <ul className={styles.grade}>
          {filtrados.map((f) => (
            <li key={f.id} className={comum.cartao}>
              <div className={styles.topo}>
                <h3 className={styles.nome}>{f.nome}</h3>
                {f.ramo && <span className={comum.selo}>{f.ramo}</span>}
              </div>

              <p className={styles.telefone}>
                <IconPhone size={16} />
                <span>{f.telefone}</span>
              </p>

              {f.observacao && <p className={comum.dica}>{f.observacao}</p>}

              <div className={comum.acoes}>
                {podeContatar && (
                  <>
                    <a
                      className={comum.botaoSecundario}
                      href={`tel:+55${soDigitos(f.telefone)}`}
                    >
                      Ligar
                    </a>
                    <button
                      type="button"
                      className={comum.botaoSecundario}
                      onClick={(e) => {
                        origemWppRef.current = e.currentTarget
                        setWppDemo({ aberto: true, nome: f.nome })
                      }}
                    >
                      WhatsApp
                    </button>
                  </>
                )}

                {podeEditar && (
                  <>
                    <button
                      type="button"
                      className={comum.botaoSecundario}
                      onClick={() => {
                        setEditando(f.id)
                        setForm({
                          nome: f.nome,
                          ramo: f.ramo || '',
                          telefone: f.telefone,
                          observacao: f.observacao || '',
                        })
                      }}
                    >
                      Editar
                    </button>

                    {confirmando === f.id ? (
                      <>
                        <button
                          type="button"
                          className={comum.botaoPerigo}
                          onClick={() => excluir(f)}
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
                        onClick={() => setConfirmando(f.id)}
                      >
                        Remover
                      </button>
                    )}
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      {podeEditar ? (
        <form className={comum.form} onSubmit={salvar}>
          <h3 className={comum.subtituloSecao}>
            {editando ? 'Editar fornecedor' : 'Adicionar fornecedor'}
          </h3>

          <div className={styles.gradeCampos}>
            <label className={comum.campo}>
              Nome da distribuidora
              <input
                type="text"
                required
                value={form.nome}
                onChange={(e) => setForm({ ...form, nome: e.target.value })}
                placeholder="Exemplo: Auto Peças Sul"
              />
            </label>

            <label className={comum.campo}>
              Especialidade
              <input
                type="text"
                value={form.ramo}
                onChange={(e) => setForm({ ...form, ramo: e.target.value })}
                placeholder="Exemplo: Freios e embreagens"
              />
            </label>
          </div>

          <div className={styles.gradeCampos}>
            <label className={comum.campo}>
              Telefone útil
              <input
                type="tel"
                required
                value={form.telefone}
                onChange={(e) => setForm({ ...form, telefone: e.target.value })}
                placeholder="(00) 91234-5678"
              />
            </label>

            <label className={comum.campo}>
              Observação de entrega
              <input
                type="text"
                value={form.observacao}
                onChange={(e) => setForm({ ...form, observacao: e.target.value })}
                placeholder="Prazo médio ou contato de balcão"
              />
            </label>
          </div>

          <div className={comum.acoes}>
            <button type="submit" className={comum.botao}>
              {editando ? 'Salvar alterações' : 'Adicionar fornecedor'}
            </button>
            {editando && (
              <button
                type="button"
                className={comum.botaoSecundario}
                onClick={() => {
                  setEditando(null)
                  setForm({ nome: '', ramo: '', telefone: '', observacao: '' })
                }}
              >
                Cancelar edição
              </button>
            )}
          </div>
        </form>
      ) : (
        <div className={comum.aviso} role="note">
          <IconInfo size={18} />
          <span>
            Seu cargo visualiza os telefones úteis. Alterações cadastrais exigem permissão
            para editar fornecedores.
          </span>
        </div>
      )}

      {wppDemo.aberto && (
        <div
          className={styles.wppOverlay}
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) fecharModalWpp()
          }}
        >
          <div
            className={styles.wppDialog}
            role="dialog"
            aria-modal="true"
            aria-labelledby="wpp-demo-oficina-titulo"
          >
            <p className={styles.wppSelo}>Botão de demonstração</p>
            <h3 id="wpp-demo-oficina-titulo" className={styles.wppTitulo}>
              Esse botão conecta o seu cliente direto ao seu WhatsApp.
            </h3>
            {wppDemo.nome && (
              <p className={comum.dica}>Fornecedor selecionado: {wppDemo.nome}</p>
            )}
            <div className={styles.wppAcoes}>
              <button
                ref={fecharWppRef}
                type="button"
                className={comum.botao}
                onClick={fecharModalWpp}
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
