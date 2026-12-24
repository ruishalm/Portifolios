# Nosso Lar Móveis e Modulados — Proposta de site

Site em React + Vite, CSS Modules em todos os componentes, acessibilidade
(skip link, foco visível, HTML semântico, `prefers-reduced-motion`, contraste).
Crédito no rodapé: feito por Rafa Munhoz.

Loja: Estrada das Lágrimas, 1898 — Sacomã, São Paulo. Desde 1980.
Entrega e montagem grátis. WhatsApp (11) 91517-3687.
Instagram: [@nosso_lar.moveis](https://www.instagram.com/nosso_lar.moveis/)
Horários: segunda a sábado 08:00–19:00; domingos e feriados 09:30–14:00.
Sem preços no site: valor é fechado no orçamento, como a loja já trabalha.

## Instância no Firebase único

Este site é a instância `siteId = nosso-lar-moveis` do projeto
**rafamunhozdev** (arquitetura completa no README da raiz do repo):

- Apresentação: `rafamunhozdev.web.app/nosso-lar-moveis/`, Painel do
  funcionário em `/admin` (ou `/painel`)
- Firestore: `sites/nosso-lar-moveis/projetos`, `funcionarios`, `cargos`,
  `fornecedores`; allowlist legada em `config/admins`, só bootstrap
- Storage: `sites/nosso-lar-moveis/projetos/`
- Auth: e-mail/senha por funcionário, sem botão de entrar com Google.
  `gerencia@gerencia.com` tem plenos poderes e cria as outras contas no
  painel, com cargo e senha provisória; primeiro acesso troca a senha.
  Permissões vivem em `funcionarios/{uid}` e as rules respeitam cada uma:
  contatar clientes, criar/apagar postagens, editar fornecedores,
  gerenciar equipe, plenos poderes

## Rodar sozinho (dev)

```bash
npm install
npm run dev
npm run build
```

Sem config Firebase, roda em **modo demonstração**: login é só visual e as
fotos ficam no navegador (localStorage segmentado por siteId).
Não é segurança de verdade.

## Ligar o Firebase de verdade

Passo a passo completo (config web do console, ativar e-mail/senha,
usuários, allowlist/claims, deploy) no **README da raiz do repo**.
Resumo: copiar `.env.example` para `.env` aqui (dev avulso) ou na raiz
(build de apresentação) e preencher com o `firebaseConfig` de
console.firebase.google.com/project/rafamunhozdev → Configurações do
projeto → Seus apps. Sem inventar valor: `apiKey`, `storageBucket`,
`messagingSenderId` e `appId` só existem lá.

As `firestore.rules`/`storage.rules` desta pasta são cópia das da raiz
(canônicas lá), para deploy avulso continuar possível.

## Instagram

A seção Instagram linka o perfil oficial. Feed embutido de verdade exige
token da Instagram Graph API (conta profissional) guardado em backend/Functions —
não colocar token no front. Até lá, a galeria de projetos cumpre esse papel
com as fotos que a própria loja sobe pelo `/admin`.

## Estrutura

- `src/components/` — Header, Hero, Ambientes, Galeria, ComoFunciona, Horarios, Instagram, Footer (cada um com seu `.module.css`)
- `src/components/painel/` — AbaPostagens, AbaEquipe, AbaFornecedores do Painel do funcionário
- `src/pages/` — Home e Admin (Painel do funcionário)
- `src/lib/firebase.js` — inicialização preguiçosa, só com config presente
- `src/lib/projetos.js` — projetos segmentados em `sites/{siteId}/projetos`
- `src/lib/painel.js` — sessão, cargos, equipe e fornecedores do painel
- `src/data/site.js` — `siteId`/`categoria` da instância + dados da loja
