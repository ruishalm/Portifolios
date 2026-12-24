import { perfil } from '../data/site.js'

export function montarLinkWhatsApp(mensagem) {
  const texto = encodeURIComponent(String(mensagem || '').trim())
  return `https://wa.me/${perfil.whatsappNumero}?text=${texto}`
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
