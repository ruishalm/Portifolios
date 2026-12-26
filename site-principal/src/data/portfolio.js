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
  tags: ['Produto próprio', 'Game'],
  problema: 'Recriar a graça da bolsa social da era Web 2.0 sem cair em cópia vazia.',
  feito: 'Jogo completo no navegador: negociação entre jogadores, bots, moedas próprias, temas e compra de títulos.',
}

const purrmodoro = {
  id: 'purrmodoro',
  nome: 'PurrModoro',
  categoria: 'Sistema web',
  status: 'Publicado',
  url: 'https://purrrmodoro.web.app',
  resumo: 'Gatinho pixel art que mora no seu foco e ganha moedas pro quartinho.',
  destaques: ['Web e Windows', 'Quartinho colecionável', 'Pausa anti-LER'],
  tags: ['Produto próprio', 'Game'],
  problema: 'Foco sem graça morre na segunda semana.',
  feito: 'Pomodoro com gatinho na barra de tarefas, quartinho que cresce com o foco, loja e pausa pra mão e pé.',
}

const catboard = {
  id: 'catboard',
  nome: 'CatBoard',
  categoria: 'Aplicativo no celular',
  status: 'Publicado',
  url: 'https://playcatboard.web.app',
  resumo: 'Jogo de encaixar gatos numa caixona de papelão, direto no navegador.',
  destaques: ['Grade 8x8', 'Treats', 'Ranking'],
  tags: ['Produto próprio', 'Game'],
  problema: 'Jogo simples de encaixar peças, sem baixar nada pra começar.',
  feito: 'Gatos voxel deitados nas peças, roleta de treats, login diário e ranking.',
}

const sui = {
  id: 'sui-generis',
  nome: 'Sui Generis',
  categoria: 'Agentes de IA',
  status: 'Publicado',
  url: 'https://github.com/ruishalm/SuiGeneris',
  resumo: 'Aprendizado contínuo local para modelo de linguagem, com auditoria CRISPR.',
  destaques: ['IA local', 'LoRA', 'CRISPR'],
  tags: ['Produto próprio'],
  problema: 'Modelo local para de aprender depois do treino.',
  feito: 'Adaptadores LoRA assimilam o novo e âncoras CRISPR revertem mutação que degrada o modelo.',
}

export const projetosPortfolio = [
  ...projetosPublicados.map((projeto) => ({ ...projeto, ...detalhes[projeto.id] })),
  stockme,
  purrmodoro,
  catboard,
  sui,
]
