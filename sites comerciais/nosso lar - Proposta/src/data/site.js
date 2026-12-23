// Identidade desta instância no projeto Firebase único (rafamunhozdev).
// Tudo é segmentado por siteId: Firestore em sites/{siteId}/...,
// Storage em sites/{siteId}/..., Auth por custom claim `sites` ou allowlist
// em sites/{siteId}/config/admins. Ver README da raiz do repo.
export const siteId = 'nosso-lar-moveis'
export const categoria = 'sites-comerciais'

export const loja = {
  nome: 'Nosso Lar',
  ramo: 'Móveis e Modulados',
  desde: 1980,
  endereco: 'Estrada das Lágrimas, 1898 — Sacomã, São Paulo',
  whatsapp: '5511915173687',
  whatsappExibicao: '(11) 91517-3687',
  instagram: 'https://www.instagram.com/nosso_lar.moveis/',
  instagramArroba: '@nosso_lar.moveis',
  maps: 'https://www.google.com/maps/search/?api=1&query=Estrada+das+L%C3%A1grimas+1898+Sacom%C3%A3+S%C3%A3o+Paulo',
  horarios: [
    { dias: 'Segunda a sábado', horas: '08:00 às 19:00' },
    { dias: 'Domingos e feriados', horas: '09:30 às 14:00' },
  ],
}
export const zap = (texto) =>
  `https://wa.me/${loja.whatsapp}?text=${encodeURIComponent(texto)}`
export const ambientes = [
  'Cozinhas moduladas', 'Sofás', 'Painel de TV', 'Rack de TV',
  'Mesa de jantar', 'Guarda-roupas', 'Painel ripado', 'Projeto sob medida',
]
