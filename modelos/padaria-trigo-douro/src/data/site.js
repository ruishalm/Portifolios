export const SITE_INFO = {
  siteId: 'modelo-padaria-admin',
  categoria: 'modelos',
  nome: "Padaria Trigo D'Ouro",
  subtitulo: 'Forno de pedra, levain vivo e fornadas ao longo do dia',
  descricao:
    'Pães de fermentação natural, folhados de manteiga e quitandas assadas em pequenas levas com farinha de moinho.',
  endereco: {
    logradouro: 'Rua das Amoreiras, 418',
    bairro: 'Vila Madalena',
    cidade: 'São Paulo',
    estado: 'SP',
    cep: '05442-000',
  },
  telefone: '(11) 3042-7718',
  telefoneHref: 'tel:+551130427718',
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
