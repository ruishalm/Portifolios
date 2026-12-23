import { firebaseConfigurado, getFirebase } from './firebase.js'
const CHAVE = 'nosso-lar-projetos-demo'
export async function listarProjetos() {
  if (firebaseConfigurado) {
    const { db, fsMod } = await getFirebase()
    const q = fsMod.query(fsMod.collection(db, 'projetos'), fsMod.orderBy('criadoEm', 'desc'))
    const snap = await fsMod.getDocs(q)
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
  }
  try { return JSON.parse(localStorage.getItem(CHAVE)) || [] } catch { return [] }
}
export async function publicarProjeto({ titulo, ambiente, arquivo }) {
  if (firebaseConfigurado) {
    const { db, storage, fsMod, stMod } = await getFirebase()
    const ref = stMod.ref(storage, `projetos/${Date.now()}-${arquivo.name}`)
    await stMod.uploadBytes(ref, arquivo)
    const foto = await stMod.getDownloadURL(ref)
    await fsMod.addDoc(fsMod.collection(db, 'projetos'),
      { titulo, ambiente, foto, criadoEm: fsMod.serverTimestamp() })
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
