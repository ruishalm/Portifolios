import { firebaseConfigurado, getFirebase } from './firebase.js'
import { siteId } from '../data/site.js'

// Segmentação por instância: Firestore sites/{siteId}/projetos,
// Storage sites/{siteId}/projetos/. Outro protótipo nunca lê nem escreve aqui
// (as rules da raiz do repo amarram leitura pública e escrita por permissão
// do funcionário: criarPostagens publica, apagarPostagens remove).
const CHAVE = `sites:${siteId}:projetos-demo`
const colecao = (fsMod, db) => fsMod.collection(db, 'sites', siteId, 'projetos')

export async function listarProjetos() {
  if (firebaseConfigurado) {
    const { db, fsMod } = await getFirebase()
    const q = fsMod.query(colecao(fsMod, db), fsMod.orderBy('criadoEm', 'desc'))
    const snap = await fsMod.getDocs(q)
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
  }
  try { return JSON.parse(localStorage.getItem(CHAVE)) || [] } catch { return [] }
}

export async function publicarProjeto({ titulo, ambiente, descricao = '', destaque = false, arquivo, autor = '' }) {
  if (firebaseConfigurado) {
    const { db, storage, fsMod, stMod } = await getFirebase()
    const nome = arquivo.name.replace(/[^\w.-]+/g, '-')
    const caminho = `sites/${siteId}/projetos/${Date.now()}-${nome}`
    const ref = stMod.ref(storage, caminho)
    await stMod.uploadBytes(ref, arquivo)
    const foto = await stMod.getDownloadURL(ref)
    const doc = await fsMod.addDoc(colecao(fsMod, db), {
      titulo, ambiente, descricao, destaque, foto, fotoCaminho: caminho,
      autor, siteId, criadoEm: fsMod.serverTimestamp(),
    })
    return doc.id
  }
  // Demo: guarda só metadados + prévia local; nada sai do navegador.
  const foto = await new Promise((ok) => {
    const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(arquivo)
  })
  const atuais = await listarProjetos()
  const novo = { id: String(Date.now()), titulo, ambiente, descricao, destaque, foto, autor }
  try { localStorage.setItem(CHAVE, JSON.stringify([novo, ...atuais])) }
  catch { throw new Error('Foto grande demais para o modo demonstração. Com o Firebase ligado, vai para o Storage.') }
  return novo.id
}

export async function apagarProjeto(projeto) {
  if (firebaseConfigurado) {
    const { db, storage, fsMod, stMod } = await getFirebase()
    await fsMod.deleteDoc(fsMod.doc(db, 'sites', siteId, 'projetos', projeto.id))
    // Foto sai junto; se já não existir, a postagem já foi, não trava.
    if (projeto.fotoCaminho) {
      try { await stMod.deleteObject(stMod.ref(storage, projeto.fotoCaminho)) } catch { /* já removida */ }
    }
    return
  }
  const atuais = await listarProjetos()
  localStorage.setItem(CHAVE, JSON.stringify(atuais.filter((p) => p.id !== projeto.id)))
}
