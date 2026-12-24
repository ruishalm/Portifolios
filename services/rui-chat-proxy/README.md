# rui-chat-proxy (Cloud Run)

Proxy leve em Node.js 22 sem dependências externas para o assistente **Rui** no projeto `rafamunhozdev`.
A chave da Groq fica armazenada apenas no **Google Cloud Secret Manager** (`groq-api-key`), nunca no repositório nem no front-end.

## Endpoints

- `GET /health` — verificação de saúde.
- `POST /api/rui` — recebe `{ pergunta, contexto, historico }` e consulta a API da Groq (`qwen/qwen3.8-27b`).

No Firebase Hosting (`firebase.json`), a rota `/api/rui` encaminha direto para este serviço no Cloud Run (`us-central1`).

## Deploy ou atualização

```powershell
gcloud run deploy rui-chat-proxy `
  --source "services/rui-chat-proxy" `
  --project rafamunhozdev `
  --region us-central1 `
  --allow-unauthenticated `
  --service-account "firebase-adminsdk-fbsvc@rafamunhozdev.iam.gserviceaccount.com" `
  --set-secrets "GROQ_API_KEY=groq-api-key:latest" `
  --memory 256Mi `
  --max-instances 3
```

## Trocar a chave da Groq

```powershell
"SUA_CHAVE_NOVA" | gcloud secrets versions add groq-api-key --data-file=- --project=rafamunhozdev
```
