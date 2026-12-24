import { useEffect, useMemo, useState } from 'react'
import {
  listarFornecedores, salvarFornecedor, apagarFornecedor, temPermissao,
} from '../../lib/painel.js'
import comum from './comum.module.css'
import styles from './AbaFornecedores.module.css'

const soDigitos = (t) => (t || '').replace(/\D/g, '')

// Telefones úteis da loja. Todo funcionário vê a lista; ligar e chamar no
// WhatsApp pede a permissão contatarClientes, editar a lista pede
// editarFornecedores.
export default function AbaFornecedores({ funcionario }) {
  const podeEditar = temPermissao(funcionario, 'editarFornecedores')
  const podeContatar = temPermissao(funcionario, 'contatarClientes')
  const [lista, setLista] = useState(null)
  const [busca, setBusca] = useState('')
  const [editando, setEditando] = useState(null)
  const [form, setForm] = useState({ nome: '', ramo: '', telefone: '', observacao: '' })
  const [confirmando, setConfirmando] = useState('')
  const [msg, setMsg] = useState('')
  const [erro, setErro] = useState('')

  async function carregar() {
    try { setLista(await listarFornecedores()) }
    catch { setErro('Não deu para carregar os fornecedores.'); setLista([]) }
  }
  useEffect(() => { carregar() }, [])

  const filtrados = useMemo(() => {
    if (!lista) return []
    const termo = busca.trim().toLowerCase()
    if (!termo) return lista
    return lista.filter((f) =>
      [f.nome, f.ramo, f.telefone].join(' ').toLowerCase().includes(termo))
  }, [lista, busca])

  async function salvar(e) {
    e.preventDefault(); setErro(''); setMsg('')
    try {
      await salvarFornecedor({ id: editando || undefined, ...form })
      setMsg(editando ? 'Fornecedor atualizado.' : 'Fornecedor adicionado.')
      setForm({ nome: '', ramo: '', telefone: '', observacao: '' })
      setEditando(null)
      await carregar()
    } catch { setErro('Não deu para salvar. Seu cargo permite editar fornecedores?') }
  }

  async function apagar(f) {
    setErro(''); setMsg('')
    try {
      await apagarFornecedor(f.id)
      setMsg(`Fornecedor "${f.nome}" removido.`)
      setConfirmando('')
      await carregar()
    } catch { setErro('Não deu para remover.') }
  }

  return (
    <div>
      <h2 className={comum.tituloSecao}>Fornecedores e telefones úteis</h2>
      {erro && <p className={comum.erro} role="alert">{erro}</p>}
      {msg && <p className={comum.ok} role="status">{msg}</p>}

      <label className={`${comum.form} ${styles.busca}`}>Buscar
        <input type="search" value={busca} onChange={(e) => setBusca(e.target.value)}
          placeholder="Nome, ramo ou telefone" /></label>

      {lista === null ? (
        <ul className={comum.lista} aria-label="Carregando fornecedores">
          <li className={comum.skeleton} /><li className={comum.skeleton} />
        </ul>
      ) : filtrados.length === 0 ? (
        <p className={comum.vazio}>
          {lista.length === 0
            ? 'Nenhum fornecedor cadastrado ainda.'
            : 'Nada encontrado para essa busca.'}</p>
      ) : (
        <ul className={comum.lista}>
          {filtrados.map((f) => (
            <li key={f.id} className={`${comum.cartao} ${styles.fornecedor}`}>
              <h3>{f.nome}</h3>
              {f.ramo && <p className={styles.meta}>{f.ramo}</p>}
              <p className={styles.telefone}>{f.telefone}</p>
              {f.observacao && <p>{f.observacao}</p>}
              <div className={comum.acoes}>
                {podeContatar && (
                  <>
                    <a className={comum.botaoSecundario} href={`tel:+55${soDigitos(f.telefone)}`}>Ligar</a>
                    <a className={comum.botaoSecundario} target="_blank" rel="noreferrer"
                      href={`https://wa.me/55${soDigitos(f.telefone)}`}>WhatsApp</a>
                  </>
                )}
                {podeEditar && (
                  <>
                    <button className={comum.botaoSecundario} onClick={() => {
                      setEditando(f.id)
                      setForm({ nome: f.nome, ramo: f.ramo || '',
                        telefone: f.telefone, observacao: f.observacao || '' })
                    }}>Editar</button>
                    {confirmando === f.id ? (
                      <button className={comum.botaoPerigo} onClick={() => apagar(f)}>
                        Confirmar remover</button>
                    ) : (
                      <button className={comum.botaoPerigo}
                        onClick={() => setConfirmando(f.id)}>Remover</button>
                    )}
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      {podeEditar && (
        <form className={comum.form} style={{ marginTop: '2rem' }} onSubmit={salvar}>
          <h3 className={comum.tituloSecao}>
            {editando ? 'Editar fornecedor' : 'Adicionar fornecedor'}</h3>
          <label>Nome
            <input required value={form.nome}
              onChange={(e) => setForm({ ...form, nome: e.target.value })}
              placeholder="Ex.: Madeireira do bairro" /></label>
          <label>Ramo
            <input value={form.ramo}
              onChange={(e) => setForm({ ...form, ramo: e.target.value })}
              placeholder="Ex.: MDF, ferragem, vidro, montagem" /></label>
          <label>Telefone
            <input required type="tel" value={form.telefone}
              onChange={(e) => setForm({ ...form, telefone: e.target.value })}
              placeholder="(11) 90000-0000" /></label>
          <label>Observação
            <input value={form.observacao}
              onChange={(e) => setForm({ ...form, observacao: e.target.value })}
              placeholder="Ex.: entrega em 2 dias, falar com o Carlos" /></label>
          <div className={comum.acoes}>
            <button className={comum.botao} type="submit">
              {editando ? 'Salvar alterações' : 'Adicionar'}</button>
            {editando && (
              <button className={comum.botaoSecundario} type="button" onClick={() => {
                setEditando(null)
                setForm({ nome: '', ramo: '', telefone: '', observacao: '' })
              }}>Cancelar edição</button>
            )}
          </div>
        </form>
      )}
    </div>
  )
}
