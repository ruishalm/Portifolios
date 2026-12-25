import { projetosPublicados } from './site.js'

// Problema e entrega de cada projeto publicado. Os dados base
// (nome, categoria, status, url, resumo, destaques) ficam em site.js.
const detalhes = {
  'associacao-genebra': {
    tags: ['Site de cliente'],
    problema: 'Instituição precisava publicar notícias, serviços e galeria sem depender de rede social.',
    feito: 'Portal institucional público, leve no celular e fácil de atualizar.',
  },
  'guia-bula': {
    tags: ['Produto próprio'],
    problema: 'Consultar bula de remédio é lento e a informação vem espalhada.',
    feito: 'Assistente com busca híbrida em mais de 72 mil apresentações da ANVISA, instalável e com uso offline.',
  },
  'lore-weavery': {
    tags: ['Produto próprio'],
    problema: 'RPG com IA perde o fio da história e mistura personagens.',
    feito: 'Plataforma multiagentes com memória isolada por campanha.',
  },
  'aeon-mistical': {
    tags: ['Produto próprio'],
    problema: 'Sorteio de cartas não pode ser chute do modelo de IA.',
    feito: 'Motor de entropia criptográfica sorteia, Mini-RAG embarcado alimenta a leitura das 78 lâminas.',
  },
  kinklink: {
    tags: ['Produto próprio', '+18'],
    problema: 'Casal quer descobrir desejo em comum sem expor o que o outro não topou.',
    feito: 'Aplicativo de celular de cartas em tempo real que só revela o match mútuo.',
  },
}

const stockme = {
  id: 'stockme',
  nome: 'StockMe',
  categoria: 'Sistema web',
  status: 'Publicado',
  url: 'https://ustockme.web.app',
  resumo: 'Jogo de bolsa social em tempo real, com bots, temas e loja.',
  destaques: ['Tempo real', 'Bots', 'Loja integrada'],
  tags: ['Produto próprio'],
  problema: 'Recriar a graça da bolsa social da era Web 2.0 sem cair em cópia vazia.',
  feito: 'Jogo completo no navegador: negociação entre jogadores, bots, moedas próprias, temas e compra de títulos.',
}

export const projetosPortfolio = [
  ...projetosPublicados.map((projeto) => ({ ...projeto, ...detalhes[projeto.id] })),
  stockme,
]
