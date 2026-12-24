export const siteId = 'modelo-barbearia'
export const categoria = 'modelos'

export const barbearia = {
  nome: 'Barbearia Corte Firme',
  nomeCurto: 'Corte Firme',
  subtitulo: 'Cortes urbanos e barbearia clássica',
  endereco: 'Rua Quinze de Novembro, 240 — Centro',
  cidadeReferencia: 'Atendimento local com hora marcada',
  telefoneExibicao: '(15) 98153-9443',
  whatsapp: '5515981539443',
  mensagemPadrao: 'Olá! Vi o site da Barbearia Corte Firme e gostaria de agendar um horário.',
}

export const rafaMunhoz = {
  nome: 'Rafa Munhoz',
  whatsapp: '5515981539443',
  portfolioUrl: 'https://rafamunhozdev.web.app/',
  mensagemOrcamento: 'Olá, Rafa! Vi o modelo Nível I Página Única da Barbearia Corte Firme e quero um site assim para o meu negócio.',
}

export const zapBarbearia = (texto = barbearia.mensagemPadrao) =>
  `https://wa.me/${barbearia.whatsapp}?text=${encodeURIComponent(texto)}`

export const zapRafa = (texto = rafaMunhoz.mensagemOrcamento) =>
  `https://wa.me/${rafaMunhoz.whatsapp}?text=${encodeURIComponent(texto)}`

export const categoriasServico = [
  { id: 'todos', rotulo: 'Todos' },
  { id: 'cortes', rotulo: 'Cortes' },
  { id: 'barba', rotulo: 'Barba' },
  { id: 'combos', rotulo: 'Combos' },
]

export const servicos = [
  {
    id: 'corte-social',
    categoria: 'cortes',
    categoriaRotulo: 'Cortes',
    nome: 'Corte Social ou Executivo',
    descricao: 'Tesoura e máquina com acabamento na navalha, lavagem e finalização.',
    duracao: '35 min',
    preco: 'R$ 45',
  },
  {
    id: 'degrade-navalhado',
    categoria: 'cortes',
    categoriaRotulo: 'Cortes',
    nome: 'Degradê na Navalha',
    descricao: 'Transição limpa em camadas com contornos precisos e produto modelador.',
    duracao: '45 min',
    preco: 'R$ 55',
  },
  {
    id: 'maquina-simples',
    categoria: 'cortes',
    categoriaRotulo: 'Cortes',
    nome: 'Corte de Máquina Único',
    descricao: 'Altura uniforme em todo o cabelo com limpeza de nuca e contornos.',
    duracao: '25 min',
    preco: 'R$ 35',
  },
  {
    id: 'barba-toalha-quente',
    categoria: 'barba',
    categoriaRotulo: 'Barba',
    nome: 'Barba na Navalha com Toalha Quente',
    descricao: 'Alinhamento completo, vapor de toalha quente, óleo hidratante e pós-barba.',
    duracao: '30 min',
    preco: 'R$ 40',
  },
  {
    id: 'contorno-sobrancelha',
    categoria: 'barba',
    categoriaRotulo: 'Barba',
    nome: 'Alinhamento de Barba e Sobrancelha',
    descricao: 'Desenho discreto na navalha e ajuste de volume com tesoura.',
    duracao: '25 min',
    preco: 'R$ 35',
  },
  {
    id: 'combo-corte-barba',
    categoria: 'combos',
    categoriaRotulo: 'Combos',
    nome: 'Combo Corte Firme Completo',
    descricao: 'Corte à escolha com barba na navalha, toalha quente e finalização completa.',
    duracao: '1h 10min',
    preco: 'R$ 85',
  },
  {
    id: 'combo-pai-filho',
    categoria: 'combos',
    categoriaRotulo: 'Combos',
    nome: 'Combo Pai e Filho',
    descricao: 'Dois cortes seguidos no mesmo atendimento para sair com o visual alinhado.',
    duracao: '1h 15min',
    preco: 'R$ 80',
  },
]

export const quadrosAmbiente = [
  {
    id: 'bancada-industrial',
    etiqueta: 'Estação de trabalho',
    titulo: 'Aço escovado e latão',
    descricao: 'Bancadas amplas, iluminação direta e ferramentas higienizadas a cada atendimento.',
    estilo: 'bancada',
    imagem: 'img/bancada.jpg',
    alt: 'Interior de barbearia clássica com cadeiras de couro escuro, espelhos e detalhes em latão',
  },
  {
    id: 'degrade-preciso',
    etiqueta: 'Especialidade da casa',
    titulo: 'Degradê de precisão',
    descricao: 'Transições limpas e linhas simétricas respeitando o formato do rosto e do fio.',
    estilo: 'degrade',
    imagem: 'img/degrade.jpg',
    alt: 'Barbeiro fazendo corte degradê preciso com máquina de acabamento',
  },
  {
    id: 'toalha-quente',
    etiqueta: 'Ritual de barba',
    titulo: 'Toalha quente e navalha',
    descricao: 'Preparação calma da pele antes da lâmina para um barbear confortável e sem irritação.',
    estilo: 'navalha',
    imagem: 'img/navalha.jpg',
    alt: 'Ritual clássico de barba com toalha quente e navalha metálica',
  },
  {
    id: 'espera-cafe',
    etiqueta: 'Recepção',
    titulo: 'Café passado e som ambiente',
    descricao: 'Chegue no horário combinado, tome um café e sente direto na cadeira sem fila longa.',
    estilo: 'cafe',
    imagem: 'img/cafe.jpg',
    alt: 'Xícara de café espresso sobre balcão de madeira escura na recepção da barbearia',
  },
]

export const horariosAtendimento = [
  {
    id: 'semana',
    dias: 'Terça a sexta',
    horas: '09:00 às 20:00',
    observacao: 'Último encaixe às 19:20',
  },
  {
    id: 'sabado',
    dias: 'Sábado',
    horas: '08:30 às 18:00',
    observacao: 'Recomendado reservar antes',
  },
  {
    id: 'folga',
    dias: 'Domingo e segunda',
    horas: 'Fechado',
    observacao: 'Mensagens respondidas na terça',
  },
]

export const modeloInfo = {
  nivel: 'Nível I — Página Única',
  titulo: 'Sobre este site demonstrativo',
  resumo: 'A Barbearia Corte Firme é uma marca fictícia criada para mostrar como fica um site rápido, direto e pensado para converter visitas do celular em conversas no WhatsApp.',
  garantias: [
    {
      titulo: 'Leitura firme no claro e no escuro',
      texto: 'Contraste forte pensado para sol forte na rua ou ambiente fechado, com ícones e textos claros sem depender apenas de cor.',
    },
    {
      titulo: 'Tela estável e celular em primeiro lugar',
      texto: 'Botões confortáveis para o polegar, zero rolagem lateral e espaços reservados para nada ficar pulando enquanto carrega.',
    },
    {
      titulo: 'Dados isolados e aviso claro se falhar',
      texto: 'Estrutura pronta para publicar com identidade própria e sem misturar informações entre projetos, avisando o visitante caso algo não carregue.',
    },
  ],
}
