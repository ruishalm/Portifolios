import { useCallback, useEffect, useState } from 'react'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import {
  IconAlert,
  IconBan,
  IconCheck,
  IconInfo,
  IconLock,
  IconPhone,
  IconPlus,
  IconRefresh,
  IconShield,
  IconTrash,
  IconUsers,
} from '../components/Icons'
import { PostSkeleton } from '../components/PostSkeleton'
import { StatusBadge } from '../components/StatusBadge'
import {
  POST_CATEGORY_OPTIONS,
  POST_STATUS_OPTIONS,
  createContaFuncionario,
  createFornecedor,
  createPostagem,
  deletePostagem,
  getActiveSession,
  loadStore,
  loginConta,
  logoutConta,
  resetDemoStore,
  saveCargo,
  updateFirstAccessPassword,
  updatePostagemStatus,
} from '../lib/store'
import styles from './Admin.module.css'

const TABS = [
  { id: 'postagens', label: 'Postagens' },
  { id: 'equipe', label: 'Equipe' },
  { id: 'fornecedores', label: 'Fornecedores' },
]

function FeedbackAlert({ feedback }) {
  if (!feedback || !feedback.text) return null

  const toneClass =
    feedback.type === 'error'
      ? styles.alertError
      : feedback.type === 'warning'
        ? styles.alertWarning
        : feedback.type === 'success'
          ? styles.alertSuccess
          : styles.alertInfo

  const Icon =
    feedback.type === 'error'
      ? IconBan
      : feedback.type === 'warning'
        ? IconAlert
        : feedback.type === 'success'
          ? IconCheck
          : IconInfo

  return (
    <div
      className={`${styles.alert} ${toneClass}`}
      role={feedback.type === 'error' ? 'alert' : 'status'}
    >
      <Icon size={18} className={styles.alertIcon} />
      <span>{feedback.text}</span>
    </div>
  )
}

export function Admin({ theme, onToggleTheme, onOpenAbout }) {
  const [panelState, setPanelState] = useState('loading')
  const [storeData, setStoreData] = useState(null)
  const [session, setSession] = useState(null)
  const [loadError, setLoadError] = useState('')

  const [activeTab, setActiveTab] = useState('postagens')

  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [loginFeedback, setLoginFeedback] = useState(null)

  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [firstAccessFeedback, setFirstAccessFeedback] = useState(null)

  const [postTitle, setPostTitle] = useState('')
  const [postCategory, setPostCategory] = useState(POST_CATEGORY_OPTIONS[0])
  const [postStatus, setPostStatus] = useState(POST_STATUS_OPTIONS[0])
  const [postSummary, setPostSummary] = useState('')
  const [postPrice, setPostPrice] = useState('')
  const [postFeedback, setPostFeedback] = useState(null)

  const [cargoEditId, setCargoEditId] = useState(null)
  const [cargoNome, setCargoNome] = useState('')
  const [cargoPlenos, setCargoPlenos] = useState(false)
  const [cargoContatar, setCargoContatar] = useState(true)
  const [cargoCriar, setCargoCriar] = useState(true)
  const [cargoApagar, setCargoApagar] = useState(false)
  const [cargoFeedback, setCargoFeedback] = useState(null)

  const [contaNome, setContaNome] = useState('')
  const [contaEmail, setContaEmail] = useState('')
  const [contaCargoId, setContaCargoId] = useState('')
  const [contaSenhaProv, setContaSenhaProv] = useState('')
  const [contaFeedback, setContaFeedback] = useState(null)

  const [fornNome, setFornNome] = useState('')
  const [fornCategoria, setFornCategoria] = useState('')
  const [fornTelefone, setFornTelefone] = useState('')
  const [fornFeedback, setFornFeedback] = useState(null)

  const syncState = useCallback((withSkeleton = false) => {
    if (withSkeleton) {
      setPanelState('loading')
    }

    const execute = () => {
      const storeResult = loadStore()
      if (!storeResult.ok) {
        setPanelState('error')
        setLoadError(storeResult.error || 'Erro ao carregar o painel.')
        return
      }

      const sessionResult = getActiveSession()
      if (!sessionResult.ok) {
        setPanelState('error')
        setLoadError(sessionResult.error || 'Erro ao verificar sessão.')
        return
      }

      setStoreData(storeResult.data)
      setSession(sessionResult.session)
      setContaCargoId((prev) => {
        if (prev && storeResult.data.cargos.some((c) => c.id === prev)) {
          return prev
        }
        if (storeResult.data.cargos.length === 0) return ''
        const defaultAtendente = storeResult.data.cargos.find((c) => !c.plenosPoderes)
        return (defaultAtendente || storeResult.data.cargos[0]).id
      })
      setLoadError('')
      setPanelState('ready')
    }

    if (withSkeleton) {
      const timer = window.setTimeout(execute, 200)
      return () => window.clearTimeout(timer)
    }

    execute()
    return undefined
  }, [])

  useEffect(() => {
    const cancel = syncState(true)
    return cancel
  }, [syncState])

  const handleLoginSubmit = (event) => {
    event.preventDefault()
    setLoginFeedback(null)

    const result = loginConta(loginEmail, loginPassword)
    if (!result.ok) {
      setLoginFeedback({ type: 'error', text: result.error })
      return
    }

    setLoginPassword('')
    setFirstAccessFeedback(null)
    setPostFeedback(null)
    setCargoFeedback(null)
    setContaFeedback(null)
    setFornFeedback(null)
    setSession(result.session)
    syncState(false)
  }

  const handleQuickFill = (email, password) => {
    setLoginEmail(email)
    setLoginPassword(password)
    setLoginFeedback({
      type: 'info',
      text: `Credenciais preenchidas para ${email}. Clique em Entrar no painel.`,
    })
  }

  const handleLogout = () => {
    const result = logoutConta()
    if (!result.ok) {
      setLoginFeedback({ type: 'error', text: result.error })
      return
    }
    setSession(null)
    setLoginPassword('')
    setLoginFeedback(null)
    setActiveTab('postagens')
  }

  const handleFirstAccessSubmit = (event) => {
    event.preventDefault()
    setFirstAccessFeedback(null)

    const result = updateFirstAccessPassword(newPassword, confirmPassword)
    if (!result.ok) {
      setFirstAccessFeedback({ type: 'error', text: result.error })
      return
    }

    setNewPassword('')
    setConfirmPassword('')
    setSession(result.session)
    syncState(false)
  }

  const handleCreatePost = (event) => {
    event.preventDefault()
    setPostFeedback(null)

    const result = createPostagem({
      titulo: postTitle,
      categoria: postCategory,
      status: postStatus,
      resumo: postSummary,
      preco: postPrice,
    })

    if (!result.ok) {
      setPostFeedback({ type: 'error', text: result.error })
      return
    }

    setStoreData(result.data)
    setPostTitle('')
    setPostSummary('')
    setPostPrice('')
    setPostFeedback({
      type: 'success',
      text: 'Postagem publicada na vitrine com sucesso.',
    })
  }

  const handleStatusChange = (postId, novoStatus) => {
    setPostFeedback(null)
    const result = updatePostagemStatus(postId, novoStatus)
    if (!result.ok) {
      setPostFeedback({ type: 'error', text: result.error })
      return
    }
    setStoreData(result.data)
    setPostFeedback({
      type: 'success',
      text: 'Status da fornada atualizado.',
    })
  }

  const handleDeletePost = (postId) => {
    setPostFeedback(null)
    const result = deletePostagem(postId)
    if (!result.ok) {
      setPostFeedback({ type: 'error', text: result.error })
      return
    }
    setStoreData(result.data)
    setPostFeedback({
      type: 'success',
      text: 'Postagem removida da vitrine.',
    })
  }

  const startEditCargo = (cargo) => {
    setCargoEditId(cargo.id)
    setCargoNome(cargo.nome)
    setCargoPlenos(Boolean(cargo.plenosPoderes))
    setCargoContatar(Boolean(cargo.contatarClientes))
    setCargoCriar(Boolean(cargo.criarPostagens))
    setCargoApagar(Boolean(cargo.apagarPostagens))
    setCargoFeedback(null)
  }

  const resetCargoForm = () => {
    setCargoEditId(null)
    setCargoNome('')
    setCargoPlenos(false)
    setCargoContatar(true)
    setCargoCriar(true)
    setCargoApagar(false)
  }

  const handleSaveCargo = (event) => {
    event.preventDefault()
    setCargoFeedback(null)

    const result = saveCargo({
      id: cargoEditId,
      nome: cargoNome,
      plenosPoderes: cargoPlenos,
      contatarClientes: cargoContatar,
      criarPostagens: cargoCriar,
      apagarPostagens: cargoApagar,
    })

    if (!result.ok) {
      setCargoFeedback({ type: 'error', text: result.error })
      return
    }

    const wasEdit = Boolean(cargoEditId)
    setStoreData(result.data)
    resetCargoForm()
    syncState(false)
    setCargoFeedback({
      type: 'success',
      text: wasEdit ? 'Cargo atualizado com sucesso.' : 'Novo cargo cadastrado.',
    })
  }

  const handleCreateConta = (event) => {
    event.preventDefault()
    setContaFeedback(null)

    const result = createContaFuncionario({
      nome: contaNome,
      email: contaEmail,
      cargoId: contaCargoId,
      senhaProvisoria: contaSenhaProv,
    })

    if (!result.ok) {
      setContaFeedback({ type: 'error', text: result.error })
      return
    }

    setStoreData(result.data)
    setContaNome('')
    setContaEmail('')
    setContaSenhaProv('')
    setContaFeedback({
      type: 'success',
      text: 'Conta criada com senha provisória. No primeiro acesso o sistema exigirá troca de senha.',
    })
  }

  const handleCreateFornecedor = (event) => {
    event.preventDefault()
    setFornFeedback(null)

    const result = createFornecedor({
      nome: fornNome,
      categoria: fornCategoria,
      telefone: fornTelefone,
    })

    if (!result.ok) {
      setFornFeedback({ type: 'error', text: result.error })
      return
    }

    setStoreData(result.data)
    setFornNome('')
    setFornCategoria('')
    setFornTelefone('')
    setFornFeedback({
      type: 'success',
      text: 'Fornecedor cadastrado na lista da padaria.',
    })
  }

  const handleRestoreDemo = () => {
    const restored = resetDemoStore()
    if (!restored.ok) {
      setLoadError(restored.error || 'Falha ao restaurar dados.')
      return
    }
    setStoreData(restored.data)
    setPanelState('ready')
    setLoadError('')
  }

  const permissoes = session?.permissoes || {
    plenosPoderes: false,
    contatarClientes: false,
    criarPostagens: false,
    apagarPostagens: false,
  }

  const canCreatePost = permissoes.plenosPoderes || permissoes.criarPostagens
  const canDeletePost = permissoes.plenosPoderes || permissoes.apagarPostagens
  const hasFullPower = permissoes.plenosPoderes

  const cargoMap = new Map((storeData?.cargos || []).map((c) => [c.id, c]))

  return (
    <div className={styles.page}>
      <a href="#conteudo-principal" className="skip-link">
        Pular para o conteúdo
      </a>

      <Header
        theme={theme}
        onToggleTheme={onToggleTheme}
        onOpenAbout={onOpenAbout}
        variant="admin"
      />

      <main id="conteudo-principal" className={styles.main}>
        <div className={styles.container}>
          {panelState === 'loading' && <PostSkeleton count={2} />}

          {panelState === 'error' && (
            <div className={styles.card}>
              <FeedbackAlert feedback={{ type: 'error', text: loadError }} />
              <div className={styles.btnRow}>
                <button type="button" className={styles.primaryBtn} onClick={() => syncState(true)}>
                  <IconRefresh size={16} />
                  <span>Tentar novamente</span>
                </button>
                <button type="button" className={styles.secondaryBtn} onClick={handleRestoreDemo}>
                  Restaurar dados iniciais
                </button>
              </div>
            </div>
          )}

          {panelState === 'ready' && !session && (
            <div className={styles.loginWrap}>
              <section className={styles.card} aria-labelledby="titulo-login">
                <div>
                  <h1 id="titulo-login" className={styles.pageTitle}>
                    Painel do funcionário
                  </h1>
                  <p className={styles.lead}>
                    Entre com sua conta da equipe para gerenciar fornadas, cargos e fornecedores.
                  </p>
                </div>

                <FeedbackAlert feedback={loginFeedback} />

                <form className={styles.form} onSubmit={handleLoginSubmit} noValidate>
                  <div className={styles.field}>
                    <label htmlFor="login-email" className={styles.label}>
                      E-mail
                    </label>
                    <input
                      id="login-email"
                      type="email"
                      autoComplete="username"
                      className={styles.input}
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="seuemail@gerencia.com"
                      required
                    />
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="login-senha" className={styles.label}>
                      Senha
                    </label>
                    <input
                      id="login-senha"
                      type="password"
                      autoComplete="current-password"
                      className={styles.input}
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Digite sua senha"
                      required
                    />
                  </div>

                  <button type="submit" className={styles.primaryBtn}>
                    <IconLock size={18} />
                    <span>Entrar no painel</span>
                  </button>
                </form>
              </section>

              <aside className={styles.demoCard} aria-labelledby="titulo-bancada-demo">
                <div>
                  <h2 id="titulo-bancada-demo" className={styles.sectionHeading}>
                    Bancada de demonstração
                  </h2>
                  <p className={styles.lead}>
                    Escolha um perfil para preencher o acesso e testar os diferentes níveis de permissão.
                  </p>
                </div>

                <div className={styles.demoList}>
                  <div className={styles.demoItem}>
                    <div>
                      <span className={styles.demoTitle}>Gerência com plenos poderes</span>
                      <span className={styles.demoCreds}>
                        gerente@gerencia.com — senha: gerente
                      </span>
                    </div>
                    <button
                      type="button"
                      className={styles.secondaryBtn}
                      onClick={() => handleQuickFill('gerente@gerencia.com', 'gerente')}
                    >
                      Preencher Gerência
                    </button>
                  </div>

                  <div className={styles.demoItem}>
                    <div>
                      <span className={styles.demoTitle}>Atendente com acesso restrito</span>
                      <span className={styles.demoCreds}>
                        atendente@gerencia.com — senha: atendente
                      </span>
                    </div>
                    <button
                      type="button"
                      className={styles.secondaryBtn}
                      onClick={() => handleQuickFill('atendente@gerencia.com', 'atendente')}
                    >
                      Preencher Atendente
                    </button>
                  </div>
                </div>
              </aside>
            </div>
          )}

          {panelState === 'ready' && session && session.primeiroAcesso && (
            <div className={styles.loginWrap}>
              <section className={styles.card} aria-labelledby="titulo-primeiro-acesso">
                <div className={styles.sessionTop}>
                  <div>
                    <h1 id="titulo-primeiro-acesso" className={styles.pageTitle}>
                      Troca obrigatória de senha
                    </h1>
                    <p className={styles.lead}>
                      Olá, {session.nome}. Sua conta foi criada com senha provisória. Defina uma nova senha pessoal para liberar o painel.
                    </p>
                  </div>
                </div>

                <FeedbackAlert
                  feedback={
                    firstAccessFeedback || {
                      type: 'warning',
                      text: 'As abas do painel ficam bloqueadas até a confirmação da sua nova senha.',
                    }
                  }
                />

                <form className={styles.form} onSubmit={handleFirstAccessSubmit} noValidate>
                  <div className={styles.field}>
                    <label htmlFor="nova-senha" className={styles.label}>
                      Nova senha
                    </label>
                    <input
                      id="nova-senha"
                      type="password"
                      autoComplete="new-password"
                      className={styles.input}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Mínimo de 4 caracteres"
                      required
                    />
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="confirmar-senha" className={styles.label}>
                      Confirmar nova senha
                    </label>
                    <input
                      id="confirmar-senha"
                      type="password"
                      autoComplete="new-password"
                      className={styles.input}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Repita a nova senha"
                      required
                    />
                  </div>

                  <div className={styles.btnRow}>
                    <button type="submit" className={styles.primaryBtn}>
                      <IconShield size={18} />
                      <span>Salvar nova senha e liberar painel</span>
                    </button>
                    <button type="button" className={styles.secondaryBtn} onClick={handleLogout}>
                      Sair
                    </button>
                  </div>
                </form>
              </section>
            </div>
          )}

          {panelState === 'ready' && session && !session.primeiroAcesso && (
            <>
              <section className={styles.sessionBar} aria-label="Resumo da conta conectada">
                <div className={styles.sessionTop}>
                  <div className={styles.sessionInfo}>
                    <h1 className={styles.pageTitle}>Painel do funcionário</h1>
                    <span className={styles.sessionRole}>
                      Conectado como <strong>{session.nome}</strong> — Cargo: <strong>{session.cargoNome}</strong>
                    </span>
                  </div>
                  <button type="button" className={styles.secondaryBtn} onClick={handleLogout}>
                    Sair da conta
                  </button>
                </div>

                <div className={styles.permList} aria-label="Permissões ativas do cargo">
                  {hasFullPower && (
                    <span className={styles.permTag}>
                      <IconShield size={14} />
                      <span>Plenos poderes</span>
                    </span>
                  )}
                  {permissoes.contatarClientes && (
                    <span className={styles.permTag}>
                      <IconCheck size={14} />
                      <span>Contatar clientes</span>
                    </span>
                  )}
                  {canCreatePost && (
                    <span className={styles.permTag}>
                      <IconCheck size={14} />
                      <span>Criar postagens</span>
                    </span>
                  )}
                  {canDeletePost ? (
                    <span className={styles.permTag}>
                      <IconCheck size={14} />
                      <span>Apagar postagens</span>
                    </span>
                  ) : (
                    <span className={styles.permTag}>
                      <IconBan size={14} />
                      <span>Sem permissão para apagar postagens</span>
                    </span>
                  )}
                </div>
              </section>

              <div className={styles.tabsBar} role="tablist" aria-label="Seções do painel">
                {TABS.map((tab) => {
                  const selected = activeTab === tab.id
                  return (
                    <button
                      key={tab.id}
                      id={`tab-${tab.id}`}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-controls={`tabpanel-${tab.id}`}
                      className={`${styles.tabBtn} ${selected ? styles.tabBtnActive : ''}`}
                      onClick={() => setActiveTab(tab.id)}
                    >
                      {tab.label}
                    </button>
                  )
                })}
              </div>

              {activeTab === 'postagens' && (
                <section
                  id="tabpanel-postagens"
                  role="tabpanel"
                  aria-labelledby="tab-postagens"
                  className={styles.panelGrid}
                >
                  <div className={styles.card}>
                    <h2 className={styles.sectionHeading}>Nova postagem na vitrine</h2>

                    {canCreatePost ? (
                      <form className={styles.form} onSubmit={handleCreatePost} noValidate>
                        <div className={styles.field}>
                          <label htmlFor="post-titulo" className={styles.label}>
                            Título
                          </label>
                          <input
                            id="post-titulo"
                            type="text"
                            className={styles.input}
                            value={postTitle}
                            onChange={(e) => setPostTitle(e.target.value)}
                            placeholder="Ex.: Brioche de Laranja e Mel"
                            required
                          />
                        </div>

                        <div className={styles.field}>
                          <label htmlFor="post-categoria" className={styles.label}>
                            Categoria
                          </label>
                          <select
                            id="post-categoria"
                            className={styles.select}
                            value={postCategory}
                            onChange={(e) => setPostCategory(e.target.value)}
                          >
                            {POST_CATEGORY_OPTIONS.map((option) => (
                              <option key={option} value={option}>
                                {option}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className={styles.field}>
                          <label htmlFor="post-status" className={styles.label}>
                            Status inicial
                          </label>
                          <select
                            id="post-status"
                            className={styles.select}
                            value={postStatus}
                            onChange={(e) => setPostStatus(e.target.value)}
                          >
                            {POST_STATUS_OPTIONS.map((option) => (
                              <option key={option} value={option}>
                                {option}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className={styles.field}>
                          <label htmlFor="post-resumo" className={styles.label}>
                            Resumo
                          </label>
                          <textarea
                            id="post-resumo"
                            className={styles.textarea}
                            value={postSummary}
                            onChange={(e) => setPostSummary(e.target.value)}
                            placeholder="Descreva ingredientes, textura ou horário da fornada"
                            required
                          />
                        </div>

                        <div className={styles.field}>
                          <label htmlFor="post-preco" className={styles.label}>
                            Preço opcional
                          </label>
                          <input
                            id="post-preco"
                            type="text"
                            className={styles.input}
                            value={postPrice}
                            onChange={(e) => setPostPrice(e.target.value)}
                            placeholder="Ex.: R$ 22,00"
                          />
                        </div>

                        <button type="submit" className={styles.primaryBtn}>
                          <IconPlus size={18} />
                          <span>Publicar fornada</span>
                        </button>
                      </form>
                    ) : (
                      <FeedbackAlert
                        feedback={{
                          type: 'warning',
                          text: 'Seu cargo atual não possui permissão para criar novas postagens.',
                        }}
                      />
                    )}
                  </div>

                  <div className={styles.stack}>
                    <div className={styles.card}>
                      <h2 className={styles.sectionHeading}>
                        Fornadas publicadas ({storeData.postagens.length})
                      </h2>

                      {!canDeletePost && (
                        <FeedbackAlert
                          feedback={{
                            type: 'warning',
                            text: 'Aviso de permissão: seu cargo pode publicar e atualizar status, mas não pode apagar postagens.',
                          }}
                        />
                      )}

                      <FeedbackAlert feedback={postFeedback} />

                      {storeData.postagens.length === 0 ? (
                        <FeedbackAlert
                          feedback={{
                            type: 'info',
                            text: 'Nenhuma postagem cadastrada. A vitrine pública exibirá o estado vazio até você publicar uma nova fornada.',
                          }}
                        />
                      ) : (
                        <ul className={styles.itemList}>
                          {storeData.postagens.map((post) => (
                            <li key={post.id} className={styles.itemCard}>
                              <div className={styles.itemTop}>
                                <StatusBadge label={post.status} />
                                <span className={styles.itemCategory}>{post.categoria}</span>
                              </div>
                              <h3 className={styles.itemTitle}>{post.titulo}</h3>
                              <p className={styles.itemText}>{post.resumo}</p>
                              {post.preco && (
                                <strong className={styles.itemCategory}>Valor: {post.preco}</strong>
                              )}

                              <div className={styles.itemActions}>
                                {canCreatePost && (
                                  <div className={styles.inlineField}>
                                    <label
                                      htmlFor={`status-${post.id}`}
                                      className={styles.label}
                                    >
                                      Atualizar status
                                    </label>
                                    <select
                                      id={`status-${post.id}`}
                                      className={styles.select}
                                      value={post.status}
                                      onChange={(e) =>
                                        handleStatusChange(post.id, e.target.value)
                                      }
                                    >
                                      {POST_STATUS_OPTIONS.map((option) => (
                                        <option key={option} value={option}>
                                          {option}
                                        </option>
                                      ))}
                                    </select>
                                  </div>
                                )}

                                <button
                                  type="button"
                                  className={
                                    canDeletePost ? styles.dangerBtn : styles.restrictedBtn
                                  }
                                  onClick={() => handleDeletePost(post.id)}
                                >
                                  {canDeletePost ? <IconTrash size={16} /> : <IconBan size={16} />}
                                  <span>Apagar postagem</span>
                                </button>
                              </div>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </section>
              )}

              {activeTab === 'equipe' && (
                <section
                  id="tabpanel-equipe"
                  role="tabpanel"
                  aria-labelledby="tab-equipe"
                  className={styles.stack}
                >
                  {!hasFullPower ? (
                    <>
                      <FeedbackAlert
                        feedback={{
                          type: 'warning',
                          text: 'Acesso restrito: apenas cargos com plenos poderes podem criar ou editar cargos reutilizáveis e cadastrar novos funcionários.',
                        }}
                      />

                      <div className={styles.card}>
                        <h2 className={styles.sectionHeading}>Equipe cadastrada</h2>
                        <ul className={styles.itemList}>
                          {storeData.contas.map((conta) => {
                            const cargo = cargoMap.get(conta.cargoId)
                            return (
                              <li key={conta.id} className={styles.itemCard}>
                                <div className={styles.itemTop}>
                                  <strong>{conta.nome}</strong>
                                  <StatusBadge
                                    label={
                                      conta.primeiroAcesso
                                        ? 'Primeiro acesso pendente'
                                        : 'Ativo'
                                    }
                                  />
                                </div>
                                <span className={styles.itemText}>
                                  {conta.email} — Cargo: {cargo ? cargo.nome : 'Sem cargo'}
                                </span>
                              </li>
                            )
                          })}
                        </ul>
                      </div>
                    </>
                  ) : (
                    <div className={styles.panelGrid}>
                      <div className={styles.stack}>
                        <div className={styles.card}>
                          <h2 className={styles.sectionHeading}>
                            {cargoEditId ? 'Editar cargo' : 'Criar cargo reutilizável'}
                          </h2>

                          <FeedbackAlert feedback={cargoFeedback} />

                          <form className={styles.form} onSubmit={handleSaveCargo} noValidate>
                            <div className={styles.field}>
                              <label htmlFor="cargo-nome" className={styles.label}>
                                Nome do cargo
                              </label>
                              <input
                                id="cargo-nome"
                                type="text"
                                className={styles.input}
                                value={cargoNome}
                                onChange={(e) => setCargoNome(e.target.value)}
                                placeholder="Ex.: Padeiro Líder"
                                required
                              />
                            </div>

                            <div className={styles.checkboxGroup}>
                              <span className={styles.label}>Permissões do cargo</span>

                              <label className={styles.checkboxLabel}>
                                <input
                                  type="checkbox"
                                  className={styles.checkboxInput}
                                  checked={cargoPlenos}
                                  onChange={(e) => setCargoPlenos(e.target.checked)}
                                />
                                <span>Plenos poderes</span>
                              </label>

                              <label className={styles.checkboxLabel}>
                                <input
                                  type="checkbox"
                                  className={styles.checkboxInput}
                                  checked={cargoPlenos ? true : cargoContatar}
                                  disabled={cargoPlenos}
                                  onChange={(e) => setCargoContatar(e.target.checked)}
                                />
                                <span>Contatar clientes</span>
                              </label>

                              <label className={styles.checkboxLabel}>
                                <input
                                  type="checkbox"
                                  className={styles.checkboxInput}
                                  checked={cargoPlenos ? true : cargoCriar}
                                  disabled={cargoPlenos}
                                  onChange={(e) => setCargoCriar(e.target.checked)}
                                />
                                <span>Criar postagens</span>
                              </label>

                              <label className={styles.checkboxLabel}>
                                <input
                                  type="checkbox"
                                  className={styles.checkboxInput}
                                  checked={cargoPlenos ? true : cargoApagar}
                                  disabled={cargoPlenos}
                                  onChange={(e) => setCargoApagar(e.target.checked)}
                                />
                                <span>Apagar postagens</span>
                              </label>
                            </div>

                            <div className={styles.btnRow}>
                              <button type="submit" className={styles.primaryBtn}>
                                <IconShield size={18} />
                                <span>{cargoEditId ? 'Salvar alterações' : 'Cadastrar cargo'}</span>
                              </button>
                              {cargoEditId && (
                                <button
                                  type="button"
                                  className={styles.secondaryBtn}
                                  onClick={resetCargoForm}
                                >
                                  Cancelar edição
                                </button>
                              )}
                            </div>
                          </form>
                        </div>

                        <div className={styles.card}>
                          <h2 className={styles.sectionHeading}>Cadastrar funcionário</h2>
                          <FeedbackAlert feedback={contaFeedback} />

                          <form className={styles.form} onSubmit={handleCreateConta} noValidate>
                            <div className={styles.field}>
                              <label htmlFor="conta-nome" className={styles.label}>
                                Nome completo
                              </label>
                              <input
                                id="conta-nome"
                                type="text"
                                className={styles.input}
                                value={contaNome}
                                onChange={(e) => setContaNome(e.target.value)}
                                placeholder="Ex.: Mariana Costa"
                                required
                              />
                            </div>

                            <div className={styles.field}>
                              <label htmlFor="conta-email" className={styles.label}>
                                E-mail de acesso
                              </label>
                              <input
                                id="conta-email"
                                type="email"
                                className={styles.input}
                                value={contaEmail}
                                onChange={(e) => setContaEmail(e.target.value)}
                                placeholder="mariana@gerencia.com"
                                required
                              />
                            </div>

                            <div className={styles.field}>
                              <label htmlFor="conta-cargo" className={styles.label}>
                                Cargo reutilizável
                              </label>
                              <select
                                id="conta-cargo"
                                className={styles.select}
                                value={contaCargoId}
                                onChange={(e) => setContaCargoId(e.target.value)}
                              >
                                {storeData.cargos.map((cargo) => (
                                  <option key={cargo.id} value={cargo.id}>
                                    {cargo.nome}
                                  </option>
                                ))}
                              </select>
                            </div>

                            <div className={styles.field}>
                              <label htmlFor="conta-senha-prov" className={styles.label}>
                                Senha provisória
                              </label>
                              <input
                                id="conta-senha-prov"
                                type="text"
                                className={styles.input}
                                value={contaSenhaProv}
                                onChange={(e) => setContaSenhaProv(e.target.value)}
                                placeholder="Mínimo 4 caracteres"
                                required
                              />
                            </div>

                            <button type="submit" className={styles.primaryBtn}>
                              <IconUsers size={18} />
                              <span>Criar conta com primeiro acesso</span>
                            </button>
                          </form>
                        </div>
                      </div>

                      <div className={styles.stack}>
                        <div className={styles.card}>
                          <h2 className={styles.sectionHeading}>Cargos cadastrados</h2>
                          <ul className={styles.itemList}>
                            {storeData.cargos.map((cargo) => (
                              <li key={cargo.id} className={styles.itemCard}>
                                <div className={styles.itemTop}>
                                  <h3 className={styles.itemTitle}>{cargo.nome}</h3>
                                  <button
                                    type="button"
                                    className={styles.secondaryBtn}
                                    onClick={() => startEditCargo(cargo)}
                                  >
                                    Editar cargo
                                  </button>
                                </div>
                                <div className={styles.permList}>
                                  {cargo.plenosPoderes && (
                                    <span className={styles.permTag}>Plenos poderes</span>
                                  )}
                                  {(cargo.plenosPoderes || cargo.contatarClientes) && (
                                    <span className={styles.permTag}>Contatar clientes</span>
                                  )}
                                  {(cargo.plenosPoderes || cargo.criarPostagens) && (
                                    <span className={styles.permTag}>Criar postagens</span>
                                  )}
                                  {(cargo.plenosPoderes || cargo.apagarPostagens) && (
                                    <span className={styles.permTag}>Apagar postagens</span>
                                  )}
                                </div>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className={styles.card}>
                          <h2 className={styles.sectionHeading}>Contas da equipe</h2>
                          <ul className={styles.itemList}>
                            {storeData.contas.map((conta) => {
                              const cargo = cargoMap.get(conta.cargoId)
                              return (
                                <li key={conta.id} className={styles.itemCard}>
                                  <div className={styles.itemTop}>
                                    <h3 className={styles.itemTitle}>{conta.nome}</h3>
                                    <StatusBadge
                                      label={
                                        conta.primeiroAcesso
                                          ? 'Primeiro acesso pendente'
                                          : 'Ativo'
                                      }
                                    />
                                  </div>
                                  <span className={styles.itemText}>
                                    {conta.email} — Cargo: {cargo ? cargo.nome : 'Sem cargo'}
                                  </span>
                                </li>
                              )
                            })}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                </section>
              )}

              {activeTab === 'fornecedores' && (
                <section
                  id="tabpanel-fornecedores"
                  role="tabpanel"
                  aria-labelledby="tab-fornecedores"
                  className={styles.panelGrid}
                >
                  <div className={styles.card}>
                    <h2 className={styles.sectionHeading}>Cadastrar fornecedor</h2>

                    {hasFullPower ? (
                      <>
                        <FeedbackAlert feedback={fornFeedback} />
                        <form className={styles.form} onSubmit={handleCreateFornecedor} noValidate>
                          <div className={styles.field}>
                            <label htmlFor="forn-nome" className={styles.label}>
                              Nome da empresa
                            </label>
                            <input
                              id="forn-nome"
                              type="text"
                              className={styles.input}
                              value={fornNome}
                              onChange={(e) => setFornNome(e.target.value)}
                              placeholder="Ex.: Apiário Flor do Campo"
                              required
                            />
                          </div>

                          <div className={styles.field}>
                            <label htmlFor="forn-cat" className={styles.label}>
                              Categoria
                            </label>
                            <input
                              id="forn-cat"
                              type="text"
                              className={styles.input}
                              value={fornCategoria}
                              onChange={(e) => setFornCategoria(e.target.value)}
                              placeholder="Ex.: Mel e geleias"
                              required
                            />
                          </div>

                          <div className={styles.field}>
                            <label htmlFor="forn-tel" className={styles.label}>
                              Telefone útil
                            </label>
                            <input
                              id="forn-tel"
                              type="tel"
                              className={styles.input}
                              value={fornTelefone}
                              onChange={(e) => setFornTelefone(e.target.value)}
                              placeholder="(11) 3000-0000"
                              required
                            />
                          </div>

                          <button type="submit" className={styles.primaryBtn}>
                            <IconPlus size={18} />
                            <span>Adicionar fornecedor</span>
                          </button>
                        </form>
                      </>
                    ) : (
                      <FeedbackAlert
                        feedback={{
                          type: 'warning',
                          text: 'Acesso restrito: você pode consultar e ligar para os fornecedores, mas apenas cargos com plenos poderes podem cadastrar novos contatos.',
                        }}
                      />
                    )}
                  </div>

                  <div className={styles.card}>
                    <h2 className={styles.sectionHeading}>
                      Lista de fornecedores ({storeData.fornecedores.length})
                    </h2>

                    <ul className={styles.itemList}>
                      {storeData.fornecedores.map((forn) => {
                        const cleanTel = forn.telefone.replace(/[^+\d]/g, '')
                        return (
                          <li key={forn.id} className={styles.itemCard}>
                            <div className={styles.itemTop}>
                              <div>
                                <span className={styles.itemCategory}>{forn.categoria}</span>
                                <h3 className={styles.itemTitle}>{forn.nome}</h3>
                              </div>
                              <a href={`tel:${cleanTel}`} className={styles.phoneBtn}>
                                <IconPhone size={16} />
                                <span>{forn.telefone}</span>
                              </a>
                            </div>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                </section>
              )}
            </>
          )}
        </div>
      </main>

      <Footer onOpenAbout={onOpenAbout} showAdminLink={false} />
    </div>
  )
}
