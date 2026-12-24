# Proxy de Chat - Rafa Munhoz

Cloudflare Worker responsável por intermediar as consultas do assistente comercial com a API da Groq sem expor a chave no front-end.

## Publicação

Acesse a pasta do worker:

```bash
cd workers/chat-proxy
```

1. Faça login na Cloudflare:

```bash
npx wrangler login
```

2. Cadastre a chave da Groq como segredo no Worker:

```bash
npx wrangler secret put GROQ_API_KEY
```

3. Publique o Worker:

```bash
npx wrangler deploy
```

4. Copie a URL publicada do Worker e preencha a variável `VITE_CHAT_API_URL` no arquivo `.env` da raiz do repositório:

```env
VITE_CHAT_API_URL=https://rafamunhoz-chat-proxy.<seu-subdominio>.workers.dev
```
