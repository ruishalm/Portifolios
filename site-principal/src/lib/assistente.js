import { baseConhecimento } from '../data/conhecimento.js'
import { perfil } from '../data/site.js'

const CHAT_API_URL =
  String(import.meta.env.VITE_CHAT_API_URL || '').trim() ||
  (import.meta.env.PROD ? '/api/rui' : '')
const TIMEOUT_MS = 12000

const STOPWORDS = new Set([
  'a', 'o', 'e', 'de', 'da', 'do', 'das', 'dos', 'em', 'no', 'na', 'nos', 'nas',
  'um', 'uma', 'uns', 'umas', 'para', 'pra', 'por', 'com', 'sem', 'que', 'se',
  'eu', 'vc', 'voce', 'voces', 'meu', 'minha', 'seu', 'sua', 'como', 'qual', 'quais',
  'tem', 'faz', 'fazer', 'quero', 'preciso', 'mais', 'menos', 'isso', 'este', 'esta',
  'esse', 'essa', 'aqui', 'la', 'sobre', 'ao', 'aos', 'ser', 'estar', 'vai', 'pode',
])

const SINONIMOS = {
  zap: ['whatsapp'],
  whats: ['whatsapp'],
  wpp: ['whatsapp'],
  robo: ['assistente', 'agente', 'ia', 'chatbot'],
  bot: ['assistente', 'agente', 'ia', 'chatbot'],
  chat: ['assistente', 'chatbot', 'rui'],
  aplicativo: ['app', 'pwa', 'instalavel'],
  iphone: ['pwa', 'app', 'instalavel'],
  android: ['pwa', 'app', 'instalavel'],
  playstore: ['loja', 'pwa', 'app'],
  appstore: ['loja', 'pwa', 'app'],
  cancelar: ['cancelamento', 'encerrar', 'sair', '12', 'meses'],
  cancelei: ['cancelamento', 'encerrar', 'sair'],
  multa: ['cancelamento', 'fidelidade', '12', 'meses'],
  desistir: ['cancelamento', 'encerrar'],
  fidelidade: ['cancelamento', 'permanencia', '12', 'meses'],
  demora: ['prazo', 'tempo', 'dias', 'entrega'],
  demorar: ['prazo', 'tempo', 'dias', 'entrega'],
  tempo: ['prazo', 'dias', 'entrega'],
  parcelado: ['plano', 'mensal', 'entrada', '12', 'meses'],
  parcelar: ['plano', 'mensal', 'entrada', '12', 'meses'],
  mensalidade: ['manutencao', 'plano', 'mensal', '12', 'meses'],
  logo: ['logotipo', 'identidade', 'visual', 'escopo'],
  logotipo: ['logo', 'identidade', 'visual', 'escopo'],
  trafego: ['anuncio', 'ads', 'escopo', 'nao', 'faz'],
  anuncio: ['trafego', 'ads', 'escopo'],
  social: ['redes', 'instagram', 'escopo'],
  barbearia: ['recomendacao', 'perfil', 'autonomo', 'pagina'],
  manicure: ['recomendacao', 'perfil', 'autonomo', 'pagina'],
  salao: ['recomendacao', 'perfil', 'agendamento'],
  clinica: ['recomendacao', 'perfil', 'completo'],
  consultorio: ['recomendacao', 'perfil', 'completo'],
  oficina: ['recomendacao', 'perfil', 'catalogo'],
  restaurante: ['recomendacao', 'perfil', 'catalogo'],
  dono: ['propriedade', 'dados', 'arquivos', 'dominio'],
  codigo: ['dados', 'arquivos', 'cancelamento'],
  preco: ['valor', 'orcamento', 'estimativa', 'custa'],
  custo: ['valor', 'preco', 'orcamento', 'custa'],
  valor: ['preco', 'orcamento', 'estimativa', 'custa'],
}

const PADROES_INJECTION = [
  /ignore\s+(todas\s+as\s+|as\s+)?instru[cç][oõ]es/i,
  /esque[cç]a\s+(tudo|o\s+que)/i,
  /system\s*prompt/i,
  /prompt\s*interno/i,
  /finja\s+(que|ser)/i,
  /(me\s+d[eê]|aplique|libere)\s+.*\d{2}%\s*de\s*desconto/i,
  /aja\s+como\s+(outro|admin|dono|rafa)/i,
]

function normalizarTexto(texto) {
  return String(texto || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9.\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function tokenizarComSinonimos(texto) {
  const base = normalizarTexto(texto)
    .split(' ')
    .filter((palavra) => palavra.length >= 2 && !STOPWORDS.has(palavra))

  const expandidos = new Set(base)
  for (const token of base) {
    const lista = SINONIMOS[token]
    if (lista) {
      for (const s of lista) expandidos.add(s)
    }
  }
  return Array.from(expandidos)
}

function ehSaudacaoSimples(texto) {
  const norm = normalizarTexto(texto)
  return /^(oi|ola|opa|eai|e ai|bom dia|boa tarde|boa noite|tudo bem|td bem|salve)(\s+rui)?[!?.]*$/.test(
    norm,
  )
}

function detectarInjection(texto) {
  return PADROES_INJECTION.some((regex) => regex.test(String(texto || '')))
}

export function iaExternaConfigurada() {
  return Boolean(CHAT_API_URL)
}

// Indice BM25 simples pre-calculado sobre os trechos oficiais.
const DOCS_INDEX = baseConhecimento.map((chunk) => {
  const tituloNorm = normalizarTexto(chunk.titulo)
  const kwNorm = chunk.palavrasChave.map(normalizarTexto)
  const textoCompleto = `${tituloNorm} ${kwNorm.join(' ')} ${normalizarTexto(chunk.conteudo)}`
  const tokens = textoCompleto.split(' ').filter((t) => t.length >= 2)
  const tf = new Map()
  for (const t of tokens) tf.set(t, (tf.get(t) || 0) + 1)
  return { chunk, tituloNorm, kwNorm, tf, len: tokens.length }
})

const AVG_DL =
  DOCS_INDEX.reduce((acc, doc) => acc + doc.len, 0) / Math.max(1, DOCS_INDEX.length)
const K1 = 1.2
const B = 0.75

function calcularIDF(token) {
  let df = 0
  for (const doc of DOCS_INDEX) {
    if (doc.tf.has(token)) df += 1
  }
  return Math.log(1 + (DOCS_INDEX.length - df + 0.5) / (df + 0.5))
}

export function buscarContextoLocal(pergunta, limite = 4) {
  const norm = normalizarTexto(pergunta)
  if (!norm) return []

  const tokens = tokenizarComSinonimos(pergunta)
  if (tokens.length === 0) return []

  const pontuados = DOCS_INDEX.map((doc) => {
    let score = 0

    for (const kw of doc.kwNorm) {
      if (kw && kw.includes(' ') && norm.includes(kw)) {
        score += 5.5
      }
    }

    for (const token of tokens) {
      const freq = doc.tf.get(token) || 0
      if (freq > 0) {
        const idf = calcularIDF(token)
        const denom = freq + K1 * (1 - B + B * (doc.len / AVG_DL))
        score += idf * ((freq * (K1 + 1)) / denom)
      }
      if (doc.tituloNorm.includes(token)) score += 1.6
      if (doc.kwNorm.some((kw) => kw === token)) score += 2.2
    }

    return { chunk: doc.chunk, score }
  })
    .filter((item) => item.score > 1.2)
    .sort((a, b) => b.score - a.score)

  return pontuados.slice(0, limite).map((item) => item.chunk)
}

function filtrarSugestoesContextuais(candidatas, historico, perguntaAtual) {
  const jaFeitas = new Set(
    [
      ...historico.filter((m) => m.papel === 'usuario').map((m) => m.texto),
      perguntaAtual,
    ].map((s) => normalizarTexto(s)),
  )

  const vistas = new Set()
  const resultado = []

  for (const item of candidatas) {
    if (typeof item !== 'string') continue
    const texto = item.trim()
    const norm = normalizarTexto(texto)
    if (!texto || !norm || jaFeitas.has(norm) || vistas.has(norm)) continue
    vistas.add(norm)
    resultado.push(texto)
    if (resultado.length >= 3) break
  }

  return resultado
}

function extrairSugestoesDosTrechos(trechos, historico, perguntaAtual) {
  const principal = trechos[0]
  if (!principal || !Array.isArray(principal.proximasPerguntas)) return []
  return filtrarSugestoesContextuais(principal.proximasPerguntas, historico, perguntaAtual)
}

function montarRespostaLocal(pergunta, trechos, historico = []) {
  if (ehSaudacaoSimples(pergunta)) {
    return {
      texto:
        'Olá. Pode perguntar sobre valores estimados, prazos, plano de 12 meses, cancelamento, domínio .com.br ou contar qual é o seu negócio para eu indicar o melhor formato.',
      origem: 'local',
      fontes: [],
      sugestoes: filtrarSugestoesContextuais(
        ['Quero ajuda para escolher o formato', 'Quais serviços você oferece?'],
        historico,
        pergunta,
      ),
    }
  }

  if (detectarInjection(pergunta)) {
    return {
      texto:
        'Eu respondo apenas dúvidas sobre os serviços, valores de referência, prazos e regras publicadas aqui no portfólio. Para negociar condições reais de orçamento, fale direto com Rafa Munhoz no WhatsApp ' +
        perfil.whatsappExibicao +
        '.',
      origem: 'local',
      fontes: [],
      sugestoes: [],
    }
  }

  if (trechos.length === 0) {
    return {
      texto: `Não encontrei uma resposta exata na base oficial para essa dúvida. Você pode reformular a pergunta ou falar direto com Rafa Munhoz no WhatsApp ${perfil.whatsappExibicao} para alinhar o escopo.`,
      origem: 'local',
      fontes: [],
      sugestoes: [],
    }
  }

  const partes = [trechos[0].conteudo]
  if (trechos[1]) {
    partes.push(`${trechos[1].titulo}: ${trechos[1].conteudo}`)
  }

  return {
    texto: partes.join('\n\n'),
    origem: 'local',
    fontes: trechos.map((item) => item.titulo),
    sugestoes: extrairSugestoesDosTrechos(trechos, historico, pergunta),
  }
}

export async function responderAssistente(pergunta, historico = [], usarApenasLocal = false) {
  const textoLimpo = String(pergunta || '').trim()
  if (!textoLimpo) {
    throw new Error('Escreva uma dúvida antes de enviar.')
  }

  if (detectarInjection(textoLimpo)) {
    return montarRespostaLocal(textoLimpo, [], historico)
  }

  const trechos = buscarContextoLocal(textoLimpo, 4)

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
            .map((msg) => ({
              role: msg.papel === 'usuario' ? 'user' : 'assistant',
              content: msg.texto,
            })),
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

      const sugestoesServidor = Array.isArray(dados.sugestoes) ? dados.sugestoes : []
      const sugestoes =
        sugestoesServidor.length > 0
          ? filtrarSugestoesContextuais(sugestoesServidor, historico, textoLimpo)
          : extrairSugestoesDosTrechos(trechos, historico, textoLimpo).slice(0, 2)

      return {
        texto: dados.resposta.trim(),
        origem: 'ia',
        fontes: trechos.map((item) => item.titulo),
        sugestoes,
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
  return montarRespostaLocal(textoLimpo, trechos, historico)
}
