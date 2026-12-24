import { siteConfig } from '../data/site.js'

const DB_KEY = `opc:${siteConfig.siteId}:db:v1`
const CLIENT_SESSION_KEY = `opc:${siteConfig.siteId}:client_session:v1`
const STAFF_SESSION_KEY = `opc:${siteConfig.siteId}:staff_session:v1`

export const PERMISSOES = [
  {
    chave: 'plenos',
    rotulo: 'Plenos poderes',
    descricao: 'Acesso completo a postagens, equipe, cargos e fornecedores.',
  },
  {
    chave: 'contatarClientes',
    rotulo: 'Contatar clientes',
    descricao: 'Habilita ações de ligação e WhatsApp no atendimento e fornecedores.',
  },
  {
    chave: 'criarPostagens',
    rotulo: 'Criar postagens',
    descricao: 'Publica avisos e campanhas visíveis na página inicial.',
  },
  {
    chave: 'apagarPostagens',
    rotulo: 'Apagar postagens',
    descricao: 'Remove avisos e campanhas publicados.',
  },
  {
    chave: 'gerenciarEquipe',
    rotulo: 'Gerenciar equipe',
    descricao: 'Cria funcionários com senha provisória e edita cargos.',
  },
  {
    chave: 'editarFornecedores',
    rotulo: 'Editar fornecedores',
    descricao: 'Cadastra, atualiza e remove autopeças parceiras.',
  },
]

export function permissoesVazias() {
  return {
    plenos: false,
    contatarClientes: false,
    criarPostagens: false,
    apagarPostagens: false,
    gerenciarEquipe: false,
    editarFornecedores: false,
  }
}

export function temPermissao(funcionario, chave) {
  if (!funcionario || funcionario.ativo === false) return false
  const p = funcionario.permissoes || {}
  if (p.plenos) return true
  return Boolean(p[chave])
}

export function gerarSenhaProvisoria() {
  const letras = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz'
  const digitos = '23456789'
  let out = 'Opc-'
  for (let i = 0; i < 4; i += 1) {
    out += letras[Math.floor(Math.random() * letras.length)]
  }
  for (let i = 0; i < 2; i += 1) {
    out += digitos[Math.floor(Math.random() * digitos.length)]
  }
  return out
}

function criarSeedInicial() {
  return {
    clientes: [
      {
        id: 'cl-mariana',
        nome: 'Mariana Souza',
        email: 'cliente@demo.com',
        senha: 'cliente',
        telefone: '(11) 99123-4401',
      },
      {
        id: 'cl-carlos',
        nome: 'Carlos Eduardo',
        email: 'carlos@outrocliente.com',
        senha: 'carlos123',
        telefone: '(11) 98810-3320',
      },
    ],
    veiculos: [
      {
        id: 'v-civic',
        clienteId: 'cl-mariana',
        modelo: 'Honda Civic Touring 1.5',
        ano: 2021,
        placa: 'BRA2E19',
        km: 58400,
        cor: 'Prata Lunar',
      },
      {
        id: 'v-strada',
        clienteId: 'cl-mariana',
        modelo: 'Fiat Strada Volcano 1.3',
        ano: 2023,
        placa: 'PTO8G42',
        km: 24150,
        cor: 'Branco Banchisa',
      },
      {
        id: 'v-nivus',
        clienteId: 'cl-carlos',
        modelo: 'Volkswagen Nivus Highline',
        ano: 2022,
        placa: 'XYZ9K11',
        km: 41900,
        cor: 'Cinza Moonstone',
      },
    ],
    ordens: [
      {
        id: 'os-1055',
        clienteId: 'cl-mariana',
        veiculoId: 'v-civic',
        codigo: 'OS-1055',
        servico: 'Verificação eletrônica do sensor de pressão dos pneus',
        status: 'Em análise',
        dataEntrada: '2026-12-23',
        previsao: 'Hoje até 18h00',
        valorEstimado: 'Em orçamento',
        tecnico: 'Rafael Nogueira',
        observacao: 'Leitura computadorizada dos módulos em bancada em andamento.',
      },
      {
        id: 'os-1052',
        clienteId: 'cl-mariana',
        veiculoId: 'v-strada',
        codigo: 'OS-1052',
        servico: 'Diagnóstico de ruído na suspensão dianteira',
        status: 'Aguardando peça',
        dataEntrada: '2026-12-22',
        previsao: 'Amanhã às 15h00',
        valorEstimado: 'R$ 640,00',
        tecnico: 'Bruno Teixeira',
        observacao: 'Bieleta e bucha da barra estabilizadora solicitadas na distribuidora.',
      },
      {
        id: 'os-1048',
        clienteId: 'cl-mariana',
        veiculoId: 'v-civic',
        codigo: 'OS-1048',
        servico: 'Revisão dos 60 mil km e troca de fluido de freio',
        status: 'Pronto para retirada',
        dataEntrada: '2026-12-21',
        previsao: 'Liberado no pátio',
        valorEstimado: 'R$ 1.280,00',
        tecnico: 'Rafael Nogueira',
        observacao: 'Pastilhas traseiras em 6 mm, sem necessidade de troca nesta passagem.',
      },
      {
        id: 'os-1021',
        clienteId: 'cl-mariana',
        veiculoId: 'v-strada',
        codigo: 'OS-1021',
        servico: 'Alinhamento, balanceamento e higienização do ar',
        status: 'Concluído',
        dataEntrada: '2026-11-10',
        previsao: 'Entregue em 10/11/2026',
        valorEstimado: 'R$ 320,00',
        tecnico: 'Bruno Teixeira',
        observacao: 'Filtro de cabine substituído e geometria ajustada dentro da faixa.',
      },
      {
        id: 'os-1049',
        clienteId: 'cl-carlos',
        veiculoId: 'v-nivus',
        codigo: 'OS-1049',
        servico: 'Troca de correia dentada e bomba de água',
        status: 'Aguardando peça',
        dataEntrada: '2026-12-22',
        previsao: 'Sexta-feira às 14h00',
        valorEstimado: 'R$ 1.890,00',
        tecnico: 'Rafael Nogueira',
        observacao: 'Registro exclusivo de outro cliente para comprovar isolamento.',
      },
    ],
    postagens: [
      {
        id: 'post-1',
        titulo: 'Revisão preventiva de férias com inspeção de freios',
        categoria: 'Campanha sazonal',
        resumo:
          'Pacote completo com checagem de 42 itens, fluido de arrefecimento e teste de bateria antes de viajar.',
        destaque: true,
        autor: 'Renata Almeida',
        criadoEm: '2026-12-20',
      },
      {
        id: 'post-2',
        titulo: 'Atendimento especial aos sábados até 13h00',
        categoria: 'Horário especial',
        resumo:
          'Retiradas de veículos prontos e entregas programadas funcionam normalmente aos sábados pela manhã.',
        destaque: false,
        autor: 'Renata Almeida',
        criadoEm: '2026-12-18',
      },
      {
        id: 'post-3',
        titulo: 'Quando trocar o fluido de freio DOT4',
        categoria: 'Dica técnica',
        resumo:
          'A contaminação por umidade reduz o ponto de ebulição. Recomendamos a substituição a cada 24 meses.',
        destaque: false,
        autor: 'Lucas Ferreira',
        criadoEm: '2026-12-12',
      },
    ],
    cargos: [
      {
        id: 'cargo-gerencia',
        nome: 'Gerência',
        sistema: true,
        permissoes: {
          plenos: true,
          contatarClientes: true,
          criarPostagens: true,
          apagarPostagens: true,
          gerenciarEquipe: true,
          editarFornecedores: true,
        },
      },
      {
        id: 'cargo-atendente',
        nome: 'Atendente',
        sistema: true,
        permissoes: {
          plenos: false,
          contatarClientes: true,
          criarPostagens: true,
          apagarPostagens: false,
          gerenciarEquipe: false,
          editarFornecedores: false,
        },
      },
    ],
    equipe: [
      {
        id: 'func-gerente',
        nome: 'Renata Almeida',
        email: 'gerente@gerencia.com',
        senha: 'gerente',
        cargoId: 'cargo-gerencia',
        cargoNome: 'Gerência',
        permissoes: {
          plenos: true,
          contatarClientes: true,
          criarPostagens: true,
          apagarPostagens: true,
          gerenciarEquipe: true,
          editarFornecedores: true,
        },
        primeiroAcesso: false,
        ativo: true,
      },
      {
        id: 'func-atendente',
        nome: 'Lucas Ferreira',
        email: 'atendente@gerencia.com',
        senha: 'atendente',
        cargoId: 'cargo-atendente',
        cargoNome: 'Atendente',
        permissoes: {
          plenos: false,
          contatarClientes: true,
          criarPostagens: true,
          apagarPostagens: false,
          gerenciarEquipe: false,
          editarFornecedores: false,
        },
        primeiroAcesso: false,
        ativo: true,
      },
    ],
    fornecedores: [
      {
        id: 'forn-1',
        nome: 'Distribuidora Paulista de Autopeças',
        ramo: 'Freios, suspensão e correias',
        telefone: '(11) 3341-9020',
        observacao: 'Entrega expressa em 2 horas para linha leve. Falar com Marcos.',
      },
      {
        id: 'forn-2',
        nome: 'Lubrifil Centro Automotivo',
        ramo: 'Lubrificantes, filtros e fluidos',
        telefone: '(11) 97214-5580',
        observacao: 'Pedido mínimo isento na região do Jabaquara.',
      },
      {
        id: 'forn-3',
        nome: 'EletroCar Componentes',
        ramo: 'Sensores, baterias e alternadores',
        telefone: '(11) 3569-4410',
        observacao: 'Garantia direta de balcão mediante nota de serviço.',
      },
    ],
  }
}

function lerDB() {
  try {
    const raw = window.localStorage.getItem(DB_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (parsed && Array.isArray(parsed.clientes) && Array.isArray(parsed.ordens)) {
        return parsed
      }
    }
  } catch {
    // Recria seed caso o JSON salvo esteja inválido
  }
  const seed = criarSeedInicial()
  salvarDB(seed)
  return seed
}

function salvarDB(db) {
  try {
    window.localStorage.setItem(DB_KEY, JSON.stringify(db))
  } catch {
    throw new Error('Não foi possível gravar os dados neste navegador.')
  }
}

function esperar(ms = 280) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms)
  })
}

function limparSegredoCliente(cliente) {
  if (!cliente) return null
  const { senha: _s, ...seguro } = cliente
  return seguro
}

function limparSegredoFuncionario(func) {
  if (!func) return null
  const { senha: _s, ...seguro } = func
  return seguro
}

// --- Postagens públicas (Home e Painel) ---

export async function listarPostagens() {
  await esperar(240)
  const db = lerDB()
  return [...db.postagens]
}

export async function criarPostagem({ titulo, categoria, resumo, destaque, ator }) {
  await esperar(280)
  if (!temPermissao(ator, 'criarPostagens')) {
    throw new Error('Seu cargo não possui permissão para criar postagens.')
  }
  const tituloLimpo = (titulo || '').trim()
  const resumoLimpo = (resumo || '').trim()
  if (!tituloLimpo || !resumoLimpo) {
    throw new Error('Preencha o título e o resumo da postagem.')
  }
  const db = lerDB()
  const nova = {
    id: `post-${Date.now()}`,
    titulo: tituloLimpo,
    categoria: categoria || 'Aviso operacional',
    resumo: resumoLimpo,
    destaque: Boolean(destaque),
    autor: ator.nome || ator.email,
    criadoEm: new Date().toISOString().slice(0, 10),
  }
  db.postagens = [nova, ...db.postagens]
  salvarDB(db)
  return nova
}

export async function apagarPostagem(id, ator) {
  await esperar(220)
  if (!temPermissao(ator, 'apagarPostagens')) {
    throw new Error('Seu cargo não possui permissão para apagar postagens.')
  }
  const db = lerDB()
  db.postagens = db.postagens.filter((p) => p.id !== id)
  salvarDB(db)
}

// --- Área do Cliente (com isolamento estrito por clienteId) ---

export function obterSessaoClienteAtual() {
  try {
    const id = window.localStorage.getItem(CLIENT_SESSION_KEY)
    if (!id) return null
    const db = lerDB()
    const cliente = db.clientes.find((c) => c.id === id)
    return limparSegredoCliente(cliente)
  } catch {
    return null
  }
}

export async function entrarCliente(email, senha) {
  await esperar(280)
  const emailNorm = (email || '').trim().toLowerCase()
  const senhaLimpa = senha || ''
  const db = lerDB()
  const cliente = db.clientes.find((c) => c.email.toLowerCase() === emailNorm)
  if (!cliente || cliente.senha !== senhaLimpa) {
    throw new Error('E-mail ou senha não conferem. Confira os dados de demonstração.')
  }
  window.localStorage.setItem(CLIENT_SESSION_KEY, cliente.id)
  return limparSegredoCliente(cliente)
}

export function sairCliente() {
  try {
    window.localStorage.removeItem(CLIENT_SESSION_KEY)
  } catch {
    // Ignora
  }
}

export async function carregarPainelCliente(clienteId) {
  await esperar(340)
  const db = lerDB()
  const cliente = db.clientes.find((c) => c.id === clienteId)
  if (!cliente) {
    throw new Error('Sessão de cliente não encontrada.')
  }
  // Isolamento rigoroso: retorna somente veículos e ordens do cliente autenticado
  const veiculos = db.veiculos.filter((v) => v.clienteId === cliente.id)
  const ordens = db.ordens.filter((o) => o.clienteId === cliente.id)
  return {
    cliente: limparSegredoCliente(cliente),
    veiculos,
    ordens,
  }
}

export async function solicitarAgendamento({
  clienteId,
  veiculoId,
  novoModelo,
  novaPlaca,
  novoAno,
  servico,
  dataDesejada,
  observacao,
  simularErro,
}) {
  await esperar(420)
  if (simularErro) {
    throw new Error(
      'Falha simulada ao enviar o agendamento. Nenhum dado foi perdido, tente novamente.'
    )
  }

  const db = lerDB()
  const cliente = db.clientes.find((c) => c.id === clienteId)
  if (!cliente) {
    throw new Error('Sua sessão expirou. Entre novamente para agendar.')
  }

  const servicoLimpo = (servico || '').trim()
  if (!servicoLimpo) {
    throw new Error('Informe qual serviço ou revisão você precisa.')
  }
  if (!dataDesejada) {
    throw new Error('Escolha uma data preferencial para a revisão.')
  }

  let veiculoFinal = null
  if (veiculoId === 'novo') {
    const modeloLimpo = (novoModelo || '').trim()
    const placaLimpa = (novaPlaca || '').trim().toUpperCase()
    if (!modeloLimpo || placaLimpa.length < 7) {
      throw new Error('Preencha modelo e placa completa do novo veículo.')
    }
    veiculoFinal = {
      id: `v-${Date.now()}`,
      clienteId: cliente.id,
      modelo: modeloLimpo,
      ano: Number(novoAno) || new Date().getFullYear(),
      placa: placaLimpa,
      km: 0,
      cor: 'A confirmar na recepção',
    }
    db.veiculos = [veiculoFinal, ...db.veiculos]
  } else {
    veiculoFinal = db.veiculos.find(
      (v) => v.id === veiculoId && v.clienteId === cliente.id
    )
    if (!veiculoFinal) {
      throw new Error('Selecione um veículo válido da sua garagem.')
    }
  }

  const proximoNumero = 1060 + db.ordens.length
  const novaOrdem = {
    id: `os-${Date.now()}`,
    clienteId: cliente.id,
    veiculoId: veiculoFinal.id,
    codigo: `OS-${proximoNumero}`,
    servico: servicoLimpo,
    status: 'Em análise',
    dataEntrada: dataDesejada,
    previsao: 'Confirmação de horário pela recepção',
    valorEstimado: 'Em orçamento',
    tecnico: 'Equipe de diagnóstico',
    observacao:
      (observacao || '').trim() ||
      'Agendamento solicitado pela área do cliente.',
  }

  db.ordens = [novaOrdem, ...db.ordens]
  salvarDB(db)
  return { ordem: novaOrdem, veiculo: veiculoFinal }
}

// --- Painel do Funcionário (Admin) ---

export function obterSessaoFuncionarioAtual() {
  try {
    const id = window.localStorage.getItem(STAFF_SESSION_KEY)
    if (!id) return null
    const db = lerDB()
    const func = db.equipe.find((f) => f.id === id)
    if (!func || func.ativo === false) return null
    return limparSegredoFuncionario(func)
  } catch {
    return null
  }
}

export async function entrarFuncionario(email, senha) {
  await esperar(280)
  const emailNorm = (email || '').trim().toLowerCase()
  const senhaLimpa = senha || ''
  const db = lerDB()
  const func = db.equipe.find((f) => f.email.toLowerCase() === emailNorm)
  if (!func || func.senha !== senhaLimpa) {
    throw new Error('E-mail ou senha não conferem.')
  }
  if (func.ativo === false) {
    throw new Error('Esta conta foi desativada pela gerência.')
  }
  window.localStorage.setItem(STAFF_SESSION_KEY, func.id)
  return limparSegredoFuncionario(func)
}

export function sairFuncionario() {
  try {
    window.localStorage.removeItem(STAFF_SESSION_KEY)
  } catch {
    // Ignora
  }
}

export async function concluirPrimeiroAcesso(funcionarioId, senhaAtual, novaSenha) {
  await esperar(280)
  const db = lerDB()
  const idx = db.equipe.findIndex((f) => f.id === funcionarioId)
  if (idx === -1) {
    throw new Error('Conta não encontrada.')
  }
  const func = db.equipe[idx]
  if (func.senha !== senhaAtual) {
    throw new Error('A senha provisória informada não confere.')
  }
  if (!novaSenha || novaSenha.length < 6) {
    throw new Error('A nova senha precisa ter pelo menos 6 caracteres.')
  }
  if (novaSenha === senhaAtual) {
    throw new Error('Escolha uma senha diferente da senha provisória.')
  }

  db.equipe[idx] = {
    ...func,
    senha: novaSenha,
    primeiroAcesso: false,
  }
  salvarDB(db)
  return limparSegredoFuncionario(db.equipe[idx])
}

export async function listarEquipeECargos(ator) {
  await esperar(260)
  if (!temPermissao(ator, 'gerenciarEquipe')) {
    throw new Error('Seu cargo não possui permissão para gerenciar equipe.')
  }
  const db = lerDB()
  return {
    cargos: [...db.cargos],
    equipe: db.equipe.map(limparSegredoFuncionario),
  }
}

export async function salvarCargo({ id, nome, permissoes, ator }) {
  await esperar(260)
  if (!temPermissao(ator, 'gerenciarEquipe')) {
    throw new Error('Seu cargo não possui permissão para editar cargos.')
  }
  const nomeLimpo = (nome || '').trim()
  if (!nomeLimpo) {
    throw new Error('Informe o nome do cargo.')
  }
  const podePlenos = temPermissao(ator, 'plenos')
  const permLimpa = {
    ...permissoesVazias(),
    ...permissoes,
    plenos: podePlenos ? Boolean(permissoes?.plenos) : false,
  }
  if (permLimpa.plenos) {
    for (const p of PERMISSOES) {
      permLimpa[p.chave] = true
    }
  }

  const db = lerDB()
  if (id) {
    const idx = db.cargos.findIndex((c) => c.id === id)
    if (idx === -1) throw new Error('Cargo não encontrado.')
    const cargoAtualizado = { ...db.cargos[idx], nome: nomeLimpo, permissoes: permLimpa }
    db.cargos[idx] = cargoAtualizado
    // Sincroniza permissões de todos os funcionários vinculados a este cargo
    db.equipe = db.equipe.map((f) =>
      f.cargoId === id
        ? { ...f, cargoNome: nomeLimpo, permissoes: { ...permLimpa } }
        : f
    )
    salvarDB(db)
    return cargoAtualizado
  }

  const novoCargo = {
    id: `cargo-${Date.now()}`,
    nome: nomeLimpo,
    sistema: false,
    permissoes: permLimpa,
  }
  db.cargos = [...db.cargos, novoCargo]
  salvarDB(db)
  return novoCargo
}

export async function apagarCargo(cargoId, ator) {
  await esperar(220)
  if (!temPermissao(ator, 'gerenciarEquipe')) {
    throw new Error('Seu cargo não possui permissão para apagar cargos.')
  }
  const db = lerDB()
  const cargo = db.cargos.find((c) => c.id === cargoId)
  if (!cargo) throw new Error('Cargo não encontrado.')
  if (cargo.sistema) {
    throw new Error('Os cargos padrão do sistema não podem ser removidos.')
  }
  const emUso = db.equipe.some((f) => f.cargoId === cargoId)
  if (emUso) {
    throw new Error('Troque o cargo dos funcionários vinculados antes de removê-lo.')
  }
  db.cargos = db.cargos.filter((c) => c.id !== cargoId)
  salvarDB(db)
}

export async function criarFuncionario({ nome, email, senhaProvisoria, cargoId, ator }) {
  await esperar(280)
  if (!temPermissao(ator, 'gerenciarEquipe')) {
    throw new Error('Seu cargo não possui permissão para criar funcionários.')
  }
  const nomeLimpo = (nome || '').trim()
  const emailNorm = (email || '').trim().toLowerCase()
  if (!nomeLimpo || !emailNorm) {
    throw new Error('Preencha nome e e-mail do funcionário.')
  }
  if (!senhaProvisoria || senhaProvisoria.length < 6) {
    throw new Error('A senha provisória precisa ter pelo menos 6 caracteres.')
  }

  const db = lerDB()
  if (db.equipe.some((f) => f.email.toLowerCase() === emailNorm)) {
    throw new Error('Já existe um funcionário cadastrado com este e-mail.')
  }
  const cargo = db.cargos.find((c) => c.id === cargoId)
  if (!cargo) {
    throw new Error('Selecione um cargo válido.')
  }
  if (cargo.permissoes?.plenos && !temPermissao(ator, 'plenos')) {
    throw new Error('Apenas quem tem plenos poderes pode atribuir um cargo com plenos poderes.')
  }

  const novo = {
    id: `func-${Date.now()}`,
    nome: nomeLimpo,
    email: emailNorm,
    senha: senhaProvisoria,
    cargoId: cargo.id,
    cargoNome: cargo.nome,
    permissoes: { ...cargo.permissoes },
    primeiroAcesso: true,
    ativo: true,
  }
  db.equipe = [...db.equipe, novo]
  salvarDB(db)
  return limparSegredoFuncionario(novo)
}

export async function atualizarCargoFuncionario(funcId, novoCargoId, ator) {
  await esperar(220)
  if (!temPermissao(ator, 'gerenciarEquipe')) {
    throw new Error('Sem permissão para alterar cargo.')
  }
  const db = lerDB()
  const cargo = db.cargos.find((c) => c.id === novoCargoId)
  if (!cargo) throw new Error('Cargo não encontrado.')
  if (cargo.permissoes?.plenos && !temPermissao(ator, 'plenos')) {
    throw new Error('Apenas quem tem plenos poderes pode conceder plenos poderes.')
  }
  db.equipe = db.equipe.map((f) =>
    f.id === funcId
      ? {
          ...f,
          cargoId: cargo.id,
          cargoNome: cargo.nome,
          permissoes: { ...cargo.permissoes },
        }
      : f
  )
  salvarDB(db)
}

export async function alternarAtivoFuncionario(funcId, ator) {
  await esperar(220)
  if (!temPermissao(ator, 'gerenciarEquipe')) {
    throw new Error('Sem permissão para alterar situação da conta.')
  }
  if (funcId === ator.id) {
    throw new Error('Você não pode desativar a própria conta enquanto está conectado.')
  }
  const db = lerDB()
  db.equipe = db.equipe.map((f) =>
    f.id === funcId ? { ...f, ativo: f.ativo === false } : f
  )
  salvarDB(db)
}

export async function removerFuncionario(funcId, ator) {
  await esperar(220)
  if (!temPermissao(ator, 'plenos')) {
    throw new Error('Remover funcionário exige plenos poderes.')
  }
  if (funcId === ator.id) {
    throw new Error('Não é possível remover a conta em uso.')
  }
  const db = lerDB()
  db.equipe = db.equipe.filter((f) => f.id !== funcId)
  salvarDB(db)
}

// --- Fornecedores ---

export async function listarFornecedores() {
  await esperar(240)
  const db = lerDB()
  return [...db.fornecedores]
}

export async function salvarFornecedor({ id, nome, ramo, telefone, observacao, ator }) {
  await esperar(260)
  if (!temPermissao(ator, 'editarFornecedores')) {
    throw new Error('Seu cargo não possui permissão para editar fornecedores.')
  }
  const nomeLimpo = (nome || '').trim()
  const telefoneLimpo = (telefone || '').trim()
  if (!nomeLimpo || !telefoneLimpo) {
    throw new Error('Informe nome e telefone do fornecedor.')
  }
  const db = lerDB()
  if (id) {
    db.fornecedores = db.fornecedores.map((f) =>
      f.id === id
        ? {
            ...f,
            nome: nomeLimpo,
            ramo: (ramo || '').trim(),
            telefone: telefoneLimpo,
            observacao: (observacao || '').trim(),
          }
        : f
    )
  } else {
    db.fornecedores = [
      ...db.fornecedores,
      {
        id: `forn-${Date.now()}`,
        nome: nomeLimpo,
        ramo: (ramo || '').trim(),
        telefone: telefoneLimpo,
        observacao: (observacao || '').trim(),
      },
    ]
  }
  salvarDB(db)
}

export async function apagarFornecedor(id, ator) {
  await esperar(220)
  if (!temPermissao(ator, 'editarFornecedores')) {
    throw new Error('Seu cargo não possui permissão para remover fornecedores.')
  }
  const db = lerDB()
  db.fornecedores = db.fornecedores.filter((f) => f.id !== id)
  salvarDB(db)
}

export function resetarDemonstracao() {
  const seed = criarSeedInicial()
  salvarDB(seed)
  sairCliente()
  sairFuncionario()
  return seed
}
