# Nosso Lar Móveis e Modulados — Proposta de site

Site em React + Vite, CSS Modules em todos os componentes, acessibilidade
(skip link, foco visível, HTML semântico, `prefers-reduced-motion`, contraste).

Loja: Estrada das Lágrimas, 1898 — Sacomã, São Paulo. Desde 1980.
Entrega e montagem grátis. WhatsApp (11) 91517-3687.
Instagram: [@nosso_lar.moveis](https://www.instagram.com/nosso_lar.moveis/)
Horários: segunda a sábado 08:00–19:00; domingos e feriados 09:30–14:00.
Sem preços no site: valor é fechado no orçamento, como a loja já trabalha.

## Rodar

```bash
npm install
npm run dev
npm run build
```

## Área da loja (`/admin`)

Rota própria para a loja postar fotos de projetos entregues (título, ambiente e foto).
Sem Firebase configurado, roda em **modo demonstração**: login é só visual e as
fotos ficam no navegador (localStorage), sem sair do aparelho. Não é segurança de verdade.

## Ligar o Firebase de verdade

1. Criar projeto no Firebase, ativar **Authentication** (e-mail/senha),
   **Firestore** e **Storage**.
2. Copiar `.env.example` para `.env` e preencher as chaves `VITE_FIREBASE_*`
   (configuração web do projeto — não é segredo, mas não commitar `.env`).
3. Criar o usuário da loja no Authentication.
4. Publicar `firestore.rules` e `storage.rules` (leitura pública da galeria,
   escrita só para usuário logado). Trocar o e-mail placeholder nas regras
   pelo e-mail real da loja antes de publicar.
5. `firebase deploy` (Hosting já configurado em `firebase.json`, com rewrite
   para `/admin` funcionar).

Com as variáveis preenchidas, o `/admin` passa a usar login real, upload para
o Storage e registro no Firestore; a galeria lê do Firestore.

## Instagram

A seção Instagram linka o perfil oficial. Feed embutido de verdade exige
token da Instagram Graph API (conta profissional) guardado em backend/Functions —
não colocar token no front. Até lá, a galeria de projetos cumpre esse papel
com as fotos que a própria loja sobe pelo `/admin`.

## Estrutura

- `src/components/` — Header, Hero, Ambientes, Galeria, ComoFunciona, Horarios, Instagram, Footer (cada um com seu `.module.css`)
- `src/pages/` — Home e Admin
- `src/lib/firebase.js` — inicialização preguiçosa, só com config presente
- `src/lib/projetos.js` — leitura/escrita de projetos (Firestore ou demo local)
- `src/data/site.js` — dados da loja num lugar só
