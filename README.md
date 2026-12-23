# Portfólios — Rafa Munhoz

Protótipos funcionais de sites (comerciais, individuais, agentes) num projeto
Firebase único, **`rafamunhozdev`**, apresentados por caminho:

```
rafamunhozdev.web.app/                    índice (futuro site principal do Rafa)
rafamunhozdev.web.app/nosso-lar-moveis/   Nosso Lar Móveis e Modulados
rafamunhozdev.web.app/<slug>/             próximo protótipo
```

## Como segmenta (um projeto, várias instâncias)

Cada protótipo tem um `siteId` (= slug da URL). Nada é compartilhado entre
instâncias além do projeto:

| Camada | Caminho |
|---|---|
| Repo | `<categoria>/<nome> - Proposta/` (ex.: `sites comerciais/nosso lar - Proposta/`) |
| URL | `rafamunhozdev.web.app/<siteId>/` e admin em `/<siteId>/admin` |
| Firestore | `sites/{siteId}/projetos/...`, `sites/{siteId}/config/admins` |
| Storage | `sites/{siteId}/projetos/...` |
| Auth | claim `sites: ["<siteId>"]`, ou e-mail na allowlist `sites/{siteId}/config/admins`; claim `admin: true` = dono, edita tudo |
| Hosting | rewrite `/<siteId>/**` → `/<siteId>/index.html` no `firebase.json` da raiz |

As rules canônicas são `firestore.rules` e `storage.rules` **da raiz**
(as cópias dentro de cada site são só pra deploy avulso; manter iguais).
Leitura da galeria/fotos é pública; escrita só de quem edita aquele site.
Fora de `sites/` o cliente não acessa nada.

Registro dos protótipos: `sites.json` (slug, nome, categoria, pasta).
É ele que o build de apresentação lê.

## Build e deploy de apresentação

```bash
cp .env.example .env   # preencher com a config web do console (abaixo)
npm run build          # monta dist/<slug>/ de cada site + índice na raiz
firebase deploy        # Hosting + rules (precisa firebase-tools logado)
npm run deploy:rules   # só as rules
```

Sem `.env` preenchido, builda igual, mas cada site roda em **modo
demonstração** (admin só visual, dados no navegador).

## O que falta colar do console Firebase (uma vez)

Projeto: https://console.firebase.google.com/project/rafamunhozdev
(Hosting, Firestore, Storage e Authentication já habilitados.)

1. **Config web**: engrenagem ⚙ Configurações do projeto → *Seus apps*.
   Se não houver app da Web, criar um (`</>`, apelido qualquer, **sem**
   marcar Hosting — o Hosting já existe). Copiar o objeto `firebaseConfig`
   para o `.env` da raiz (modelo em `.env.example`): `apiKey`, `authDomain`,
   `projectId`, `storageBucket`, `messagingSenderId`, `appId`.
   Conferir o `storageBucket` exato no console (projeto novo costuma ser
   `rafamunhozdev.firebasestorage.app`).
2. **Login e-mail/senha**: Authentication → *Sign-in method* → ativar
   **E-mail/senha**. Depois *Users* → adicionar o usuário do Rafa e,
   quando for entregar, o usuário da loja.
3. **Permissão por site** (escolher um caminho, ou os dois):
   - *Allowlist (sem código)*: Firestore → criar coleção `sites` →
     documento `nosso-lar-moveis` → subcoleção `config` → documento
     `admins` → campo `emails` (array) com os e-mails que editam o site.
   - *Custom claim*: `scripts/set-claims.mjs` (instruções no arquivo;
     precisa da chave de service account, que nunca vai pro git).
     `node scripts/set-claims.mjs <email> nosso-lar-moveis` ou `--admin`
     pro dono. Depois disso a pessoa sai e entra de novo no `/admin`.
4. **Publicar rules e site**: `firebase login` (uma vez) e
   `npm run deploy` na raiz. Testar `rafamunhozdev.web.app/nosso-lar-moveis/`
   e o `/admin` postando uma foto — ela tem que cair em
   Firestore `sites/nosso-lar-moveis/projetos` e Storage
   `sites/nosso-lar-moveis/projetos/`.

## Adicionar um protótipo novo

1. Copiar uma pasta de site existente para a categoria certa
   (`sites comerciais/`, depois `sites individuais/`, `agentes/`...) e
   trocar conteúdo/dados. Em `src/data/site.js`, trocar `siteId` e
   `categoria` — é isso que segmenta Firestore, Storage e Auth.
2. Registrar no `sites.json`: `slug` (= siteId), `nome`, `categoria`, `pasta`.
3. Adicionar o rewrite no `firebase.json` da raiz:
   `{ "source": "/<slug>/**", "destination": "/<slug>/index.html" }`
   **antes** do rewrite `**` final.
4. No console: semear `sites/<slug>/config/admins` (ou claim) com quem
   edita o site novo. Nenhuma rule nova é necessária — elas já são por siteId.
5. `npm run build` e conferir `dist/<slug>/`; deploy quando for apresentar.

## Site principal

Quando o site do Rafa existir, ele toma a raiz (`dist/index.html` deixa de
ser o índice gerado pelo `scripts/build-all.mjs`) e os protótipos seguem
nos caminhos deles, sem mudar URL de apresentação.
