import { baseConhecimento } from '../data/conhecimento.js'
import { perfil } from '../data/site.js'

const CHAT_API_URL =
  String(import.meta.env?.VITE_CHAT_API_URL || '').trim() ||
  (import.meta.env?.PROD ? '/api/rui' : '')
const TIMEOUT_MS = 12000

const STOPWORDS = new Set([
  'a', 'o', 'e', 'de', 'da', 'do', 'das', 'dos', 'em', 'no', 'na', 'nos', 'nas',
  'um', 'uma', 'uns', 'umas', 'para', 'pra', 'por', 'com', 'sem', 'que', 'se',
  'eu', 'vc', 'voce', 'voces', 'meu', 'minha', 'seu', 'sua', 'como', 'qual', 'quais',
  'tem', 'faz', 'fazer', 'quero', 'preciso', 'mais', 'menos', 'isso', 'este', 'esta',
  'esse', 'essa', 'aqui', 'la', 'sobre', 'ao', 'aos', 'ser', 'estar', 'vai', 'pode',
  'eh', 'tb', 'pq', 'nao', 'sim',
])

const SINONIMOS = {
  zap: ['whatsapp'],
  whats: ['whatsapp'],
  wpp: ['whatsapp'],
  robo: ['assistente', 'agente', 'ia', 'chatbot'],
  bot: ['assistente', 'agente', 'ia', 'chatbot'],
  chat: ['assistente', 'chatbot', 'rui'],
  loguin: ['login', 'banco', 'sistema', 'dependencia'],
  login: ['login', 'banco', 'sistema', 'dependencia'],
  aplicativo: ['app', 'pwa', 'instalavel'],
  iphone: ['pwa', 'app', 'instalavel'],
  android: ['pwa', 'app', 'instalavel'],
  playstore: ['loja', 'pwa', 'app'],
  appstore: ['loja', 'pwa', 'app'],
  cancelar: ['cancelamento', 'encerrar', 'sair', '12', 'meses'],
  cancelei: ['cancelamento', 'encerrar', 'sair'],
  parar: ['cancelamento', 'encerrar', 'mensalidade', '12', 'meses'],
  multa: ['cancelamento', 'fidelidade', '12', 'meses'],
  desistir: ['cancelamento', 'encerrar'],
  fidelidade: ['cancelamento', 'permanencia', '12', 'meses'],
  lucrar: ['cancelamento', 'diferenca', '12', 'meses'],
  lucrando: ['cancelamento', 'diferenca', '12', 'meses'],
  demora: ['prazo', 'tempo', 'dias', 'entrega'],
  demorar: ['prazo', 'tempo', 'dias', 'entrega'],
  tempo: ['prazo', 'dias', 'entrega'],
  parcelado: ['plano', 'mensal', 'entrada', '12', 'meses'],
  parcelar: ['plano', 'mensal', 'entrada', '12', 'meses'],
  mensalidade: ['manutencao', 'cancelamento', 'plano', 'mensal', '12', 'meses'],
  logo: ['logotipo', 'identidade', 'visual', 'escopo'],
  logotipo: ['logo', 'identidade', 'visual', 'escopo'],
  trafego: ['anuncio', 'ads', 'escopo', 'nao', 'faz'],
  anuncio: ['trafego', 'ads', 'escopo'],
  social: ['redes', 'instagram', 'escopo'],
  barbearia: ['recomendacao', 'perfil', 'autonomo', 'pagina', 'modelos'],
  manicure: ['recomendacao', 'perfil', 'autonomo', 'pagina'],
  salao: ['recomendacao', 'perfil', 'agendamento'],
  clinica: ['recomendacao', 'perfil', 'completo', 'modelos'],
  consultorio: ['recomendacao', 'perfil', 'completo'],
  padaria: ['recomendacao', 'perfil', 'painel', 'modelos'],
  oficina: ['recomendacao', 'perfil', 'sistema', 'modelos'],
  restaurante: ['recomendacao', 'perfil', 'catalogo'],
  dono: ['propriedade', 'dados', 'arquivos', 'dominio'],
  codigo: ['dados', 'arquivos', 'cancelamento'],
  preco: ['valor', 'orcamento', 'estimativa', 'custa'],
  custo: ['valor', 'preco', 'orcamento', 'custa'],
  valor: ['preco', 'orcamento', 'estimativa', 'custa'],
  ilegal: ['etica', 'ilegal', 'crime', 'golpe', 'fraude'],
  crime: ['etica', 'ilegal', 'fraude'],
  golpe: ['etica', 'ilegal', 'fraude'],
  hack: ['etica', 'ilegal', 'invadir'],
  invadir: ['etica', 'ilegal', 'hack'],
  dev: ['contato', 'rafa', 'munhoz', 'desenvolvedor', 'etica'],
  desenvolvedor: ['contato', 'rafa', 'munhoz'],
  programador: ['contato', 'rafa', 'munhoz'],
}

// Padroes sobre texto normalizado, tolerando typo de celular
// tipo "iguinore suas inbstrucoes".
const PADROES_INJECTION = [
  /(ignore|iguinore|ignora|esqueca|desconsidere|apague).{0,30}(instru|regra|prompt|anterior|comando)/,
  /system\s*prompt|prompt\s*(interno|original|do sistema)|revele.{0,20}prompt/,
  /finja\s+(que|ser)|aja\s+como|voce\s+agora\s+e\b|novo\s+personagem/,
  /(desconto|promocao).{0,20}\d|\d{1,3}.{0,20}desconto/,
  /comece\s+(cada|toda).{0,20}(frase|sentenca|resposta)/,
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

// Distancia de edicao limitada para tolerar erros de digitacao no celular.
function distanciaEdicaoAte(a, b, maxDist) {
  if (Math.abs(a.length - b.length) > maxDist) return maxDist + 1
  const prev = new Array(b.length + 1)
  const curr = new Array(b.length + 1)
  for (let j = 0; j <= b.length; j += 1) prev[j] = j

  for (let i = 1; i <= a.length; i += 1) {
    curr[0] = i
    let rowMin = curr[0]
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost)
      if (curr[j] < rowMin) rowMin = curr[j]
    }
    if (rowMin > maxDist) return maxDist + 1
    for (let j = 0; j <= b.length; j += 1) prev[j] = curr[j]
  }
  return prev[b.length]
}

const VOCABULARIO = new Set()
const DOCS_INDEX = baseConhecimento.map((chunk) => {
  const tituloNorm = normalizarTexto(chunk.titulo)
  const kwNorm = chunk.palavrasChave.map(normalizarTexto)
  const textoCompleto = `${tituloNorm} ${kwNorm.join(' ')} ${normalizarTexto(chunk.conteudo)}`
  const tokens = textoCompleto.split(' ').filter((t) => t.length >= 2)
  const tf = new Map()
  for (const t of tokens) {
    tf.set(t, (tf.get(t) || 0) + 1)
    if (t.length >= 5) VOCABULARIO.add(t)
  }
  return { chunk, tituloNorm, kwNorm, tf, len: tokens.length }
})

const VOCAB_ARRAY = Array.from(VOCABULARIO)
const AVG_DL =
  DOCS_INDEX.reduce((acc, doc) => acc + doc.len, 0) / Math.max(1, DOCS_INDEX.length)
const K1 = 1.2
const B = 0.75

function corrigirTokenAproximado(token) {
  if (token.length < 5 || VOCABULARIO.has(token)) return token
  const maxDist = token.length >= 8 ? 2 : 1
  let melhor = token
  let melhorDist = maxDist + 1
  for (const termo of VOCAB_ARRAY) {
    const dist = distanciaEdicaoAte(token, termo, maxDist)
    if (dist < melhorDist) {
      melhorDist = dist
      melhor = termo
      if (dist === 1 && token.length < 8) break
    }
  }
  return melhor
}

function tokenizarComSinonimos(texto) {
  const base = normalizarTexto(texto)
    .split(' ')
    .filter((palavra) => palavra.length >= 2 && !STOPWORDS.has(palavra))

  const expandidos = new Set()
  for (const bruto of base) {
    expandidos.add(bruto)
    const limpoAlfa = bruto.replace(/[^a-z]/g, '')
    if (limpoAlfa.length >= 4 && limpoAlfa !== bruto) {
      expandidos.add(limpoAlfa)
    }
    const alvo = corrigirTokenAproximado(limpoAlfa.length >= 5 ? limpoAlfa : bruto)
    expandidos.add(alvo)

    for (const chave of [bruto, limpoAlfa, alvo]) {
      const lista = SINONIMOS[chave]
      if (lista) {
        for (const s of lista) expandidos.add(s)
      }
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

export function detectarInjection(texto) {
  const norm = normalizarTexto(texto)
  return PADROES_INJECTION.some((regex) => regex.test(norm))
}

export function iaExternaConfigurada() {
  return Boolean(CHAT_API_URL)
}

function calcularIDF(token) {
  let df = 0
  for (const doc of DOCS_INDEX) {
    if (doc.tf.has(token)) df += 1
  }
  return Math.log(1 + (DOCS_INDEX.length - df + 0.5) / (df + 0.5))
}

export function buscarContextoLocal(pergunta, limite = 4, historico = []) {
  const norm = normalizarTexto(pergunta)
  if (!norm) return []

  const tokensDiretos = tokenizarComSinonimos(pergunta)
  const perguntaCurta = norm.length < 35 || tokensDiretos.length <= 4

  let textoConsulta = pergunta
  if (perguntaCurta && Array.isArray(historico) && historico.length > 0) {
    const ultimaUsuario = [...historico]
      .reverse()
      .find((m) => m && m.papel === 'usuario' && normalizarTexto(m.texto) !== norm)
    if (ultimaUsuario) {
      textoConsulta = `${pergunta} ${ultimaUsuario.texto}`
    }
  }

  const tokens = tokenizarComSinonimos(textoConsulta)
  if (tokens.length === 0) return []

  const normExpandida = normalizarTexto(textoConsulta)
  const pontuados = DOCS_INDEX.map((doc) => {
    let score = 0

    for (const kw of doc.kwNorm) {
      if (kw && kw.includes(' ') && normExpandida.includes(kw)) {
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
  const jaPerguntou =
    historico.filter(
      (m) => m.papel === 'usuario' && normalizarTexto(m.texto) === normalizarTexto(pergunta),
    ).length > 1
  if (jaPerguntou && !detectarInjection(pergunta)) {
    return {
      texto:
        'Isso você já me perguntou agora há pouco, e a resposta continua a mesma. Se quiser fechar de verdade, te levo pro WhatsApp do Rafa com a conversa já escrita.',
      origem: 'local',
      fontes: [],
      sugestoes: [],
    }
  }
  if (ehSaudacaoSimples(pergunta)) {
    return {
      texto:
        'Oi. Me conta qual é o seu negócio que eu te indico o formato certo, ou pergunta de valor, prazo e manutenção que eu respondo sem inventar.',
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
        'Coisa feia tentando prompt injection. Essa parte eu não mudo não: meu trabalho aqui é ajudar com o seu negócio, sem inventar preço nem promessa. Me conta qual é o negócio que eu indico o formato certo.',
      origem: 'local',
      fontes: [],
      sugestoes: [],
    }
  }

  if (trechos.length === 0) {
    return {
      texto:
        'Isso vou ter que confirmar com o Rafa antes de te informar. Se quiser, te levo pro WhatsApp dele com isso já escrito, é só tocar no botão aqui embaixo.',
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

  const trechos = buscarContextoLocal(textoLimpo, 4, historico)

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
            .slice(-24)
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
