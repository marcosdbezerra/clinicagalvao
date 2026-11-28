import trairiPhoto from '../assets/unidades/trairi.webp';
import flecheirasPhoto from '../assets/unidades/flecheiras.webp';

export const WHATSAPP_MESSAGES = {
  consulta: 'Olá! Gostaria de agendar uma consulta.',
  coleta: 'Olá! Gostaria de agendar uma coleta domiciliar de exames.',
};

export const whatsappLink = (number, message = WHATSAPP_MESSAGES.consulta) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

export const scrollToSection = (id) => {
  const element = document.getElementById(id);
  if (element) {
    window.scrollTo({ top: element.offsetTop - 80, behavior: 'smooth' });
  }
};

const sharedHours = [
  { label: 'Segunda a sexta', value: '7h às 17h' },
  { label: 'Sábado', value: '7h às 12h' },
  { label: 'Laboratório', value: '7h às 10h' },
];

const sharedSchedule = [
  { day: 'Segunda-feira', clinic: '07:00 - 17:00', lab: '07:00 - 10:00' },
  { day: 'Terça-feira', clinic: '07:00 - 17:00', lab: '07:00 - 10:00' },
  { day: 'Quarta-feira', clinic: '07:00 - 17:00', lab: '07:00 - 10:00' },
  { day: 'Quinta-feira', clinic: '07:00 - 17:00', lab: '07:00 - 10:00' },
  { day: 'Sexta-feira', clinic: '07:00 - 17:00', lab: '07:00 - 10:00' },
  { day: 'Sábado', clinic: '07:00 - 12:00', lab: '07:00 - 10:00' },
];

export const units = [
  {
    id: 'trairi',
    name: 'Unidade Trairi',
    shortName: 'Trairi',
    tag: 'Sede',
    place: 'Centro de Trairi',
    photo: trairiPhoto,
    photoAlt: 'Fachada da Clínica Galvão em Trairi',
    photoPosition: 'center',
    description:
      'Nossa sede, no centro de Trairi, reúne consultórios, laboratório e uma equipe multidisciplinar em um ambiente climatizado, acessível e preparado para receber você e sua família com conforto e atenção.',
    services: [
      'Mais de 15 especialidades',
      'Laboratório',
      'Ultrassonografia',
      'Medicina do Trabalho e do Tráfego',
      'Estacionamento próprio',
      'Coleta domiciliar de exames',
    ],
    address: 'Rua Manoel Teixeira, 215 - Centro',
    city: 'Trairi - CE',
    cep: '62690-000',
    phone: '(85) 99643-8060',
    whatsapp: '5585996438060',
    hours: sharedHours,
    schedule: sharedSchedule,
    amenities: {
      title: 'Acessibilidade e Conforto',
      items: [
        'Acesso completo para cadeirantes',
        'Estacionamento próprio gratuito',
        'Atendimento prioritário',
        'Ambiente climatizado',
      ],
    },
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent('Clínica Galvão, Rua Manoel Teixeira, 215 - Centro, Trairi - CE'),
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3983.293471036962!2d-39.2668672!3d-3.2772194!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7c1089cf1a2f267%3A0xb001b71b877cfc79!2zQ2zDrW5pY2EgR2FsdsOjbw!5e0!3m2!1spt-BR!2sbr!4v1772723885192!5m2!1spt-BR!2sbr',
  },
  {
    id: 'flecheiras',
    name: 'Unidade Flecheiras',
    shortName: 'Flecheiras',
    tag: 'Nova unidade',
    place: 'Cowork Sea Side',
    photo: flecheirasPhoto,
    photoAlt: 'Fachada do Cowork Sea Side, onde funciona a Clínica Galvão em Flecheiras',
    photoPosition: 'center 10%',
    description:
      'A Clínica Galvão chegou em Flecheiras! No Cowork Sea Side, um espaço novo e aconchegante leva atendimento em Clínico Geral, cuidados rápidos do dia a dia e o nosso laboratório para mais perto de você e da sua família.',
    services: [
      'Clínico Geral',
      'Teste de glicemia',
      'Aferição de pressão arterial',
      'Curativos e retirada de pontos',
      'Avaliação do peso corporal',
      'Coleta domiciliar de exames',
    ],
    note:
      'Clínico Geral com Dr. Artur Gadelha e Dra. Gislayne Bezerra: controle do peso, ganho de massa muscular, falta de vitaminas, avaliação de exames laboratoriais e perfil hormonal.',
    address: 'Cowork Sea Side - R. São Pedro, 1150 - Flecheiras',
    city: 'Trairi - CE',
    cep: '62690-000',
    phone: '(85) 99843-0074',
    whatsapp: '5585998430074',
    hours: sharedHours,
    schedule: sharedSchedule,
    amenities: {
      title: 'Serviços nesta unidade',
      items: [
        'Consultas com Clínico Geral',
        'Teste de glicemia',
        'Aferição de pressão arterial',
        'Curativos e retirada de pontos',
        'Avaliação do peso corporal',
      ],
    },
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent('R. São Pedro, 1150 - Flecheiras, Trairi - CE, 62690-000'),
    mapEmbedUrl:
      'https://www.google.com/maps?q=' +
      encodeURIComponent('R. São Pedro, 1150 - Flecheiras, Trairi - CE, 62690-000') +
      '&output=embed',
  },
];

export const homeCollection = {
  whatsapp: '5585996438060',
  phone: '(85) 99643-8060',
  coverage: 'Trairi e Flecheiras',
  scheduling: 'Com agendamento prévio pelo WhatsApp',
};

export const EMAIL = 'clinicagalvao@hotmail.com';
