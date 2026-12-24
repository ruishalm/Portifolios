const API_BASE = 'https://brasilapi.com.br/api/registrobr/v1/'
const TIMEOUT_MS = 8000

export function normalizarDominioBR(entrada) {
  let limpo = String(entrada || '')
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .split('/')[0]
    .replace(/\s+/g, '')

  if (!limpo) return ''
  if (!limpo.includes('.')) {
    limpo = `${limpo}.com.br`
  }
  return limpo
}

export async function consultarDominioBR(entrada) {
  const fqdn = normalizarDominioBR(entrada)

  if (!fqdn) {
    throw new Error('Digite um nome de domínio para consultar.')
  }

  if (!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(fqdn)) {
    throw new Error('Use apenas letras sem acento, números e hífen.')
  }

  if (!fqdn.endsWith('.br')) {
    throw new Error('A consulta automática atende domínios terminados em .br.')
  }

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)

  try {
    const resposta = await fetch(`${API_BASE}${encodeURIComponent(fqdn)}`, {
      signal: controller.signal,
    })

    if (!resposta.ok) {
      throw new Error('O serviço do Registro.br não respondeu agora. Tente novamente em instantes.')
    }

    const dados = await resposta.json()
    const statusRaw = String(dados.status || '').toUpperCase()
    const motivos = Array.isArray(dados.reasons) ? dados.reasons : []
    const sugestoes = Array.isArray(dados.suggestions) ? dados.suggestions : []

    if (statusRaw === 'AVAILABLE') {
      return {
        status: 'disponivel',
        fqdn: dados.fqdn || fqdn,
        motivos,
        sugestoes,
      }
    }

    if (statusRaw === 'REGISTERED') {
      return {
        status: 'registrado',
        fqdn: dados.fqdn || fqdn,
        motivos,
        sugestoes,
      }
    }

    return {
      status: 'indisponivel',
      fqdn: dados.fqdn || fqdn,
      motivos: motivos.length > 0 ? motivos : ['Domínio indisponível para registro no momento.'],
      sugestoes,
    }
  } catch (erro) {
    if (erro?.name === 'AbortError') {
      throw new Error('A consulta demorou demais para responder. Verifique sua conexão e tente novamente.')
    }
    if (erro instanceof TypeError) {
      throw new Error('Não foi possível acessar a consulta de domínio agora. Verifique sua conexão.')
    }
    throw erro
  } finally {
    clearTimeout(timer)
  }
}
