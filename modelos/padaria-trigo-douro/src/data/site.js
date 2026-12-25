export const SITE_INFO = {
  siteId: 'modelo-padaria-admin',
  categoria: 'modelos',
  nome: "Padaria Trigo D'Ouro",
  subtitulo: 'Forno de pedra, levain vivo e fornadas ao longo do dia',
  descricao:
    'Pães de fermentação natural, folhados de manteiga e quitandas assadas em pequenas levas com farinha de moinho.',
  endereco: {
    logradouro: 'Rua Fictícia, 000',
    bairro: 'Vila Inventada',
    cidade: 'Cidade Inventada',
    estado: 'UF',
    cep: '00000-000',
  },
  telefone: '(00) 1234-5678',
  telefoneHref: 'tel:+550012345678',
  horarios: [
    { dias: 'Terça a sexta', horario: '07h00 às 19h30' },
    { dias: 'Sábado', horario: '07h30 às 18h00' },
    { dias: 'Domingo', horario: '08h00 às 13h30' },
    { dias: 'Segunda', horario: 'Fechada para descanso da massa' },
  ],
  pilares: [
    {
      id: 'fermentacao',
      titulo: 'Fermentação de 28 horas',
      descricao: 'Massas maturadas a frio para casca crocante, miolo leve e digestão suave.',
    },
    {
      id: 'moinho',
      titulo: 'Farinhas selecionadas',
      descricao: 'Grãos moídos em pedra combinados com manteiga de fazenda e sal marinho.',
    },
    {
      id: 'fornadas',
      titulo: 'Fornadas em tempo real',
      descricao: 'A equipe atualiza a vitrine no painel interno assim que cada leva sai do forno.',
    },
  ],
  modeloInfo: {
    nivel: 'Nível III',
    titulo: 'Site Gerenciável com Painel do Funcionário',
    urlPortfolio: 'https://rafamunhozdev.web.app/',
  },
}
