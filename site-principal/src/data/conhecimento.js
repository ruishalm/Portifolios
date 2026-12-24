import { frentes, padraoQualidade, perfil, projetosPublicados } from './site.js'

function resumirFrente(frente) {
  const linhasPresets = frente.presets
    .filter((p) => Array.isArray(p.modulos))
    .map((p) => {
      const soma =
        frente.baseValor +
        p.modulos.reduce((acc, modId) => {
          const item = frente.modulos.find((m) => m.id === modId)
          return acc + (item ? item.valor : 0)
        }, 0)
      return `${p.numeral} ${p.nome}: base estimada de R$ ${soma.toLocaleString('pt-BR')}. ${p.resumo}`
    })

  const linhasModulos = frente.modulos.map((m) => `${m.titulo} (+R$ ${m.valor.toLocaleString('pt-BR')}): ${m.descricao}`)

  return `${frente.titulo}. ${frente.resumo} Níveis: ${linhasPresets.join(' ')} Recursos configuráveis: ${linhasModulos.join(' ')}`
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
      ...(frente.id === 'sites' ? ['site', 'landing', 'pagina', 'ecommerce', 'loja', 'catalogo', 'pix', 'agendamento'] : []),
      ...(frente.id === 'agentes' ? ['ia', 'chatbot', 'bot', 'assistente', 'rag', 'whatsapp', 'atendente', 'inteligencia artificial'] : []),
      ...(frente.id === 'pwa' ? ['app', 'aplicativo', 'pwa', 'celular', 'instalavel', 'offline', 'qr', 'android', 'iphone'] : []),
      ...(frente.id === 'automacoes' ? ['automacao', 'fluxo', 'pdf', 'relatorio', 'planilha', 'crm', 'lembrete', 'confirmacao'] : []),
    ],
    conteudo: resumirFrente(frente),
  })),
  {
    id: 'negociacao',
    titulo: 'Política de valores e negociação',
    palavrasChave: ['preco', 'valor', 'negociar', 'negociavel', 'desconto', 'parcela', 'proposta', 'orcamento', 'estimado', 'caro', 'barato'],
    conteudo:
      'Todos os valores aparecem abertos no simulador para evitar o velho pedido de chamar no privado apenas para saber o preço. O resultado é uma faixa estimada inicial de mais ou menos 15%, sempre negociável conforme o porte do negócio e o escopo real. O valor final pode ficar menor ou maior após a conversa direta.',
  },
  {
    id: 'manutencao',
    titulo: 'Entrega única ou Plano 12 meses com manutenção',
    palavrasChave: ['manutencao', 'mensal', 'mensalidade', 'hospedagem', 'suporte', 'backup', 'plano', '12 meses', 'anual', 'entrada', 'permanencia'],
    conteudo:
      'Todo projeto oferece duas modalidades lado a lado no simulador. Na Entrega única, você paga o valor cheio estimado uma vez, sem mensalidade. No Plano 12 meses com manutenção, a entrada é reduzida para cerca de 40% e você paga 4% ao mês durante 12 meses, com piso mínimo de R$ 60 mensais. No primeiro ano o total soma cerca de 88% do valor único, ficando mais barato que o pagamento avulso e com opção de estender a manutenção após o primeiro ano.',
  },
  {
    id: 'rui',
    titulo: 'Sobre o Rui, assistente exemplo à venda',
    palavrasChave: ['rui', 'chatbot', 'assistente', 'exemplo', 'demo', 'bot', 'venda', 'contratar', 'igual'],
    conteudo:
      'Rui é o assistente exemplo deste portfólio, ancorado na base oficial de serviços e valores para não inventar informações. Ele também está à venda: qualquer negócio pode contratar um assistente no mesmo formato treinado com seus próprios produtos, preços, horários e regras de atendimento.',
  },
  {
    id: 'dominio',
    titulo: 'Domínio .com.br e registro',
    palavrasChave: ['dominio', 'com.br', 'registro.br', 'url', 'endereco', 'https', 'ssl', 'dns', 'gratis', 'subdominio'],
    conteudo:
      'O cliente pode iniciar com subdomínio gratuito sem custo extra. Para domínio próprio .com.br, o registro é sempre feito no CPF ou CNPJ do próprio cliente no Registro.br, cerca de R$ 40 por ano. Rafa Munhoz entra como contato técnico para cuidar da compra assistida, DNS e certificado HTTPS, mantendo a titularidade 100% com o cliente. A consulta de disponibilidade fica integrada no simulador.',
  },
  {
    id: 'painel-funcionario',
    titulo: 'Painel do funcionário',
    palavrasChave: ['painel', 'admin', 'funcionario', 'equipe', 'cargo', 'fornecedores', 'postagens', 'senha', 'provisoria', 'google', 'gerente', 'atendente', 'demo'],
    conteudo:
      'Todo site gerenciável entrega o Painel do Funcionário mobile primeiro e sem botão de login com Google. Ele possui 3 abas fixas: Postagens, Equipe e Fornecedores com telefones úteis. A gerência cria contas com senha provisória e o primeiro acesso obriga a troca. Cargos são reutilizáveis e controlam permissões de plenos poderes, contatar clientes, criar postagens e apagar postagens. Em modo demonstração, os acessos públicos são gerente@gerencia.com com senha gerente e atendente@gerencia.com com senha atendente.',
  },
  {
    id: 'padrao-qualidade',
    titulo: 'Padrão obrigatório em todos os projetos',
    palavrasChave: ['padrao', 'qualidade', 'acessibilidade', 'daltonismo', 'daltonico', 'claro', 'escuro', 'tema', 'mobile', 'skeleton', 'erro', 'silencioso', '4g', 'whatsapp'],
    conteudo: padraoQualidade.map((item) => `${item.titulo}: ${item.descricao}`).join(' '),
  },
  {
    id: 'ia-custos',
    titulo: 'Custos externos de IA e WhatsApp',
    palavrasChave: ['api', 'groq', 'gemini', 'token', 'custo', 'meta', 'whatsapp', 'mensal', 'alucinacao', 'base'],
    conteudo:
      'Todo agente de IA trabalha ancorado na base de conhecimento oficial do negócio para não inventar preços nem serviços. O consumo mensal da API de IA e eventuais taxas da API oficial do WhatsApp ficam separados na conta do próprio cliente, garantindo transparência conforme o volume de mensagens.',
  },
  {
    id: 'pwa-vs-loja',
    titulo: 'Aplicativo instalável sem taxa de loja',
    palavrasChave: ['pwa', 'app', 'loja', 'play store', 'app store', 'apple', 'google', 'instalar', 'offline', 'diferenca'],
    conteudo:
      'O aplicativo instalável funciona direto pelo navegador e é adicionado à tela inicial no Android e no iPhone, abrindo em tela cheia e com suporte offline. Não exige taxa anual nem processo longo de aprovação nas lojas da Apple e do Google.',
  },
  {
    id: 'projetos-publicados',
    titulo: 'Projetos reais publicados',
    palavrasChave: ['publicado', 'portfolio', 'exemplo', 'cliente', 'genebra', 'associacao', 'guia bula', 'bula', 'anvisa', 'remedio'],
    conteudo: projetosPublicados
      .map((p) => `${p.nome} (${p.url}): ${p.resumo}`)
      .join(' '),
  },
  {
    id: 'processo',
    titulo: 'Como funciona o atendimento',
    palavrasChave: ['prazo', 'processo', 'etapa', 'como funciona', 'prototipo', 'entrega', 'pagamento'],
    conteudo:
      'O trabalho começa com uma conversa direta no WhatsApp para fechar escopo e valor. Você recebe um link navegável para testar no celular antes da entrega final.',
  },
  {
    id: 'contato',
    titulo: 'Contatos diretos de Rafa Munhoz',
    palavrasChave: ['contato', 'whatsapp', 'telefone', 'numero', 'email', 'e-mail', 'linkedin', 'github', 'falar'],
    conteudo: `Rafa Munhoz atua com ${perfil.cargo}. WhatsApp direto: ${perfil.whatsappExibicao}. E-mail: ${perfil.email}. GitHub: ${perfil.github}. LinkedIn: ${perfil.linkedin}.`,
  },
]
