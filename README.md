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

## Padrão dos protótipos (`AGENTS.md`)

As regras de código e UI para todos os protótipos estão formalizadas em
[`AGENTS.md`](AGENTS.md). Resumo:

- **React + Vite + CSS Modules** em todos os componentes e páginas.
- **Mobile-first obrigatório** (`@media (min-width: ...)` apenas para expandir).
- **Acessibilidade** (HTML semântico, skip link, `:focus-visible`, `prefers-reduced-motion`).
- **Crédito no rodapé**: `criado por Rafa Munhoz` em todos os protótipos (exceto no site principal da raiz).
- **URLs de apresentação**: sempre `rafamunhozdev.web.app/<slug>/` com `slug` limpo em `kebab-case`.

## Build e deploy de apresentação

```bash
cp .env.example .env   # preencher com a config web do console (abaixo)
npm run build          # monta dist/<slug>/ de cada site + índice na raiz
firebase deploy        # Hosting + rules (precisa firebase-tools logado)
npm run deploy:rules   # só as rules
```

Sem `.env` preenchido, builda igual, mas cada site roda em **modo
demonstração** (admin só visual, dados no navegador).

## Estado do projeto Firebase (configurado em 23/dez/2026)

Projeto: https://console.firebase.google.com/project/rafamunhozdev

- **App Web** `rafamunhozdev-web` criado; `firebaseConfig` copiado para o
  `.env` da raiz (modelo em `.env.example`). A config web é pública por
  desenho — ela vai embutida no JS publicado e a segurança é das rules —
  mas por convenção deste repo o `.env` fica fora do git; os valores se
  recuperam no console em Configurações do projeto → Seus apps.
  `authDomain`/`projectId`: `rafamunhozdev.firebaseapp.com` /
  `rafamunhozdev`; `storageBucket`: `rafamunhozdev.firebasestorage.app`.
- **Authentication**: Google e E-mail/senha ativos. Usuário da loja só
  na entrega.
- **Firestore**: região `southamerica-east1`, com allowlist semeada em
  `sites/nosso-lar-moveis/config/admins` (`emails` com o e-mail do Rafa).
  Alternativa/complemento: custom claim via `scripts/set-claims.mjs`
  (precisa da chave de service account, que nunca vai pro git):
  `node scripts/set-claims.mjs <email> nosso-lar-moveis` ou `--admin`
  pro dono. Depois disso a pessoa sai e entra de novo no `/admin`.
- **Hosting**: ativo, aguardando o primeiro deploy.
- **Publicar rules e site**: `firebase login` (uma vez, na máquina do
  Rafa) e `npm run deploy` na raiz. Testar
  `rafamunhozdev.web.app/nosso-lar-moveis/` e o `/admin` postando uma
  foto — ela tem que cair em Firestore `sites/nosso-lar-moveis/projetos`
  e Storage `sites/nosso-lar-moveis/projetos/`.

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
