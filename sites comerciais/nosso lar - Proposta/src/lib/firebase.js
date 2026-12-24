// Inicialização preguiçosa: sem VITE_FIREBASE_* o site roda em modo demonstração.
const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}
// Exportada pro painel criar conta de funcionário num app secundário do
// Auth (ver lib/painel.js) sem deslogar quem está gerenciando.
export const firebaseConfig = config
export const firebaseConfigurado = Boolean(config.apiKey && config.projectId)
let cache = null
export async function getFirebase() {
  if (!firebaseConfigurado) return null
  if (cache) return cache
  const [{ initializeApp }, auth, firestore, storage] = await Promise.all([
    import('firebase/app'), import('firebase/auth'),
    import('firebase/firestore'), import('firebase/storage'),
  ])
  const app = initializeApp(config)
  cache = { app, auth: auth.getAuth(app), db: firestore.getFirestore(app),
            storage: storage.getStorage(app), authMod: auth, fsMod: firestore, stMod: storage }
  return cache
}
