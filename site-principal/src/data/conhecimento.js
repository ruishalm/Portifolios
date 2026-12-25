import { frentes, padraoQualidade, perfil, projetosPublicados } from './site.js'

function resumirFrente(frente) {
  const mapaTitulos = new Map(frente.modulos.map((m) => [m.id, m.titulo]))

  const linhasPresets = frente.presets
    .filter((p) => Array.isArray(p.modulos))
    .map((p) => {
      const soma =
        frente.baseValor +
        p.modulos.reduce((acc, modId) => {
          const item = frente.modulos.find((m) => m.id === modId)
          return acc + (item ? item.valor : 0)
        }, 0)
      return `${p.numeral} ${p.nome}: referência de R$ ${soma.toLocaleString('pt-BR')}. ${p.resumo}`
    })

  const linhasModulos = frente.modulos.map((m) => {
    const extras = []
    if (Array.isArray(m.requer) && m.requer.length > 0) {
      extras.push(`exige ${m.requer.map((id) => mapaTitulos.get(id) || id).join(' e ')}`)
    }
    if (Array.isArray(m.exclui) && m.exclui.length > 0) {
      extras.push(`substitui ${m.exclui.map((id) => mapaTitulos.get(id) || id).join(' e ')}`)
    }
    const sufixo = extras.length > 0 ? `, ${extras.join('; ')}` : ''
    return `${m.titulo} (+R$ ${m.valor.toLocaleString('pt-BR')}${sufixo}): ${m.descricao}`
  })

  return `${frente.titulo}. ${frente.resumo} Níveis: ${linhasPresets.join(' ')} Recursos adicionais: ${linhasModulos.join(' ')}`
}

const SUGESTOES_POR_FRENTE = {
  sites: [
    'Como funciona o plano de 12 meses?',
    'Como registro um domínio .com.br?',
    'Posso ver os sites-modelo no ar?',
  ],
  agentes: [
    'Como funciona o custo da API de IA?',
    'Quem é o Rui e posso ter um igual?',
    'Qual o prazo de entrega?',
  ],
  pwa: [
    'Qual a diferença entre app instalável e loja?',
    'Como funciona o plano de 12 meses?',
    'Qual o prazo de entrega?',
  ],
  automacoes: [
    'Como funciona o plano de 12 meses?',
    'Qual o prazo de entrega?',
    'O que não faz parte do serviço?',
  ],
}

export const baseConhecimento = [
  ...frentes.map((frente) => ({
    id: `frente-${frente.id}`,
    titulo: `Serviços e valores de ${frente.titulo}`,
    palavrasChave: [
      frente.id,
      frente.titulo.toLowerCase(),
      'preco',
      'valor',
      'quanto custa',
      'orcamento',
      'estimativa',
      'nivel',
      'tier',
      'plano',
      'pacote',
      'sob medida',
      ...(frente.id === 'sites'
        ? ['site', 'landing', 'pagina', 'ecommerce', 'loja', 'catalogo', 'pix', 'agendamento', 'login', 'loguin', 'conta']
        : []),
      ...(frente.id === 'agentes'
        ? ['ia', 'chatbot', 'bot', 'assistente', 'rag', 'whatsapp', 'atendente', 'inteligencia artificial']
        : []),
      ...(frente.id === 'pwa'
        ? ['app', 'aplicativo', 'pwa', 'celular', 'instalavel', 'offline', 'qr', 'android', 'iphone']
        : []),
      ...(frente.id === 'automacoes'
        ? ['automacao', 'fluxo', 'pdf', 'relatorio', 'planilha', 'crm', 'lembrete', 'confirmacao']
        : []),
    ],
    proximasPerguntas: SUGESTOES_POR_FRENTE[frente.id] || [],
    conteudo: resumirFrente(frente),
  })),
  {
    id: 'regras-dependencia',
    titulo: 'Regras de combinação entre site, login e IA',
    palavrasChave: [
      'login',
      'loguin',
      'landing',
      'pagina unica',
      'simples',
      'combinacao',
      'dependencia',
      'agente',
      'ia',
      'somar',
      'loja',
      'banco',
    ],
    proximasPerguntas: [
      'Como funciona o plano de 12 meses?',
      'Qual o prazo de entrega?',
    ],
    conteudo:
      'Não existe Página Única com login de clientes ou loja online. Quando o cliente pede login e banco próprio, o projeto precisa da base completa do Nível IV Sistema com Login, que inclui Múltiplas páginas e Painel do funcionário, com referência de R$ 4.500. Quando o cliente já está contratando um site e quer adicionar IA dentro dele, usa-se o adicional da frente Sites: Atendente de IA com base própria por +R$ 900 ou Agente de IA com integrações por +R$ 1.800. Nunca some o agente avulso de R$ 1.500 por cima de um site. Exemplo exato: site com login e atendente de IA soma R$ 4.500 mais R$ 900, totalizando R$ 5.400 de referência negociável.',
  },
  {
    id: 'recomendacoes',
    titulo: 'Qual formato combina com cada negócio',
    palavrasChave: [
      'recomendacao',
      'indicar',
      'melhor',
      'qual escolher',
      'perfil',
      'barbearia',
      'manicure',
      'salao',
      'clinica',
      'consultorio',
      'medico',
      'dentista',
      'advogado',
      'oficina',
      'loja',
      'comercio',
      'restaurante',
      'autonomo',
      'prestador',
    ],
    proximasPerguntas: [
      'Como funciona o plano de 12 meses?',
      'Qual o prazo de entrega?',
      'Posso ver os sites-modelo no ar?',
    ],
    conteudo:
      'Para autônomos e prestadores locais que só precisam aparecer bem e levar clientes ao WhatsApp, a Página Única a partir de R$ 1.000 resolve rápido. Para clínicas, consultórios e escritórios com várias especialidades, o Site Completo de R$ 1.800 organiza tudo em páginas separadas. Para comércios que trocam fotos, produtos ou equipe com frequência, o Site Gerenciável de R$ 2.800 traz o Painel do Funcionário. Operações com clientes logados usam o Sistema com Login de R$ 4.500. Para vender pelo celular sem taxa de plataforma, o Catálogo para WhatsApp funciona muito bem. Para responder dúvidas o dia inteiro sem inventar preços, o ideal é um Agente de IA com base própria.',
  },
  {
    id: 'prazos',
    titulo: 'Prazos médios de entrega',
    palavrasChave: [
      'prazo',
      'tempo',
      'demora',
      'dias',
      'semana',
      'entrega',
      'quando fica pronto',
      'rapido',
      'urgente',
    ],
    proximasPerguntas: [
      'Como funciona o plano de 12 meses?',
      'Como registro um domínio .com.br?',
    ],
    conteudo:
      'Os prazos de referência são de cerca de 5 a 7 dias úteis para Página Única, 10 a 15 dias úteis para Site Completo e 15 a 30 dias úteis para Site Gerenciável, Sistema com Login ou Agente de IA operacional. O prazo exato é combinado na conversa inicial conforme o tamanho do projeto e o envio dos materiais do cliente.',
  },
  {
    id: 'negociacao',
    titulo: 'Política de valores e negociação',
    palavrasChave: [
      'preco',
      'valor',
      'negociar',
      'negociavel',
      'desconto',
      'parcela',
      'proposta',
      'orcamento',
      'estimado',
      'caro',
      'barato',
    ],
    proximasPerguntas: [
      'Como funciona o plano de 12 meses?',
      'Qual o prazo de entrega?',
    ],
    conteudo:
      'Todos os valores ficam abertos na tabela de preços da página inicial para você saber o ponto de partida sem precisar chamar no privado só para perguntar preço. O valor mostrado é uma estimativa negociável ajustada ao porte do negócio e ao escopo real, podendo ficar menor ou maior após a conversa direta.',
  },
  {
    id: 'manutencao',
    titulo: 'Entrega única ou Plano 12 meses com manutenção',
    palavrasChave: [
      'manutencao',
      'mensal',
      'mensalidade',
      'hospedagem',
      'suporte',
      'backup',
      'plano',
      '12 meses',
      'anual',
      'entrada',
      'permanencia',
      'parar',
    ],
    proximasPerguntas: [
      'Qual o prazo de entrega?',
      'Como funciona o domínio .com.br?',
    ],
    conteudo:
      'Todo projeto oferece duas modalidades na tabela de preços. Na Entrega única, você paga o valor cheio estimado uma vez, sem mensalidade. No Plano 12 meses com manutenção, a entrada cai para cerca de 40% e você paga 4% ao mês durante 12 meses, com piso mínimo de R$ 60 mensais. Na Página Única de R$ 1.000, fica R$ 160 de entrada mais 12x de R$ 60, somando R$ 880 no primeiro ano. O total anual é menor que o valor à vista pela permanência de 12 meses. Regra de saída: antes de completar 12 meses é necessário pagar a diferença até o valor à vista para encerrar e levar todos os dados; somente após os 12 meses o cancelamento da mensalidade é livre sem diferença adicional, levando todos os dados e arquivos.',
  },
  {
    id: 'cancelamento',
    titulo: 'Cancelamento e saída do Plano 12 meses',
    palavrasChave: [
      'cancelar',
      'cancelamento',
      'sair',
      'multa',
      'fidelidade',
      'desistir',
      'parar',
      'mensalidade',
      'qualquer momento',
      'lucrar',
      'depois',
      'apos 12 meses',
      'encerrar',
      'dados',
      'arquivos',
      'propriedade',
      'dono',
    ],
    proximasPerguntas: [
      'Como funciona o domínio .com.br?',
      'Como funciona a entrega única?',
    ],
    conteudo:
      'Existem duas regras sempre aplicadas juntas no Plano 12 meses: antes de completar 12 meses, se quiser parar de pagar ou encerrar, é necessário pagar a diferença que falta para completar o valor à vista do projeto, sem vantagem financeira por desistência antecipada, e todos os dados e arquivos são entregues. Somente depois de completar 12 meses o cancelamento da mensalidade é livre a qualquer momento, sem custo adicional, recebendo todos os dados e arquivos para seguir com o projeto.',
  },
  {
    id: 'etica-e-limites',
    titulo: 'Postura ética e projetos não aceitos',
    palavrasChave: [
      'ilegal',
      'crime',
      'golpe',
      'fraude',
      'hack',
      'invadir',
      'pirataria',
      'fora da lei',
      'etica',
      'dev',
      'proibido',
    ],
    proximasPerguntas: [
      'Quais serviços você oferece?',
      'O que não faz parte do serviço?',
    ],
    conteudo:
      'Nem o assistente Rui nem Rafa Munhoz aceitam ou desenvolvem projetos ilegais, golpes, fraudes, invasões ou qualquer atividade fora da lei. O trabalho é voltado exclusivamente para negócios e projetos legítimos.',
  },
  {
    id: 'escopo-nao-faz',
    titulo: 'O que não faz parte do serviço',
    palavrasChave: [
      'nao faz',
      'escopo',
      'trafego',
      'anuncio',
      'ads',
      'google ads',
      'meta ads',
      'social',
      'redes sociais',
      'instagram',
      'postar',
      'logo',
      'logotipo',
      'identidade visual',
      'design',
      'arte',
    ],
    proximasPerguntas: [
      'Qual formato combina com meu negócio?',
      'Como funciona a negociação de valor?',
    ],
    conteudo:
      'O foco é engenharia de sites, sistemas, aplicativos instaláveis, automações e agentes de IA. Tráfego pago, gestão de redes sociais e criação de identidade visual completa não fazem parte do serviço. Quando necessário para não travar o projeto, é possível criar um logotipo ou arte simples, mas isso não é a especialidade nem substitui um designer dedicado.',
  },
  {
    id: 'modelos-interativos',
    titulo: 'Sites-modelo demonstrativos no ar',
    palavrasChave: [
      'modelo',
      'modelos',
      'exemplo',
      'exemplos',
      'demonstracao',
      'ver site',
      'barbearia',
      'clinica',
      'padaria',
      'oficina',
      'nivel',
    ],
    proximasPerguntas: [
      'Como funciona o painel do funcionário?',
      'Como funciona o plano de 12 meses?',
    ],
    conteudo:
      'Existem 4 sites-modelo reais e navegáveis com identidades visuais próprias na página de portfólio e nos exemplos: Barbearia Corte Firme no Nível I Página Única em /modelo-barbearia/, Clínica Raiz Vital no Nível II Site Completo em /modelo-clinica/, Padaria Trigo DOuro no Nível III Site Gerenciável com Painel do Funcionário em /modelo-padaria-admin/, e Oficina Ponto Certo no Nível IV Sistema com Área do Cliente em /modelo-oficina-sistema/. Cada modelo traz explicações e defesas de segurança dentro da própria página.',
  },
  {
    id: 'dominio',
    titulo: 'Domínio .com.br e registro',
    palavrasChave: [
      'dominio',
      'com.br',
      'registro.br',
      'url',
      'endereco',
      'https',
      'ssl',
      'dns',
      'gratis',
      'subdominio',
    ],
    proximasPerguntas: [
      'Qual o prazo de entrega?',
      'Como funciona o cancelamento?',
    ],
    conteudo:
      'Você pode começar com subdomínio gratuito sem custo extra. Para domínio próprio .com.br, o registro é sempre feito no CPF ou CNPJ do próprio cliente no Registro.br, cerca de R$ 40 por ano. Rafa Munhoz entra como contato técnico para cuidar da compra assistida, DNS e certificado HTTPS, mantendo a titularidade 100% com o cliente. A disponibilidade do domínio a gente confere junto na conversa, antes de fechar.',
  },
  {
    id: 'painel-funcionario',
    titulo: 'Painel do funcionário',
    palavrasChave: [
      'painel',
      'admin',
      'funcionario',
      'equipe',
      'cargo',
      'fornecedores',
      'postagens',
      'senha',
      'provisoria',
      'google',
      'gerente',
      'atendente',
      'demo',
    ],
    proximasPerguntas: [
      'Quanto custa um site gerenciável?',
      'Posso ver os sites-modelo no ar?',
    ],
    conteudo:
      'Todo site gerenciável entrega o Painel do Funcionário pensado primeiro para celular e sem botão de login com Google. Ele possui 3 abas fixas: Postagens, Equipe e Fornecedores com telefones úteis. A gerência cria contas com senha provisória e o primeiro acesso obriga a troca. Cargos são reutilizáveis e controlam permissões de plenos poderes, contatar clientes, criar postagens e apagar postagens. Em modo demonstração, os acessos públicos são gerente@gerencia.com com senha gerente e atendente@gerencia.com com senha atendente.',
  },
  {
    id: 'padrao-qualidade',
    titulo: 'Boas práticas inclusas em todo projeto',
    palavrasChave: [
      'padrao',
      'qualidade',
      'acessibilidade',
      'daltonismo',
      'daltonico',
      'claro',
      'escuro',
      'tema',
      'mobile',
      'celular',
      'erro',
      '4g',
      'whatsapp',
    ],
    proximasPerguntas: [
      'Quanto custa um site?',
      'Posso ver os sites-modelo no ar?',
    ],
    conteudo: padraoQualidade.map((item) => `${item.titulo}: ${item.descricao}`).join(' '),
  },
  {
    id: 'ia-custos',
    titulo: 'Custos externos de IA e WhatsApp',
    palavrasChave: [
      'api',
      'groq',
      'gemini',
      'token',
      'custo',
      'meta',
      'whatsapp',
      'mensal',
      'alucinacao',
      'base',
      'inventar',
    ],
    proximasPerguntas: [
      'Quem é o Rui e posso ter um igual?',
      'Quanto custa um agente de IA?',
    ],
    conteudo:
      'Todo agente de IA trabalha ancorado na base oficial do negócio para não inventar preços nem serviços. O consumo mensal da API de IA e eventuais taxas da API oficial do WhatsApp ficam separados na conta do próprio cliente, garantindo transparência conforme o volume de mensagens.',
  },
  {
    id: 'rui',
    titulo: 'Sobre o Rui, assistente virtual à venda',
    palavrasChave: [
      'rui',
      'chatbot',
      'assistente',
      'exemplo',
      'demo',
      'bot',
      'venda',
      'contratar',
      'igual',
    ],
    proximasPerguntas: [
      'Como funciona o custo da API de IA?',
      'Quanto custa adicionar IA no meu site?',
    ],
    conteudo:
      'Rui é o assistente virtual deste site, não é o Rafael Munhoz, ancorado na base oficial de serviços, valores, prazos e regras de atendimento para não inventar informações. Ele também está à venda: qualquer negócio pode contratar um assistente no mesmo formato treinado com seus próprios produtos, preços, horários e regras.',
  },
  {
    id: 'pwa-vs-loja',
    titulo: 'Apps PWA de navegador sem taxa de loja',
    palavrasChave: [
      'pwa',
      'pwe',
      'app',
      'aplicativo',
      'navegador',
      'loja',
      'play store',
      'app store',
      'apple',
      'google',
      'instalar',
      'offline',
      'diferenca',
      'kinklink',
    ],
    proximasPerguntas: [
      'Quanto custa um app PWA?',
      'Posso ver os projetos publicados?',
    ],
    conteudo:
      'Apps PWA são aplicativos de navegador instalados direto na tela inicial do Android e iPhone, sem Play Store, sem App Store e sem taxa anual. Exemplos reais no ar: KinkLink e Guia Bula.',
  },
  {
    id: 'projetos-publicados',
    titulo: 'Projetos reais publicados',
    palavrasChave: [
      'publicado',
      'portfolio',
      'exemplo',
      'cliente',
      'genebra',
      'associacao',
      'guia bula',
      'bula',
      'anvisa',
      'lore weavery',
      'loreweavery',
      'aeon',
      'kinklink',
    ],
    proximasPerguntas: [
      'Posso ver os sites-modelo no ar?',
      'Quanto custa um site?',
    ],
    conteudo: projetosPublicados.map((p) => `${p.nome} (${p.categoria}, ${p.url}): ${p.resumo}`).join(' '),
  },
  {
    id: 'processo',
    titulo: 'Como funciona o atendimento',
    palavrasChave: ['como funciona', 'etapa', 'prototipo', 'pagamento', 'comecar'],
    proximasPerguntas: [
      'Qual o prazo de entrega?',
      'Como funciona o plano de 12 meses?',
    ],
    conteudo:
      'O trabalho começa com uma conversa direta no WhatsApp para fechar escopo, prazo e valor. Você recebe um link navegável para testar no celular antes da entrega final.',
  },
  {
    id: 'contato',
    titulo: 'Contatos diretos de Rafa Munhoz',
    palavrasChave: [
      'contato',
      'whatsapp',
      'telefone',
      'numero',
      'email',
      'e-mail',
      'linkedin',
      'github',
      'falar',
      'dev',
      'desenvolvedor',
      'programador',
      'quem',
    ],
    proximasPerguntas: [],
    conteudo: `Rafa Munhoz atua com ${perfil.cargo}. WhatsApp direto: ${perfil.whatsappExibicao}. E-mail: ${perfil.email}. GitHub: ${perfil.github}. LinkedIn: ${perfil.linkedin}.`,
  },
]
