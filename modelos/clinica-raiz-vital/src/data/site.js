export const siteConfig = {
  siteId: 'modelo-clinica',
  categoria: 'modelos',
  nomeClinica: 'Clínica Raiz Vital',
  slogan: 'Cuidado integrado no seu ritmo',
  subtitulo:
    'Atendimento humanizado em Nutrição, Fisioterapia, Psicologia e Clínica Geral, com escuta atenta e planos de cuidado realistas.',
  endereco: 'Rua das Acácias, 412, Jardim Botânico, Sorocaba, SP',
  horario: 'Segunda a sexta, das 8h às 19h. Sábados, das 8h às 13h.',
  telefoneExibicao: '15 3012-4890',
  whatsappModelo: '5515981539443',
  portfolioUrl: 'https://rafamunhozdev.web.app/',
  credito: 'criado por Rafa Munhoz',
}

export const navegacao = [
  { to: '/', label: 'Início' },
  { to: '/especialidades', label: 'Especialidades' },
  { to: '/equipe', label: 'Equipe' },
  { to: '/duvidas', label: 'Dúvidas' },
  { to: '/contato', label: 'Agendamento' },
]

export const pilaresCuidado = [
  {
    id: 'escuta',
    titulo: 'Consultas sem pressa',
    descricao:
      'Tempo reservado para ouvir sua história completa, alinhar expectativas e evitar condutas padronizadas.',
    icone: 'clock',
  },
  {
    id: 'integracao',
    titulo: 'Equipe em diálogo',
    descricao:
      'Quando você precisa de mais de uma área, os profissionais alinham metas entre si com a sua autorização.',
    icone: 'layers',
  },
  {
    id: 'clareza',
    titulo: 'Orientações aplicáveis',
    descricao:
      'Planos pensados para a sua rotina real de trabalho, família e descanso, com retornos bem definidos.',
    icone: 'compass',
  },
]

export const atalhosHome = [
  {
    to: '/especialidades',
    titulo: 'Especialidades',
    resumo: 'Conheça as frentes de atendimento em Nutrição, Fisioterapia, Psicologia e Clínica Geral.',
    acao: 'Ver especialidades',
  },
  {
    to: '/equipe',
    titulo: 'Equipe clínica',
    resumo: 'Veja a formação, o registro profissional e a abordagem de cada especialista da casa.',
    acao: 'Conhecer equipe',
  },
  {
    to: '/duvidas',
    titulo: 'Dúvidas frequentes',
    resumo: 'Informações diretas sobre duração das sessões, reembolso, remarcações e teleconsulta.',
    acao: 'Ler perguntas',
  },
  {
    to: '/contato',
    titulo: 'Pré-agendamento',
    resumo: 'Envie sua preferência de horário e especialidade para receber confirmação da recepção.',
    acao: 'Solicitar horário',
  },
]

export const areasFiltro = [
  'Todas',
  'Nutrição',
  'Fisioterapia',
  'Psicologia',
  'Clínica Geral',
]

export const especialidadesLista = [
  {
    id: 'nutricao-clinica',
    area: 'Nutrição',
    titulo: 'Nutrição Clínica e Comportamental',
    duracao: '60 minutos',
    modalidade: 'Presencial ou teleconsulta',
    descricao:
      'Construção de rotina alimentar sem restrições extremas, respeitando preferências culturais, exames e sinais de fome e saciedade.',
    indicacoes: [
      'Reeducação alimentar sustentável',
      'Saúde metabólica e digestiva',
      'Planejamento de refeições práticas',
    ],
  },
  {
    id: 'nutricao-esportiva',
    area: 'Nutrição',
    titulo: 'Nutrição para Energia e Movimento',
    duracao: '50 minutos',
    modalidade: 'Presencial ou teleconsulta',
    descricao:
      'Ajuste nutricional voltado para disposição no dia a dia, recuperação muscular e constância em atividades físicas recreativas ou regulares.',
    indicacoes: [
      'Melhora de disposição e recuperação',
      'Suporte para treinos de força ou corrida',
      'Adequação proteica e hidratação',
    ],
  },
  {
    id: 'fisioterapia-ortopedica',
    area: 'Fisioterapia',
    titulo: 'Fisioterapia Ortopédica e Postural',
    duracao: '50 minutos',
    modalidade: 'Presencial',
    descricao:
      'Avaliação individual do movimento para reduzir dores articulares, recuperar amplitude e fortalecer estruturas sobrecarregadas.',
    indicacoes: [
      'Dores lombares e cervicais',
      'Reabilitação pós-lesão',
      'Ergonomia aplicada ao trabalho',
    ],
  },
  {
    id: 'fisioterapia-respiratoria',
    area: 'Fisioterapia',
    titulo: 'Fisioterapia Respiratória e Funcional',
    duracao: '50 minutos',
    modalidade: 'Presencial',
    descricao:
      'Exercícios respiratórios e condicionamento gradual para ampliar o fôlego, a tolerância ao esforço e a autonomia nas tarefas diárias.',
    indicacoes: [
      'Recuperação pós-quadros respiratórios',
      'Ganho de capacidade funcional',
      'Treino de respiração diafragmática',
    ],
  },
  {
    id: 'psicologia-clinica',
    area: 'Psicologia',
    titulo: 'Psicoterapia Individual para Adultos',
    duracao: '50 minutos',
    modalidade: 'Presencial ou teleconsulta',
    descricao:
      'Espaço sigiloso de elaboração emocional para lidar com ansiedade, transições de carreira, luto, limites e autocuidado.',
    indicacoes: [
      'Manejo de estresse e ansiedade',
      'Organização emocional em mudanças',
      'Construção de limites saudáveis',
    ],
  },
  {
    id: 'psicologia-sono',
    area: 'Psicologia',
    titulo: 'Acompanhamento em Rotina de Sono e Fadiga',
    duracao: '50 minutos',
    modalidade: 'Teleconsulta',
    descricao:
      'Intervenções baseadas em terapia cognitivo-comportamental para insônia leve, desaceleração noturna e higiene do sono.',
    indicacoes: [
      'Dificuldade para iniciar o sono',
      'Despertar cansado ao amanhecer',
      'Desaceleração após jornadas intensas',
    ],
  },
  {
    id: 'clinica-geral-preventiva',
    area: 'Clínica Geral',
    titulo: 'Consulta Médica Preventiva e Acompanhamento',
    duracao: '45 minutos',
    modalidade: 'Presencial ou teleconsulta',
    descricao:
      'Avaliação global de saúde, solicitação criteriosa de exames, revisão de histórico familiar e coordenação com as demais especialidades.',
    indicacoes: [
      'Check-up anual personalizado',
      'Avaliação de exames laboratoriais',
      'Acompanhamento de pressão e glicemia',
    ],
  },
  {
    id: 'clinica-geral-longevidade',
    area: 'Clínica Geral',
    titulo: 'Cuidado Contínuo e Envelhecimento Ativo',
    duracao: '50 minutos',
    modalidade: 'Presencial',
    descricao:
      'Revisão periódica de medicações, prevenção de quedas, preservação de massa muscular e autonomia em todas as fases da vida adulta.',
    indicacoes: [
      'Revisão de uso contínuo de medicamentos',
      'Prevenção de perda de força e equilíbrio',
      'Plano anual de vacinação e rastreios',
    ],
  },
]

export const equipeClinica = [
  {
    id: 'camila-ferraz',
    iniciais: 'CF',
    nome: 'Dra. Camila Ferraz',
    area: 'Clínica Geral',
    registro: 'CRM-SP 184320',
    formacao: 'Medicina Preventiva e Saúde da Família',
    bio: 'Atua na coordenação do cuidado contínuo, unindo prevenção baseada em evidências com explicações claras sobre cada exame e conduta.',
    destaques: ['Check-up personalizado', 'Revisão clínica integrada', 'Envelhecimento ativo'],
    corFundo: '#d8ebe7',
    corTexto: '#0d4d47',
  },
  {
    id: 'rafael-nogueira',
    iniciais: 'RN',
    nome: 'Dr. Rafael Nogueira',
    area: 'Fisioterapia',
    registro: 'CREFITO-3 219405-F',
    formacao: 'Fisioterapia Traumato-Ortopédica e Movimento',
    bio: 'Especialista em reabilitação funcional e dor crônica. Prioriza exercícios ativos que o paciente consegue manter em casa com segurança.',
    destaques: ['Coluna e articulações', 'Reabilitação funcional', 'Prevenção de lesões'],
    corFundo: '#e0e9f2',
    corTexto: '#1d3f5e',
  },
  {
    id: 'beatriz-alencar',
    iniciais: 'BA',
    nome: 'Beatriz Alencar',
    area: 'Nutrição',
    registro: 'CRN-3 48210',
    formacao: 'Nutrição Clínica e Comportamento Alimentar',
    bio: 'Trabalha a relação tranquila com a comida, montando cardápios flexíveis a partir dos alimentos que já fazem parte da rotina da casa.',
    destaques: ['Nutrição sem extremismos', 'Saúde intestinal', 'Rotina alimentar prática'],
    corFundo: '#e7ecdc',
    corTexto: '#2d4720',
  },
  {
    id: 'helena-tavares',
    iniciais: 'HT',
    nome: 'Helena Tavares',
    area: 'Psicologia',
    registro: 'CRP 06-148920',
    formacao: 'Psicologia Clínica e Terapia Cognitivo-Comportamental',
    bio: 'Conduz atendimentos acolhedores e estruturados para ansiedade, esgotamento profissional e reorganização de hábitos de sono.',
    destaques: ['Manejo de ansiedade', 'Saúde emocional no trabalho', 'Higiene do sono'],
    corFundo: '#ece4ee',
    corTexto: '#4a2b52',
  },
]

export const perguntasFrequentes = [
  {
    id: 'como-funciona-pre-agendamento',
    pergunta: 'Como funciona o pré-agendamento pelo site?',
    resposta:
      'Você escolhe a especialidade e informa seus dados e preferência de turno. Nossa recepção responde em horário comercial com os horários disponíveis para confirmar a consulta. Neste ambiente demonstrativo, nenhum dado é enviado a servidores externos.',
  },
  {
    id: 'atendimento-online-presencial',
    pergunta: 'As consultas acontecem presencialmente ou por teleconsulta?',
    resposta:
      'Nutrição, Psicologia e Clínica Geral oferecem atendimentos presenciais e por teleconsulta em sala de vídeo segura. Já a Fisioterapia exige avaliação física presencial para testes de movimento e condutas manuais.',
  },
  {
    id: 'convenios-reembolso',
    pergunta: 'A clínica atende convênios ou emite recibo para reembolso?',
    resposta:
      'Os atendimentos são particulares com horário estendido para garantir escuta sem pressa. Emitimos nota fiscal e relatório detalhado logo após a consulta para solicitação de reembolso junto ao seu plano de saúde.',
  },
  {
    id: 'remarcacao-cancelamento',
    pergunta: 'Qual é o prazo para remarcar ou cancelar uma consulta?',
    resposta:
      'Pedimos o aviso com pelo menos 24 horas de antecedência para liberar o horário a outro paciente em fila de espera. Remarcações dentro desse prazo não têm custo adicional.',
  },
  {
    id: 'o-que-levar-primeira-consulta',
    pergunta: 'O que devo separar para o primeiro atendimento?',
    resposta:
      'Se tiver exames recentes dos últimos seis meses e lista de medicamentos ou suplementos em uso, traga no dia ou envie antes pela confirmação. Não é necessário fazer exames novos antes da primeira conversa.',
  },
  {
    id: 'atendimento-integrado',
    pergunta: 'Posso fazer acompanhamento com mais de uma especialidade?',
    resposta:
      'Sim. Caso deseje, os profissionais trocam informações clínicas essenciais para evitar orientações conflitantes e alinhar metas de alimentação, movimento, sono e saúde geral.',
  },
]

export const modeloInfo = {
  titulo: 'Sobre este modelo',
  subtitulo: 'Nível II — Site Completo Multipáginas',
  resumo:
    'Este protótipo demonstra um site institucional completo para clínicas e consultórios, com páginas separadas por objetivo, navegação acessível por teclado e proteção explícita contra falhas silenciosas.',
  topicos: [
    {
      titulo: 'Arquitetura multipáginas em subpasta',
      texto:
        'Cada área tem sua própria rota dedicada para especialidades, equipe, dúvidas e contato, mantendo carregamento rápido, URLs compartilháveis e compatibilidade com publicação em subpasta.',
    },
    {
      titulo: 'Defesa contra erro silencioso e pulo de layout',
      texto:
        'As transições de filtro e o formulário de pré-agendamento reservam espaço fixo com skeleton loading e exibem estados claros de vazio, erro recuperável e sucesso com resumo.',
    },
    {
      titulo: 'Acessibilidade e adaptação visual',
      texto:
        'Construído do celular para telas maiores, com tema claro e escuro automático, alvos de toque de pelo menos 44px, ícones acompanhando textos de status e suporte a redução de movimento.',
    },
  ],
}
