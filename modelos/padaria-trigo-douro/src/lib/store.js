import { SITE_INFO } from '../data/site'

const STORAGE_PREFIX = `td-store:${SITE_INFO.siteId}`
const DATA_KEY = `${STORAGE_PREFIX}:data`
const SESSION_KEY = `${STORAGE_PREFIX}:session`

export const POST_STATUS_OPTIONS = [
  'Disponível',
  'Saindo do forno',
  'Últimas unidades',
  'Esgotado',
]

export const POST_CATEGORY_OPTIONS = [
  'Fornada da Manhã',
  'Fornada da Tarde',
  'Folhados',
  'Quitandas',
  'Confeitaria',
]

export function createSeedData() {
  return {
    postagens: [
      {
        id: 'post-campanha',
        titulo: 'Pão Campanha de Fermentação Natural',
        categoria: 'Fornada da Manhã',
        status: 'Disponível',
        resumo: 'Casca caramelizada, miolo úmido e 28 horas de fermentação lenta com farinha integral de moinho.',
        preco: 'R$ 24,00',
        criadoEm: '2026-03-10T07:15:00.000Z',
        autorNome: 'Helena Duarte',
      },
      {
        id: 'post-croissant',
        titulo: 'Croissant de Manteiga Francesa',
        categoria: 'Folhados',
        status: 'Saindo do forno',
        resumo: 'Massa folhada em três dobras com manteiga extra seca, textura leve e lâminas douradas.',
        preco: 'R$ 14,50',
        criadoEm: '2026-03-10T08:30:00.000Z',
        autorNome: 'Lucas Ferreira',
      },
      {
        id: 'post-broa',
        titulo: 'Broa de Fubá com Erva-Doce',
        categoria: 'Quitandas',
        status: 'Disponível',
        resumo: 'Receita mineira de fubá mimoso com toque suave de erva-doce tostada, ideal para o café passado.',
        preco: 'R$ 18,00',
        criadoEm: '2026-03-10T09:10:00.000Z',
        autorNome: 'Lucas Ferreira',
      },
      {
        id: 'post-focaccia',
        titulo: 'Focaccia de Alecrim e Flor de Sal',
        categoria: 'Fornada da Tarde',
        status: 'Últimas unidades',
        resumo: 'Assada em azeite extravirgem com ramos frescos de alecrim da horta e cristais de flor de sal.',
        preco: 'R$ 29,00',
        criadoEm: '2026-03-10T14:00:00.000Z',
        autorNome: 'Helena Duarte',
      },
    ],
    cargos: [
      {
        id: 'cargo-gerencia',
        nome: 'Gerência',
        plenosPoderes: true,
        contatarClientes: true,
        criarPostagens: true,
        apagarPostagens: true,
      },
      {
        id: 'cargo-atendente',
        nome: 'Atendente',
        plenosPoderes: false,
        contatarClientes: true,
        criarPostagens: true,
        apagarPostagens: false,
      },
    ],
    contas: [
      {
        id: 'conta-gerente',
        nome: 'Helena Duarte',
        email: 'gerente@gerencia.com',
        senha: 'gerente',
        cargoId: 'cargo-gerencia',
        primeiroAcesso: false,
      },
      {
        id: 'conta-atendente',
        nome: 'Lucas Ferreira',
        email: 'atendente@gerencia.com',
        senha: 'atendente',
        cargoId: 'cargo-atendente',
        primeiroAcesso: false,
      },
    ],
    fornecedores: [
      {
        id: 'forn-moinho',
        nome: 'Moinho Vale Dourado',
        categoria: 'Farinhas especiais',
        telefone: '(00) 1234-5678',
      },
      {
        id: 'forn-laticinios',
        nome: 'Laticínios Serra Verde',
        categoria: 'Manteigas e queijos',
        telefone: '(00) 1234-5678',
      },
      {
        id: 'forn-embalagens',
        nome: 'Embalagens Kraft Paulista',
        categoria: 'Sacos e caixas artesanais',
        telefone: '(00) 1234-5678',
      },
    ],
  }
}

function readRawStorage(key) {
  try {
    return { ok: true, value: window.localStorage.getItem(key) }
  } catch {
    return {
      ok: false,
      value: null,
      error: 'Não foi possível acessar o armazenamento local do navegador.',
    }
  }
}

function writeRawStorage(key, value) {
  try {
    window.localStorage.setItem(key, value)
    return { ok: true }
  } catch {
    return {
      ok: false,
      error: 'Não foi possível salvar as alterações no armazenamento local.',
    }
  }
}

function ensureStoreData() {
  const raw = readRawStorage(DATA_KEY)
  if (!raw.ok) {
    return { ok: false, data: null, error: raw.error }
  }

  if (!raw.value) {
    const seed = createSeedData()
    const saved = writeRawStorage(DATA_KEY, JSON.stringify(seed))
    if (!saved.ok) {
      return { ok: false, data: null, error: saved.error }
    }
    return { ok: true, data: seed, error: null }
  }

  try {
    const parsed = JSON.parse(raw.value)
    if (
      !parsed ||
      !Array.isArray(parsed.postagens) ||
      !Array.isArray(parsed.cargos) ||
      !Array.isArray(parsed.contas) ||
      !Array.isArray(parsed.fornecedores)
    ) {
      throw new Error('Estrutura inválida')
    }
    return { ok: true, data: parsed, error: null }
  } catch {
    return {
      ok: false,
      data: null,
      error: 'Os dados salvos localmente estão corrompidos. Restaure os dados iniciais para continuar.',
    }
  }
}

function saveStoreData(data) {
  return writeRawStorage(DATA_KEY, JSON.stringify(data))
}

export function resolvePermissoes(cargo) {
  if (!cargo) {
    return {
      plenosPoderes: false,
      contatarClientes: false,
      criarPostagens: false,
      apagarPostagens: false,
    }
  }

  if (cargo.plenosPoderes) {
    return {
      plenosPoderes: true,
      contatarClientes: true,
      criarPostagens: true,
      apagarPostagens: true,
    }
  }

  return {
    plenosPoderes: false,
    contatarClientes: Boolean(cargo.contatarClientes),
    criarPostagens: Boolean(cargo.criarPostagens),
    apagarPostagens: Boolean(cargo.apagarPostagens),
  }
}

export function loadStore() {
  return ensureStoreData()
}

export function resetDemoStore() {
  const seed = createSeedData()
  const saved = saveStoreData(seed)
  if (!saved.ok) {
    return { ok: false, data: null, error: saved.error }
  }
  return { ok: true, data: seed, error: null }
}

export function getActiveSession() {
  const rawSession = readRawStorage(SESSION_KEY)
  if (!rawSession.ok || !rawSession.value) {
    return { ok: rawSession.ok, session: null, error: rawSession.error || null }
  }

  let sessionObj
  try {
    sessionObj = JSON.parse(rawSession.value)
  } catch {
    return { ok: true, session: null, error: null }
  }

  const storeResult = ensureStoreData()
  if (!storeResult.ok) {
    return { ok: false, session: null, error: storeResult.error }
  }

  const conta = storeResult.data.contas.find((item) => item.id === sessionObj?.contaId)
  if (!conta) {
    return { ok: true, session: null, error: null }
  }

  const cargo = storeResult.data.cargos.find((item) => item.id === conta.cargoId) || null
  const permissoes = resolvePermissoes(cargo)

  return {
    ok: true,
    session: {
      contaId: conta.id,
      nome: conta.nome,
      email: conta.email,
      cargoId: conta.cargoId,
      cargoNome: cargo ? cargo.nome : 'Sem cargo',
      primeiroAcesso: Boolean(conta.primeiroAcesso),
      permissoes,
    },
    error: null,
  }
}

export function loginConta(emailInput, senhaInput) {
  const email = String(emailInput || '').trim().toLowerCase()
  const senha = String(senhaInput || '')

  if (!email || !senha) {
    return { ok: false, error: 'Informe seu e-mail e sua senha para entrar.' }
  }

  const storeResult = ensureStoreData()
  if (!storeResult.ok) {
    return { ok: false, error: storeResult.error }
  }

  const conta = storeResult.data.contas.find(
    (item) => item.email.toLowerCase() === email && item.senha === senha,
  )

  if (!conta) {
    return { ok: false, error: 'E-mail ou senha incorretos. Verifique os dados e tente novamente.' }
  }

  const persisted = writeRawStorage(SESSION_KEY, JSON.stringify({ contaId: conta.id }))
  if (!persisted.ok) {
    return { ok: false, error: persisted.error }
  }

  return getActiveSession()
}

export function logoutConta() {
  try {
    window.localStorage.removeItem(SESSION_KEY)
    return { ok: true }
  } catch {
    return { ok: false, error: 'Não foi possível encerrar a sessão no navegador.' }
  }
}

export function updateFirstAccessPassword(novaSenhaInput, confirmacaoInput) {
  const novaSenha = String(novaSenhaInput || '')
  const confirmacao = String(confirmacaoInput || '')

  if (novaSenha.length < 4) {
    return { ok: false, error: 'A nova senha precisa ter pelo menos 4 caracteres.' }
  }

  if (novaSenha !== confirmacao) {
    return { ok: false, error: 'A confirmação da senha não confere com a nova senha.' }
  }

  const sessionResult = getActiveSession()
  if (!sessionResult.ok || !sessionResult.session) {
    return { ok: false, error: sessionResult.error || 'Sessão expirada. Entre novamente.' }
  }

  const storeResult = ensureStoreData()
  if (!storeResult.ok) {
    return { ok: false, error: storeResult.error }
  }

  const data = storeResult.data
  const idx = data.contas.findIndex((c) => c.id === sessionResult.session.contaId)
  if (idx === -1) {
    return { ok: false, error: 'Conta não encontrada.' }
  }

  if (data.contas[idx].senha === novaSenha) {
    return { ok: false, error: 'Escolha uma senha diferente da senha provisória.' }
  }

  data.contas[idx] = {
    ...data.contas[idx],
    senha: novaSenha,
    primeiroAcesso: false,
  }

  const saved = saveStoreData(data)
  if (!saved.ok) {
    return { ok: false, error: saved.error }
  }

  return getActiveSession()
}

function makeId(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`
}

export function createPostagem(payload) {
  const sessionResult = getActiveSession()
  if (!sessionResult.ok || !sessionResult.session) {
    return { ok: false, error: 'Faça login para criar postagens.' }
  }

  const { permissoes, nome, primeiroAcesso } = sessionResult.session
  if (primeiroAcesso) {
    return { ok: false, error: 'Troque sua senha provisória antes de publicar.' }
  }

  if (!permissoes.plenosPoderes && !permissoes.criarPostagens) {
    return { ok: false, error: 'Seu cargo não tem permissão para criar postagens.' }
  }

  const titulo = String(payload?.titulo || '').trim()
  const categoria = String(payload?.categoria || '').trim()
  const status = String(payload?.status || 'Disponível').trim()
  const resumo = String(payload?.resumo || '').trim()
  const preco = String(payload?.preco || '').trim()

  if (!titulo || !categoria || !resumo) {
    return { ok: false, error: 'Preencha título, categoria e resumo da postagem.' }
  }

  const storeResult = ensureStoreData()
  if (!storeResult.ok) {
    return { ok: false, error: storeResult.error }
  }

  const nova = {
    id: makeId('post'),
    titulo,
    categoria,
    status: POST_STATUS_OPTIONS.includes(status) ? status : 'Disponível',
    resumo,
    preco,
    criadoEm: new Date().toISOString(),
    autorNome: nome,
  }

  const nextData = {
    ...storeResult.data,
    postagens: [nova, ...storeResult.data.postagens],
  }

  const saved = saveStoreData(nextData)
  if (!saved.ok) {
    return { ok: false, error: saved.error }
  }

  return { ok: true, data: nextData, postagem: nova }
}

export function updatePostagemStatus(postId, novoStatus) {
  const sessionResult = getActiveSession()
  if (!sessionResult.ok || !sessionResult.session) {
    return { ok: false, error: 'Faça login para atualizar postagens.' }
  }

  const { permissoes, primeiroAcesso } = sessionResult.session
  if (primeiroAcesso) {
    return { ok: false, error: 'Troque sua senha provisória antes de editar postagens.' }
  }

  if (!permissoes.plenosPoderes && !permissoes.criarPostagens) {
    return { ok: false, error: 'Seu cargo não tem permissão para alterar postagens.' }
  }

  const storeResult = ensureStoreData()
  if (!storeResult.ok) {
    return { ok: false, error: storeResult.error }
  }

  const existe = storeResult.data.postagens.some((item) => item.id === postId)
  if (!existe) {
    return { ok: false, error: 'Postagem não encontrada.' }
  }

  const nextData = {
    ...storeResult.data,
    postagens: storeResult.data.postagens.map((item) =>
      item.id === postId ? { ...item, status: novoStatus } : item,
    ),
  }

  const saved = saveStoreData(nextData)
  if (!saved.ok) {
    return { ok: false, error: saved.error }
  }

  return { ok: true, data: nextData }
}

export function deletePostagem(postId) {
  const sessionResult = getActiveSession()
  if (!sessionResult.ok || !sessionResult.session) {
    return { ok: false, error: 'Faça login para apagar postagens.' }
  }

  const { permissoes, primeiroAcesso } = sessionResult.session
  if (primeiroAcesso) {
    return { ok: false, error: 'Troque sua senha provisória antes de apagar postagens.' }
  }

  if (!permissoes.plenosPoderes && !permissoes.apagarPostagens) {
    return {
      ok: false,
      error: 'Acesso negado: seu cargo atual não tem permissão para apagar postagens.',
    }
  }

  const storeResult = ensureStoreData()
  if (!storeResult.ok) {
    return { ok: false, error: storeResult.error }
  }

  const existe = storeResult.data.postagens.some((item) => item.id === postId)
  if (!existe) {
    return { ok: false, error: 'A postagem selecionada não foi encontrada.' }
  }

  const nextData = {
    ...storeResult.data,
    postagens: storeResult.data.postagens.filter((item) => item.id !== postId),
  }

  const saved = saveStoreData(nextData)
  if (!saved.ok) {
    return { ok: false, error: saved.error }
  }

  return { ok: true, data: nextData }
}

export function saveCargo(payload) {
  const sessionResult = getActiveSession()
  if (!sessionResult.ok || !sessionResult.session) {
    return { ok: false, error: 'Faça login para gerenciar cargos.' }
  }

  const { permissoes, primeiroAcesso } = sessionResult.session
  if (primeiroAcesso || !permissoes.plenosPoderes) {
    return {
      ok: false,
      error: 'Acesso restrito: apenas quem tem plenos poderes pode criar ou editar cargos.',
    }
  }

  const nome = String(payload?.nome || '').trim()
  if (!nome) {
    return { ok: false, error: 'Informe o nome do cargo.' }
  }

  const storeResult = ensureStoreData()
  if (!storeResult.ok) {
    return { ok: false, error: storeResult.error }
  }

  const data = storeResult.data
  const editId = payload?.id || null
  const nomeDuplicado = data.cargos.some(
    (c) => c.nome.toLowerCase() === nome.toLowerCase() && c.id !== editId,
  )

  if (nomeDuplicado) {
    return { ok: false, error: 'Já existe um cargo cadastrado com esse nome.' }
  }

  const plenosPoderes = Boolean(payload?.plenosPoderes)
  const registro = {
    id: editId || makeId('cargo'),
    nome,
    plenosPoderes,
    contatarClientes: plenosPoderes ? true : Boolean(payload?.contatarClientes),
    criarPostagens: plenosPoderes ? true : Boolean(payload?.criarPostagens),
    apagarPostagens: plenosPoderes ? true : Boolean(payload?.apagarPostagens),
  }

  const cargosAtualizados = editId
    ? data.cargos.map((c) => (c.id === editId ? registro : c))
    : [...data.cargos, registro]

  const nextData = { ...data, cargos: cargosAtualizados }
  const saved = saveStoreData(nextData)
  if (!saved.ok) {
    return { ok: false, error: saved.error }
  }

  return { ok: true, data: nextData, cargo: registro }
}

export function createContaFuncionario(payload) {
  const sessionResult = getActiveSession()
  if (!sessionResult.ok || !sessionResult.session) {
    return { ok: false, error: 'Faça login para cadastrar funcionários.' }
  }

  const { permissoes, primeiroAcesso } = sessionResult.session
  if (primeiroAcesso || !permissoes.plenosPoderes) {
    return {
      ok: false,
      error: 'Acesso restrito: apenas quem tem plenos poderes pode criar contas de funcionários.',
    }
  }

  const nome = String(payload?.nome || '').trim()
  const email = String(payload?.email || '').trim().toLowerCase()
  const cargoId = String(payload?.cargoId || '').trim()
  const senhaProvisoria = String(payload?.senhaProvisoria || '')

  if (!nome || !email || !cargoId || !senhaProvisoria) {
    return { ok: false, error: 'Preencha nome, e-mail, cargo e senha provisória.' }
  }

  if (!email.includes('@')) {
    return { ok: false, error: 'Informe um endereço de e-mail válido.' }
  }

  if (senhaProvisoria.length < 4) {
    return { ok: false, error: 'A senha provisória deve ter pelo menos 4 caracteres.' }
  }

  const storeResult = ensureStoreData()
  if (!storeResult.ok) {
    return { ok: false, error: storeResult.error }
  }

  const data = storeResult.data
  if (data.contas.some((c) => c.email.toLowerCase() === email)) {
    return { ok: false, error: 'Já existe uma conta cadastrada com este e-mail.' }
  }

  if (!data.cargos.some((c) => c.id === cargoId)) {
    return { ok: false, error: 'Selecione um cargo válido.' }
  }

  const novaConta = {
    id: makeId('conta'),
    nome,
    email,
    senha: senhaProvisoria,
    cargoId,
    primeiroAcesso: true,
  }

  const nextData = {
    ...data,
    contas: [...data.contas, novaConta],
  }

  const saved = saveStoreData(nextData)
  if (!saved.ok) {
    return { ok: false, error: saved.error }
  }

  return { ok: true, data: nextData, conta: novaConta }
}

export function createFornecedor(payload) {
  const sessionResult = getActiveSession()
  if (!sessionResult.ok || !sessionResult.session) {
    return { ok: false, error: 'Faça login para cadastrar fornecedores.' }
  }

  const { permissoes, primeiroAcesso } = sessionResult.session
  if (primeiroAcesso || !permissoes.plenosPoderes) {
    return {
      ok: false,
      error: 'Acesso restrito: apenas quem tem plenos poderes pode cadastrar fornecedores.',
    }
  }

  const nome = String(payload?.nome || '').trim()
  const categoria = String(payload?.categoria || '').trim()
  const telefone = String(payload?.telefone || '').trim()

  if (!nome || !categoria || !telefone) {
    return { ok: false, error: 'Preencha nome, categoria e telefone do fornecedor.' }
  }

  const storeResult = ensureStoreData()
  if (!storeResult.ok) {
    return { ok: false, error: storeResult.error }
  }

  const novo = {
    id: makeId('forn'),
    nome,
    categoria,
    telefone,
  }

  const nextData = {
    ...storeResult.data,
    fornecedores: [...storeResult.data.fornecedores, novo],
  }

  const saved = saveStoreData(nextData)
  if (!saved.ok) {
    return { ok: false, error: saved.error }
  }

  return { ok: true, data: nextData, fornecedor: novo }
}
