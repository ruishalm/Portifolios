# Regras do Projeto — Portfólios Rafa Munhoz

Estas regras valem para **todos os protótipos e sites** deste repositório (exceto onde indicado).

## 1. Stack e Estrutura de Pastas
- **React + Vite** seguindo a estrutura do modelo em `sites comerciais/nosso lar - Proposta/`:
  - `src/components/` — componentes reutilizáveis e seções da página
  - `src/pages/` — páginas/rotas (ex.: `Home.jsx`, `Admin.jsx`)
  - `src/data/site.js` — `siteId`, `categoria` e dados estáticos do cliente/projeto
  - `src/lib/` — integrações (ex.: `firebase.js` com inicialização preguiçosa e fallback em modo demonstração)
- **CSS Modules obrigatório**: todo componente e página deve ter seu próprio `*.module.css` (`Componente.jsx` + `Componente.module.css`).
- **Sem libs de UI pesadas por padrão**: evitar Tailwind, MUI, Bootstrap ou similares; manter CSS Modules puro e bundle leve para carregar rápido no 4G.
- `src/index.css` global fica restrito ao mínimo: `box-sizing`, reset básico de `body`, fontes, tokens globais, `:focus-visible` e `prefers-reduced-motion`.
- **Rotas e assets em subpasta**: todo link interno, `BrowserRouter` (`basename`) e caminho de asset deve respeitar `import.meta.env.BASE_URL`, para nunca quebrar quando servido em `/<slug>/`.
- **SEO / Open Graph (prévia no WhatsApp)**: todo `index.html` deve ter `<title>`, `meta[name="description"]`, `og:title`, `og:description` e `og:image` preenchidos com os dados do cliente.

## 2. Mobile-First (Regra Obrigatória)
- **Tudo deve ser construído Mobile-First**: os estilos base (fora de media queries) devem funcionar perfeitamente em telas pequenas (320px–480px).
- Para adaptar a telas maiores (tablet/desktop), usar **apenas `@media (min-width: ...)`** — nunca estruturar layout pensando primeiro em desktop.
- Garantir **zero scroll horizontal** no mobile, áreas de toque confortáveis (mínimo ~44px de altura/área clicável em botões e links) e layouts fluidos (`clamp()`, `flex-wrap`, `grid` responsivo).

## 3. Acessibilidade (SEMPRE Obrigatória)
- HTML semântico (`header`, `main`, `section`, `footer`, `address`, headings em ordem sem pular níveis).
- Skip link (`Pular para o conteúdo`), foco visível (`:focus-visible`), suporte a `prefers-reduced-motion` e bom contraste de cores (WCAG AA).
- Navegação completa por teclado (`Tab`, `Enter`, `Esc` em modais/menus) e `aria-label` quando o texto visível não for suficiente.
- Imagens com `alt` descritivo (ou `alt=""` se puramente decorativa) e carregamento otimizado (`loading="lazy"` fora da dobra inicial).

## 4. UX, Design e Redação (Padrão Obrigatório)
- **Tema Claro e Escuro obrigatório**: todo site deve oferecer tema claro e tema escuro funcionais, respeitando `prefers-color-scheme` e salvando a escolha do visitante.
- **Skeleton Loading obrigatório**: nunca usar tela em branco ou spinner genérico para carregamento de listas, cards ou consultas; usar skeletons com dimensões reservadas.
- **Quatro estados e zero silent error**: toda operação assíncrona ou de dados deve tratar explicitamente `loading` (skeleton), `empty` (estado vazio claro), `error` (mensagem humana + ação de tentar novamente — **nunca erro silencioso**) e `success` (feedback visível).
- **Seguro para daltonismo**: nunca comunicar estado, status ou erro apenas por cor; sempre combinar cor + ícone vetorial + texto ou borda/padrão distinto, mantendo contraste forte de luminância (WCAG AA ou superior).
- **Zero pulo de layout (CLS)**: reservar altura ou `aspect-ratio` em imagens, mídia e skeletons para impedir deslocamento visual durante o carregamento.
- **Sem emojis**: nunca usar emojis em interfaces, botões, títulos ou textos dos sites; quando houver necessidade de apoio visual, usar ícones vetoriais limpos (SVG).
- **Redação direta e decidida**: escolher um único termo claro para cada título, botão ou rótulo; evitar parênteses com nome alternativo (`texto (texto alternativo)`, `Nome (Outro Nome)`) e termos dobrados com barra (`Nome/OutroNome`).
- **Texto enxuto estilo Caveman**: frases curtas, secas e diretas; evitar textos longos, descrições redundantes e cards superexplicativos.

## 5. Verificação Obrigatória (Nunca entregar sem checar)
- **Sempre testar se não quebrou** após criar ou editar qualquer site/componente:
  1. Rodar `npm run build` na raiz (ou `npm run build` na pasta do site) e confirmar build limpo sem erros.
  2. Conferir que rotas e assets respeitam a subpasta `/<slug>/` (`import.meta.env.BASE_URL` / `BrowserRouter` com `basename`, se aplicável).
  3. Validar no viewport mobile (ex.: 360px de largura) que não há scroll horizontal, texto cortado ou botão quebrado, e testar navegação básica por teclado/foco.

## 6. Crédito no Rodapé
- Todo protótipo deve incluir no `<footer>` o crédito **`criado por Rafa Munhoz`** (ou `feito por Rafa Munhoz`, conforme o modelo).
- **Exceção**: o site principal do Rafa na raiz (`rafamunhozdev.web.app/`), quando for criado.

## 7. Apresentação, Slugs e Segmentação Firebase
- Os protótipos são sempre apresentados em **`https://rafamunhozdev.web.app/<slug>/`**.
- Use sempre um `<slug>` limpo, profissional e em `kebab-case` (ex.: `nosso-lar-moveis`).
- O `siteId` em `src/data/site.js` deve ser idêntico ao `<slug>` da URL, garantindo isolamento no projeto único `rafamunhozdev`:
  - Firestore: `sites/{siteId}/...`
  - Storage: `sites/{siteId}/...`
  - Auth: claim `sites: ["<siteId>"]` ou allowlist `sites/{siteId}/config/admins`
- Ao criar um novo protótipo:
  1. Registrar em `sites.json`.
  2. Adicionar o rewrite `/<slug>/**` → `/<slug>/index.html` em `firebase.json` (antes do `**`).
  3. Garantir que funcione em **modo demonstração** caso não haja `.env` configurado.
- **Segurança**: nunca expor chaves privadas, tokens de API (ex.: Instagram Graph API) ou service accounts no front-end ou no Git.

## 8. Fluxo de Branches e Commits (Git Flow)
- **Commits atômicos**: cada commit deve representar uma mudança lógica única e coesa.
- **Para protótipos (`<slug>`)**:
  1. Criar `feat/<slug>-<feature>` (ou `fix/<slug>-<ajuste>`) a partir de `<slug>-dev`.
  2. Mergear com `--no-ff` em `<slug>-dev` para integração e testes (permite reverter a feature inteira com `git revert -m 1 <hash>`).
  3. Mergear em `<slug>-main` após validar `npm run build`, mobile e acessibilidade.
  4. Mergear em `main` para publicação unificada (sincronizando `sites.json` e `firebase.json` com a `main` antes).
- **Para o site principal (`rafamunhozdev.web.app/`)**:
  - `feat/<feature>` (commits atômicos) → `dev` → `main`.
- **Higiene**: não commitar diretamente na `main` e remover a branch `feat/...` após o merge.

## 9. Painel do Funcionário (Padrão para Sites com Admin)
Todo site portfólio ou protótipo que possuir painel administrativo (`/admin`) deve seguir este padrão:
- **3 abas**: `Postagens`, `Equipe` e `Fornecedores`.
- **Gerência com plenos poderes**: cria contas de funcionários com senha provisória; no primeiro acesso o sistema obriga a troca de senha.
- **Cargos reutilizáveis**: cadastro de cargo com nome e níveis de acesso configuráveis, incluindo a opção de plenos poderes.
- **Permissões granulares**: contatar clientes, criar postagens e apagar postagens.
- **Fornecedores**: lista organizada com telefones úteis.
- **Login limpo e mobile-first**: sem botão de login com Google no admin; interface totalmente mobile-first.
- **Bancada de demonstração (modo demo sem segredo)**: `gerente@gerencia.com` / `gerente` (plenos poderes) e `atendente@gerencia.com` / `atendente` (acesso restrito).
