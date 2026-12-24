import { firebaseConfig, firebaseConfigurado, getFirebase } from './firebase.js'
import { siteId } from '../data/site.js'

// Painel do funcionário: sessão, cargos, equipe e fornecedores, tudo
// segmentado em sites/{siteId}/... no Firestore.
//
// Criar conta sem Cloud Function: o createUserWithEmailAndPassword do SDK
// cliente loga como o usuário novo, o que derrubaria a sessão do gerente.
// A saída sem backend é um app Firebase secundário e descartável: cria a
// conta nele, desloga, apaga o app — a sessão principal nem percebe.
// O documento funcionarios/{uid} é gravado em seguida, já com as
// permissões do cargo, e é ele que as rules consultam. Nenhum passo manual
// de allowlist por conta nova.
//
// Sem Firebase configurado, roda em demonstração com localStorage
// segmentado por siteId (gerente e atendente de exemplo, senha qualquer).

export const EMAIL_GERENCIA = 'gerencia@gerencia.com'

export const PERMISSOES = [
  { chave: 'contatarClientes', rotulo: 'Contatar clientes', descricao: 'Ligar e chamar no WhatsApp pelos botões do painel' },
  { chave: 'criarPostagens', rotulo: 'Criar postagens', descricao: 'Publicar fotos de projetos na galeria' },
  { chave: 'apagarPostagens', rotulo: 'Apagar postagens', descricao: 'Remover projetos publicados' },
  { chave: 'editarFornecedores', rotulo: 'Editar fornecedores', descricao: 'Adicionar, corrigir e remover telefones úteis' },
  { chave: 'gerenciarEquipe', rotulo: 'Gerenciar equipe', descricao: 'Criar contas, cargos e permissões' },
  { chave: 'plenos', rotulo: 'Plenos poderes', descricao: 'Pode tudo, inclusive dar plenos poderes a outro' },
]

export const permissoesVazias = () =>
  Object.fromEntries(PERMISSOES.map((p) => [p.chave, false]))

export function temPermissao(funcionario, chave) {
  if (!funcionario || funcionario.ativo === false) return false
  return Boolean(funcionario.permissoes?.plenos || funcionario.permissoes?.[chave])
}

export const CARGOS_PADRAO = [
  { nome: 'Gerência', permissoes: { ...permissoesVazias(), plenos: true } },
  { nome: 'Atendente', permissoes: { ...permissoesVazias(), contatarClientes: true, criarPostagens: true } },
  { nome: 'Postagens', permissoes: { ...permissoesVazias(), criarPostagens: true, apagarPostagens: true } },
]

// ---------- demonstração (localStorage) ----------
const CHAVE_DEMO = `sites:${siteId}:painel-demo`
function lerDemo() {
  try {
    const d = JSON.parse(localStorage.getItem(CHAVE_DEMO))
    if (d?.funcionarios) return d
  } catch { /* semeia abaixo */ }
  const cargos = CARGOS_PADRAO.map((c, i) => ({ id: `cargo-${i}`, ...c }))
  const demo = {
    cargos,
    funcionarios: [
      { uid: 'demo-gerente', nome: 'Gerência', email: EMAIL_GERENCIA, cargoId: cargos[0].id,
        cargoNome: 'Gerência', permissoes: cargos[0].permissoes, ativo: true, primeiroAcesso: false },
      { uid: 'demo-atendente', nome: 'Atendente', email: 'atendente@gerencia.com', cargoId: cargos[1].id,
        cargoNome: 'Atendente', permissoes: cargos[1].permissoes, ativo: true, primeiroAcesso: false },
    ],
    fornecedores: [],
    sessao: null,
  }
  localStorage.setItem(CHAVE_DEMO, JSON.stringify(demo))
  return demo
}
function gravarDemo(d) { localStorage.setItem(CHAVE_DEMO, JSON.stringify(d)) }
const idDemo = () => `demo-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`

// ---------- sessão ----------
const col = (fsMod, db, nome) => fsMod.collection(db, 'sites', siteId, nome)
const docRef = (fsMod, db, nome, id) => fsMod.doc(db, 'sites', siteId, nome, id)

// Primeiro acesso de conta semeada fora do painel (gerência/atendente):
// cria o próprio documento de funcionário. As rules só aceitam isso pra
// gerência (plenos) ou e-mail da allowlist legada (permissões de atendente).
async function provisionar(usuario) {
  const { db, fsMod } = await getFirebase()
  const ehGerencia = usuario.email === EMAIL_GERENCIA
  const cargo = ehGerencia ? CARGOS_PADRAO[0] : CARGOS_PADRAO[1]
  const funcionario = {
    nome: ehGerencia ? 'Gerência' : 'Atendente',
    email: usuario.email,
    cargoId: '',
    cargoNome: cargo.nome,
    permissoes: cargo.permissoes,
    ativo: true,
    primeiroAcesso: true,
    criadoEm: fsMod.serverTimestamp(),
  }
  await fsMod.setDoc(docRef(fsMod, db, 'funcionarios', usuario.uid), funcionario)
  return { uid: usuario.uid, ...funcionario }
}

async function carregarFuncionario(usuario) {
  const { db, fsMod } = await getFirebase()
  const snap = await fsMod.getDoc(docRef(fsMod, db, 'funcionarios', usuario.uid))
  if (snap.exists()) return { uid: usuario.uid, ...snap.data() }
  return provisionar(usuario)
}

// cb recebe { estado: 'carregando'|'fora'|'dentro'|'sem-acesso', funcionario }
export function observarSessao(cb) {
  if (!firebaseConfigurado) {
    const d = lerDemo()
    const f = d.funcionarios.find((x) => x.email === d.sessao)
    cb(f ? { estado: 'dentro', funcionario: f } : { estado: 'fora', funcionario: null })
    return () => {}
  }
  let cancelar = () => {}
  let vivo = true
  getFirebase().then(({ auth, authMod }) => {
    if (!vivo) return
    cancelar = authMod.onAuthStateChanged(auth, async (usuario) => {
      if (!usuario) { cb({ estado: 'fora', funcionario: null }); return }
      cb({ estado: 'carregando', funcionario: null })
      try {
        const funcionario = await carregarFuncionario(usuario)
        if (vivo) cb({ estado: 'dentro', funcionario })
      } catch {
        if (vivo) cb({ estado: 'sem-acesso', funcionario: null })
      }
    })
  })
  return () => { vivo = false; cancelar() }
}

export async function entrar(email, senha) {
  email = email.trim().toLowerCase()
  if (!firebaseConfigurado) {
    const d = lerDemo()
    const f = d.funcionarios.find((x) => x.email === email && x.ativo !== false)
    if (!f) throw new Error('Na demonstração, entre como gerente ou atendente.')
    d.sessao = email; gravarDemo(d)
    return f
  }
  const { auth, authMod } = await getFirebase()
  const cred = await authMod.signInWithEmailAndPassword(auth, email, senha)
  return carregarFuncionario(cred.user)
}

export async function sair() {
  if (!firebaseConfigurado) {
    const d = lerDemo(); d.sessao = null; gravarDemo(d); return
  }
  const { auth, authMod } = await getFirebase()
  await authMod.signOut(auth)
}

export async function esqueciSenha(email) {
  if (!firebaseConfigurado) throw new Error('Na demonstração não há e-mail de recuperação.')
  const { auth, authMod } = await getFirebase()
  await authMod.sendPasswordResetEmail(auth, email.trim().toLowerCase())
}

// Primeiro acesso: troca a senha provisória e baixa a flag.
export async function concluirPrimeiroAcesso(funcionario, senhaAtual, novaSenha) {
  if (!firebaseConfigurado) {
    const d = lerDemo()
    const f = d.funcionarios.find((x) => x.uid === funcionario.uid)
    if (f) { f.primeiroAcesso = false; gravarDemo(d) }
    return { ...funcionario, primeiroAcesso: false }
  }
  const { auth, authMod, db, fsMod } = await getFirebase()
  const usuario = auth.currentUser
  try {
    await authMod.updatePassword(usuario, novaSenha)
  } catch (err) {
    if (err.code !== 'auth/requires-recent-login') throw err
    const cred = authMod.EmailAuthProvider.credential(usuario.email, senhaAtual)
    await authMod.reauthenticateWithCredential(usuario, cred)
    await authMod.updatePassword(usuario, novaSenha)
  }
  await fsMod.updateDoc(docRef(fsMod, db, 'funcionarios', funcionario.uid),
    { primeiroAcesso: false })
  return { ...funcionario, primeiroAcesso: false }
}

// ---------- cargos ----------
export async function listarCargos() {
  if (!firebaseConfigurado) return lerDemo().cargos
  const { db, fsMod } = await getFirebase()
  const snap = await fsMod.getDocs(col(fsMod, db, 'cargos'))
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
    .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'))
}

// Primeira abertura da aba Equipe pela gerência: semeia os cargos padrão.
export async function semearCargosSeVazio() {
  const cargos = await listarCargos()
  if (cargos.length) return cargos
  for (const c of CARGOS_PADRAO) await salvarCargo(c)
  return listarCargos()
}

export async function salvarCargo({ id, nome, permissoes }) {
  if (!firebaseConfigurado) {
    const d = lerDemo()
    if (id) {
      const c = d.cargos.find((x) => x.id === id)
      Object.assign(c, { nome, permissoes })
      d.funcionarios.filter((f) => f.cargoId === id)
        .forEach((f) => { f.permissoes = permissoes; f.cargoNome = nome })
    } else {
      id = idDemo(); d.cargos.push({ id, nome, permissoes })
    }
    gravarDemo(d); return id
  }
  const { db, fsMod } = await getFirebase()
  if (!id) {
    const doc = await fsMod.addDoc(col(fsMod, db, 'cargos'),
      { nome, permissoes, siteId, criadoEm: fsMod.serverTimestamp() })
    return doc.id
  }
  await fsMod.updateDoc(docRef(fsMod, db, 'cargos', id), { nome, permissoes })
  // Permissão do funcionário é snapshot do cargo: sincroniza quem usa.
  const snap = await fsMod.getDocs(fsMod.query(
    col(fsMod, db, 'funcionarios'), fsMod.where('cargoId', '==', id)))
  const lote = fsMod.writeBatch(db)
  snap.docs.forEach((d) => lote.update(d.ref, { permissoes, cargoNome: nome }))
  await lote.commit()
  return id
}

export async function apagarCargo(id) {
  if (!firebaseConfigurado) {
    const d = lerDemo()
    if (d.funcionarios.some((f) => f.cargoId === id))
      throw new Error('Tem funcionário nesse cargo. Troque o cargo deles antes.')
    d.cargos = d.cargos.filter((c) => c.id !== id); gravarDemo(d); return
  }
  const { db, fsMod } = await getFirebase()
  const snap = await fsMod.getDocs(fsMod.query(
    col(fsMod, db, 'funcionarios'), fsMod.where('cargoId', '==', id)))
  if (!snap.empty)
    throw new Error('Tem funcionário nesse cargo. Troque o cargo deles antes.')
  await fsMod.deleteDoc(docRef(fsMod, db, 'cargos', id))
}

// ---------- equipe ----------
export async function listarEquipe() {
  if (!firebaseConfigurado) return lerDemo().funcionarios
  const { db, fsMod } = await getFirebase()
  const snap = await fsMod.getDocs(col(fsMod, db, 'funcionarios'))
  return snap.docs.map((d) => ({ uid: d.id, ...d.data() }))
    .sort((a, b) => (a.nome || a.email).localeCompare(b.nome || b.email, 'pt-BR'))
}

export function gerarSenhaProvisoria() {
  const palavras = ['loja', 'sofa', 'mesa', 'casa', 'lar', 'movel']
  const palavra = palavras[Math.floor(Math.random() * palavras.length)]
  return `${palavra}-${Math.floor(1000 + Math.random() * 9000)}`
}

// Cria a conta no Auth (app secundário) e o documento do funcionário com o
// cargo escolhido. Retorna o funcionário criado; a senha provisória nunca
// é gravada em banco nenhum, só aparece pra gerência repassar.
export async function criarConta({ nome, email, senhaProvisoria, cargo }) {
  email = email.trim().toLowerCase()
  const base = {
    nome, email, cargoId: cargo.id || '', cargoNome: cargo.nome,
    permissoes: cargo.permissoes, ativo: true, primeiroAcesso: true,
  }
  if (!firebaseConfigurado) {
    const d = lerDemo()
    if (d.funcionarios.some((f) => f.email === email))
      throw new Error('Já existe uma conta com esse e-mail.')
    const f = { uid: idDemo(), ...base }
    d.funcionarios.push(f); gravarDemo(d); return f
  }
  const [{ initializeApp, deleteApp }, authMod] = await Promise.all([
    import('firebase/app'), import('firebase/auth'),
  ])
  const appSecundario = initializeApp(firebaseConfig, `criar-conta-${Date.now()}`)
  let uid
  try {
    const authSecundario = authMod.getAuth(appSecundario)
    const cred = await authMod.createUserWithEmailAndPassword(
      authSecundario, email, senhaProvisoria)
    uid = cred.user.uid
    await authMod.signOut(authSecundario)
  } catch (err) {
    if (err.code === 'auth/email-already-in-use')
      throw new Error('Já existe uma conta com esse e-mail.')
    if (err.code === 'auth/weak-password')
      throw new Error('Senha provisória curta demais: mínimo de 6 caracteres.')
    throw err
  } finally {
    await deleteApp(appSecundario).catch(() => {})
  }
  const { db, fsMod } = await getFirebase()
  await fsMod.setDoc(docRef(fsMod, db, 'funcionarios', uid),
    { ...base, siteId, criadoEm: fsMod.serverTimestamp() })
  return { uid, ...base }
}

export async function atualizarFuncionario(uid, mudancas) {
  if (!firebaseConfigurado) {
    const d = lerDemo()
    const f = d.funcionarios.find((x) => x.uid === uid)
    if (f) Object.assign(f, mudancas)
    gravarDemo(d); return
  }
  const { db, fsMod } = await getFirebase()
  await fsMod.updateDoc(docRef(fsMod, db, 'funcionarios', uid), mudancas)
}

export async function removerFuncionario(uid) {
  // Remove o acesso ao painel. A conta no Auth continua existindo sem
  // documento de funcionário, ou seja, sem acesso a nada — apagar usuário
  // do Auth pelo cliente exigiria Cloud Function/Admin SDK.
  if (!firebaseConfigurado) {
    const d = lerDemo()
    d.funcionarios = d.funcionarios.filter((f) => f.uid !== uid); gravarDemo(d); return
  }
  const { db, fsMod } = await getFirebase()
  await fsMod.deleteDoc(docRef(fsMod, db, 'funcionarios', uid))
}

// ---------- fornecedores ----------
export async function listarFornecedores() {
  if (!firebaseConfigurado) return lerDemo().fornecedores
  const { db, fsMod } = await getFirebase()
  const snap = await fsMod.getDocs(col(fsMod, db, 'fornecedores'))
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
    .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'))
}

export async function salvarFornecedor(dados) {
  const { id, ...campos } = dados
  if (!firebaseConfigurado) {
    const d = lerDemo()
    if (id) Object.assign(d.fornecedores.find((f) => f.id === id), campos)
    else d.fornecedores.push({ id: idDemo(), ...campos })
    gravarDemo(d); return
  }
  const { db, fsMod } = await getFirebase()
  if (id) {
    await fsMod.updateDoc(docRef(fsMod, db, 'fornecedores', id),
      { ...campos, atualizadoEm: fsMod.serverTimestamp() })
  } else {
    await fsMod.addDoc(col(fsMod, db, 'fornecedores'),
      { ...campos, siteId, criadoEm: fsMod.serverTimestamp() })
  }
}

export async function apagarFornecedor(id) {
  if (!firebaseConfigurado) {
    const d = lerDemo()
    d.fornecedores = d.fornecedores.filter((f) => f.id !== id); gravarDemo(d); return
  }
  const { db, fsMod } = await getFirebase()
  await fsMod.deleteDoc(docRef(fsMod, db, 'fornecedores', id))
}
