export const siteConfig = {
  siteId: 'modelo-oficina-sistema',
  categoria: 'modelos',
  nome: 'Oficina Ponto Certo',
  subtitulo: 'Diagnóstico e Manutenção Automotiva',
  descricao:
    'Revisão programada, injeção eletrônica, freios, suspensão e climatização com registro transparente de cada etapa da ordem de serviço.',
  endereco: {
    rua: 'Av. Engenheiro Armando de Arruda Pereira, 1840',
    bairro: 'Jabaquara',
    cidade: 'São Paulo',
    estado: 'SP',
    cep: '04308-001',
  },
  horarios: [
    'Segunda a sexta: 08h00 às 18h00',
    'Sábado: 08h30 às 13h00',
    'Domingo: fechado',
  ],
  telefone: '(11) 3842-7190',
  whatsapp: '(11) 98412-7190',
  emailContato: 'atendimento@oficinapontocerto.exemplo',
  urlPortfolio: 'https://rafamunhozdev.web.app/',
}

export const servicosPrincipais = [
  {
    id: 'revisao',
    titulo: 'Revisão programada',
    resumo:
      'Troca de óleo, filtros, correias e inspeção completa de 42 itens seguindo o plano da montadora.',
    prazoMedio: 'No mesmo dia',
  },
  {
    id: 'diagnostico',
    titulo: 'Diagnóstico eletrônico',
    resumo:
      'Leitura computadorizada de módulos, sensores de injeção, ignição e testes de bateria e alternador.',
    prazoMedio: 'Até 2 horas',
  },
  {
    id: 'freios',
    titulo: 'Freios e suspensão',
    resumo:
      'Substituição de pastilhas, discos, fluido DOT4, amortecedores, bandejas e alinhamento técnico.',
    prazoMedio: '4 horas a 1 dia',
  },
  {
    id: 'climatizacao',
    titulo: 'Arrefecimento e climatização',
    resumo:
      'Limpeza do sistema de arrefecimento, troca de válvula termostática, carga de gás e higienização.',
    prazoMedio: '3 a 5 horas',
  },
]

export const categoriasPostagem = [
  'Aviso operacional',
  'Campanha sazonal',
  'Dica técnica',
  'Horário especial',
]

export const statusOrdem = [
  'Em análise',
  'Aguardando peça',
  'Pronto para retirada',
  'Concluído',
]

export const credenciaisDemo = {
  clientePrincipal: {
    email: 'cliente@demo.com',
    senha: 'cliente',
    nome: 'Mariana Souza',
  },
  clienteSecundario: {
    email: 'carlos@outrocliente.com',
    senha: 'carlos123',
    nome: 'Carlos Eduardo',
  },
  gerente: {
    email: 'gerente@gerencia.com',
    senha: 'gerente',
  },
  atendente: {
    email: 'atendente@gerencia.com',
    senha: 'atendente',
  },
}
