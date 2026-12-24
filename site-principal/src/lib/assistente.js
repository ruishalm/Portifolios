import { baseConhecimento } from '../data/conhecimento.js'
import { perfil } from '../data/site.js'

const CHAT_API_URL = String(import.meta.env.VITE_CHAT_API_URL || '').trim()
const TIMEOUT_MS = 12000

function normalizarTexto(texto) {
  return String(texto || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9.\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function iaExternaConfigurada() {
  return Boolean(CHAT_API_URL)
}

export function buscarContextoLocal(pergunta, limite = 3) {
  const normalizada = normalizarTexto(pergunta)
  if (!normalizada) return []

  const tokens = normalizada.split(' ').filter((palavra) => palavra.length >= 2)

  const pontuados = baseConhecimento
    .map((chunk) => {
      let score = 0
      const tituloNorm = normalizarTexto(chunk.titulo)
      const conteudoNorm = normalizarTexto(chunk.conteudo)

      for (const kw of chunk.palavrasChave) {
        const kwNorm = normalizarTexto(kw)
        if (!kwNorm) continue
        if (normalizada.includes(kwNorm)) {
          score += kwNorm.includes(' ') ? 6 : 4
        } else {
          for (const token of tokens) {
            if (kwNorm === token) score += 3
            else if (token.length >= 4 && kwNorm.includes(token)) score += 1.5
          }
        }
      }

      for (const token of tokens) {
        if (tituloNorm.includes(token)) score += 2
        if (token.length >= 4 && conteudoNorm.includes(token)) score += 0.5
      }

      return { chunk, score }
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)

  return pontuados.slice(0, limite).map((item) => item.chunk)
}

function montarRespostaLocal(trechos) {
  if (trechos.length === 0) {
    return {
      texto: `Não encontrei uma resposta exata na base oficial para essa dúvida. Você pode testar outra pergunta ou falar direto com Rafa Munhoz no WhatsApp ${perfil.whatsappExibicao} para alinhar o escopo.`,
      origem: 'local',
      fontes: [],
    }
  }

  const principal = trechos[0]
  const complementar = trechos[1]
  const partes = [principal.conteudo]

  if (complementar) {
    partes.push(`Complemento sobre ${complementar.titulo.toLowerCase()}: ${complementar.conteudo}`)
  }

  return {
    texto: partes.join('\n\n'),
    origem: 'local',
    fontes: trechos.map((item) => item.titulo),
  }
}

export async function responderAssistente(pergunta, historico = [], usarApenasLocal = false) {
  const textoLimpo = String(pergunta || '').trim()
  if (!textoLimpo) {
    throw new Error('Escreva uma dúvida antes de enviar.')
  }

  const trechos = buscarContextoLocal(textoLimpo, 3)

  if (!usarApenasLocal && CHAT_API_URL) {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)

    try {
      const resposta = await fetch(CHAT_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          pergunta: textoLimpo,
          contexto: trechos.map((item) => `${item.titulo}: ${item.conteudo}`),
          historico: historico
            .slice(-6)
            .map((msg) => ({ role: msg.papel === 'usuario' ? 'user' : 'assistant', content: msg.texto })),
        }),
      })

      if (!resposta.ok) {
        let mensagemErro = 'O assistente externo não respondeu agora.'
        try {
          const erroJson = await resposta.json()
          if (erroJson && erroJson.erro) mensagemErro = erroJson.erro
        } catch {
          // Mantem mensagem padrao clara.
        }
        throw new Error(mensagemErro)
      }

      const dados = await resposta.json()
      if (!dados || typeof dados.resposta !== 'string' || !dados.resposta.trim()) {
        throw new Error('O assistente retornou uma resposta vazia.')
      }

      return {
        texto: dados.resposta.trim(),
        origem: 'ia',
        fontes: trechos.map((item) => item.titulo),
      }
    } catch (erro) {
      if (erro?.name === 'AbortError') {
        throw new Error('O assistente demorou demais para responder.')
      }
      throw erro
    } finally {
      clearTimeout(timer)
    }
  }

  await new Promise((resolve) => setTimeout(resolve, 420))
  return montarRespostaLocal(trechos)
}
