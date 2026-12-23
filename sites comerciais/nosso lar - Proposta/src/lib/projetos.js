import { firebaseConfigurado, getFirebase } from './firebase.js'
import { siteId } from '../data/site.js'

// Segmentação por instância: Firestore sites/{siteId}/projetos,
// Storage sites/{siteId}/projetos/. Outro protótipo nunca lê nem escreve aqui
// (as rules da raiz do repo amarram leitura pública e escrita por site).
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

export async function publicarProjeto({ titulo, ambiente, arquivo }) {
  if (firebaseConfigurado) {
    const { db, storage, fsMod, stMod } = await getFirebase()
    const nome = arquivo.name.replace(/[^\w.-]+/g, '-')
    const ref = stMod.ref(storage, `sites/${siteId}/projetos/${Date.now()}-${nome}`)
    await stMod.uploadBytes(ref, arquivo)
    const foto = await stMod.getDownloadURL(ref)
    await fsMod.addDoc(colecao(fsMod, db),
      { titulo, ambiente, foto, siteId, criadoEm: fsMod.serverTimestamp() })
    return
  }
  // Demo: guarda só metadados + prévia local; nada sai do navegador.
  const foto = await new Promise((ok) => {
    const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(arquivo)
  })
  const atuais = await listarProjetos()
  const novo = { id: String(Date.now()), titulo, ambiente, foto }
  try { localStorage.setItem(CHAVE, JSON.stringify([novo, ...atuais])) }
  catch { throw new Error('Foto grande demais para o modo demonstração. Com o Firebase ligado, vai para o Storage.') }
}
