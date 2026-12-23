// Dados embutidos do biolink. A página é desenhada com eles na hora; depois o conteúdo
// editado no CRM (Supabase) entra no lugar, se for diferente. Mesmo formato do JSON
// devolvido por clinicagalvao_biolink_publico().
const wa = (numero, mensagem) => `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`

const TRAIRI = '5585996438060'
const FLECHEIRAS = '5585998430074'

export const DADOS_INICIAIS = {
  config: {
    nome: 'Clínica Galvão',
    frase: 'Consultas e exames pertinho de você.',
    // Texto opcional abaixo da frase (vazio: os selos vêm logo depois do título)
    apoio: '',
    selos: [
      { valor: '+10 anos', rotulo: 'de cuidado' },
      { valor: '+15', rotulo: 'especialidades' },
      { valor: '2', rotulo: 'unidades' },
    ],
    aviso: null,
    mostrar_especialidades: true,
    especialidades: [
      'Cardiologia',
      'Clínico Geral',
      'Coleta Domiciliar',
      'Dermatologia',
      'Estética',
      'Fisioterapia',
      'Fonoaudiologia',
      'Ginecologia',
      'Geriatria',
      'Medicina do Trabalho',
      'Medicina do Tráfego',
      'Neurologia',
      'Nutrição',
      'Nutrologia',
      'Pediatria',
      'Psicologia',
      'Psiquiatria',
      'Ultrassonografia',
    ],
    mostrar_horarios: true,
    horarios: [
      { rotulo: 'Segunda a sexta', valor: '7h às 17h' },
      { rotulo: 'Sábado', valor: '7h às 12h' },
      { rotulo: 'Laboratório', valor: '7h às 10h' },
    ],
  },
  links: [
    {
      id: 1,
      tipo: 'whatsapp',
      titulo: 'Agendar em Trairi',
      descricao: 'WhatsApp da unidade Trairi',
      icone: 'whatsapp',
      destaque: true,
      url: wa(TRAIRI, 'Olá! Vim pelo Instagram e gostaria de agendar um atendimento na unidade Trairi.'),
    },
    {
      id: 2,
      tipo: 'whatsapp',
      titulo: 'Agendar em Flecheiras',
      descricao: 'WhatsApp da unidade Flecheiras',
      icone: 'whatsapp',
      destaque: false,
      url: wa(FLECHEIRAS, 'Olá! Vim pelo Instagram e gostaria de agendar um atendimento na unidade Flecheiras.'),
    },
    {
      id: 3,
      tipo: 'whatsapp',
      titulo: 'Solicitar coleta domiciliar',
      descricao: 'Exames colhidos em casa, em Trairi e Flecheiras',
      icone: 'casa',
      destaque: false,
      url: wa(TRAIRI, 'Olá! Vim pelo Instagram e gostaria de solicitar uma coleta domiciliar de exames.'),
    },
    {
      id: 4,
      tipo: 'mapa',
      titulo: 'Como chegar: Trairi',
      descricao: 'Rua Manoel Teixeira, 215 - Centro',
      icone: 'mapa',
      destaque: false,
      url: 'https://www.google.com/maps/search/?api=1&query=Cl%C3%ADnica%20Galv%C3%A3o%2C%20Rua%20Manoel%20Teixeira%2C%20215%20-%20Centro%2C%20Trairi%20-%20CE',
    },
    {
      id: 5,
      tipo: 'mapa',
      titulo: 'Como chegar: Flecheiras',
      descricao: 'Cowork Sea Side - R. São Pedro, 1150',
      icone: 'mapa',
      destaque: false,
      url: 'https://www.google.com/maps/search/?api=1&query=R.%20S%C3%A3o%20Pedro%2C%201150%20-%20Flecheiras%2C%20Trairi%20-%20CE%2C%2062690-000',
    },
    {
      id: 6,
      tipo: 'url',
      titulo: 'Conheça a clínica',
      descricao: 'Especialidades, equipe e unidades',
      icone: 'site',
      destaque: false,
      url: '/',
    },
    {
      id: 7,
      tipo: 'url',
      titulo: 'Avalie no Google',
      descricao: 'Sua opinião ajuda outras famílias',
      icone: 'estrela',
      destaque: false,
      url: 'https://www.google.com/maps?cid=12682619354517142649',
    },
  ],
}

export const INSTAGRAM = 'https://www.instagram.com/clinicamedicagalvao/'

// Rodapé (fixo no projeto). Os mesmos endereços estão em src/data/units.js, que não é
// importado aqui para não trazer as fotos e textos da landing page para esta página.
export const UNIDADES_RODAPE = [
  { nome: 'Trairi', endereco: 'Rua Manoel Teixeira, 215, Centro' },
  { nome: 'Flecheiras', endereco: 'Cowork Sea Side, R. São Pedro, 1150' },
]
