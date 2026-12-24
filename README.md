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
| URL | `rafamunhozdev.web.app/<siteId>/` e Painel do funcionário em `/<siteId>/admin` (ou `/painel`) |
| Firestore | `sites/{siteId}/projetos`, `funcionarios`, `cargos`, `fornecedores`, `config/admins` |
| Storage | `sites/{siteId}/projetos/...` |
| Auth | e-mail/senha por funcionário; permissões no documento `funcionarios/{uid}`; claim `admin: true` = dono, plenos poderes |
| Hosting | rewrite `/<siteId>/**` → `/<siteId>/index.html` no `firebase.json` da raiz |

As rules canônicas são `firestore.rules` e `storage.rules` **da raiz**
(as cópias dentro de cada site são só pra deploy avulso; manter iguais).
Leitura da galeria/fotos é pública. Escrita vale pela permissão do
funcionário naquele site (contatar clientes, criar/apagar postagens, editar
fornecedores, gerenciar equipe, plenos poderes), lida pelas rules do
documento `sites/{siteId}/funcionarios/{uid}`. Fora de `sites/` o cliente
não acessa nada.

## Painel do funcionário

Em `/<siteId>/admin`: abas Postagens, Equipe e Fornecedores. Login só por
e-mail e senha, sem botão Google. A conta `gerencia@gerencia.com` tem
plenos poderes sempre; ela cria as outras contas no próprio painel, com
cargo reutilizável (nome + níveis de acesso) e senha provisória — a pessoa
troca a senha no primeiro acesso. Criar conta não usa Cloud Function: um
app Firebase secundário e descartável cria o usuário sem derrubar a sessão
de quem gerencia, e o documento do funcionário nasce junto com as
permissões do cargo. Nada de allowlist manual por conta nova: a allowlist
`config/admins` virou só bootstrap do primeiro acesso de contas semeadas
no console. Remover acesso apaga o documento do funcionário; a conta no
Auth fica órfã e sem acesso a nada (apagar usuário do Auth exigiria
backend).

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

## Deploy automático (push na main)

`.github/workflows/deploy.yml`: todo push na `main` builda na raiz e
publica Hosting + rules de Firestore/Storage em
`rafamunhozdev.web.app`. Também dá pra rodar na mão em
GitHub → Actions → "Deploy rafamunhozdev" → Run workflow.
A config web `VITE_FIREBASE_*` fica no próprio workflow porque é
pública (vai no JS publicado; segurança é das rules).

Falta uma vez só, a chave da conta de serviço (nunca vai pro git nem
pro chat):

1. Console Firebase do projeto `rafamunhozdev` → engrenagem
   (Configurações do projeto) → aba **Contas de serviço** →
   **Gerar nova chave privada** → confirmar. Baixa um arquivo `.json`.
2. GitHub, repo `Portifolios` → **Settings** →
   **Secrets and variables** → **Actions** → **New repository secret**.
3. Name: `FIREBASE_SERVICE_ACCOUNT_RAFAMUNHOZDEV`. Secret: colar o
   conteúdo inteiro do `.json` baixado. **Add secret**.
4. Apagar o `.json` da máquina depois de colar.
5. GitHub → **Actions** → "Deploy rafamunhozdev" → **Run workflow**
   (ou qualquer push novo na `main`) e conferir verde.

Sem o secret, o workflow para no primeiro passo com essa instrução e
não publica nada.

## Estado do projeto Firebase (configurado em 23/dez/2026)

Projeto: https://console.firebase.google.com/project/rafamunhozdev

- **App Web** `rafamunhozdev-web` criado; `firebaseConfig` copiado para o
  `.env` da raiz (modelo em `.env.example`). A config web é pública por
  desenho — ela vai embutida no JS publicado e a segurança é das rules —
  mas por convenção deste repo o `.env` fica fora do git; os valores se
  recuperam no console em Configurações do projeto → Seus apps.
  `authDomain`/`projectId`: `rafamunhozdev.firebaseapp.com` /
  `rafamunhozdev`; `storageBucket`: `rafamunhozdev.firebasestorage.app`.
- **Authentication**: Google e E-mail/senha ativos. Contas da loja:
  `gerencia@gerencia.com` (plenos poderes) e `atendente@gerencia.com`,
  criadas em 23/dez/2026; no primeiro acesso ao painel cada uma troca a
  senha e o documento de funcionário é criado automaticamente.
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
4. No console: criar a conta `gerencia@gerencia.com` se ainda não existir
   e semear `sites/<slug>/config/admins` com quem faz o primeiro acesso.
   Nenhuma rule nova é necessária — elas já são por siteId.
5. `npm run build` e conferir `dist/<slug>/`; deploy quando for apresentar.

## Site principal

Quando o site do Rafa existir, ele toma a raiz (`dist/index.html` deixa de
ser o índice gerado pelo `scripts/build-all.mjs`) e os protótipos seguem
nos caminhos deles, sem mudar URL de apresentação.

## Regra geral

Mobile first em todos os sites.
