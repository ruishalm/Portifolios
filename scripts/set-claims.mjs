// Custom claims do Auth, segmentadas por site (alternativa à allowlist).
// Uso (na raiz do repo):
//   npm install --save-dev firebase-admin   (uma vez)
//   GOOGLE_APPLICATION_CREDENTIALS=/caminho/service-account.json \
//     node scripts/set-claims.mjs loja@exemplo.com.br nosso-lar-moveis
//   node scripts/set-claims.mjs rafa@exemplo.com.br --admin
// A service account sai do console: Configurações do projeto >
// Contas de serviço > Gerar nova chave privada. NUNCA commitar essa chave.
// Depois de mudar claim, o usuário precisa sair e entrar de novo no /admin.
import { readFileSync } from 'node:fs'

const [email, ...alvos] = process.argv.slice(2)
if (!email || alvos.length === 0) {
  console.error('Uso: node scripts/set-claims.mjs <email> <slug> [slug...] | --admin')
  process.exit(1)
}
let admin
try { admin = (await import('firebase-admin')).default }
catch { console.error('Falta o firebase-admin: npm install --save-dev firebase-admin'); process.exit(1) }

admin.initializeApp({ projectId: 'rafamunhozdev' })
const usuario = await admin.auth().getUserByEmail(email)
const atuais = usuario.customClaims || {}
const claims = alvos.includes('--admin')
  ? { ...atuais, admin: true }
  : { ...atuais, sites: [...new Set([...(atuais.sites || []), ...alvos])] }
await admin.auth().setCustomUserClaims(usuario.uid, claims)
console.log(email, '->', JSON.stringify(claims))
