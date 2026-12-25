import { perfil } from '../data/site.js'

export function montarLinkWhatsApp(mensagem) {
  const texto = encodeURIComponent(String(mensagem || '').trim())
  return `https://wa.me/${perfil.whatsappNumero}?text=${texto}`
}

export function montarLinkEmail(mensagem) {
  const assunto = encodeURIComponent('Contato pelo site')
  const corpo = encodeURIComponent(String(mensagem || '').trim())
  return `mailto:${perfil.email}?subject=${assunto}&body=${corpo}`
}

export function formatarMoeda(valor) {
  return Number(valor || 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  })
}

export function calcularFaixa(valor) {
  const arredondarDezena = (n) => Math.max(100, Math.round(n / 10) * 10)
  return {
    minimo: arredondarDezena(valor * 0.85),
    maximo: arredondarDezena(valor * 1.15),
  }
}

export function calcularPlanoAnual(valorUnico) {
  const arredondarDezena = (n) => Math.round(n / 10) * 10
  const totalAnualAlvo = arredondarDezena(valorUnico * 0.88)
  const mensal = Math.max(60, arredondarDezena(valorUnico * 0.04))
  const entrada = Math.max(100, arredondarDezena(totalAnualAlvo - mensal * 12))
  const totalAnual = entrada + mensal * 12
  const economia = Math.max(0, valorUnico - totalAnual)
  return {
    entrada,
    mensal,
    meses: 12,
    totalAnual,
    economia,
  }
}
