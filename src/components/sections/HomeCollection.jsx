import { motion } from 'framer-motion';
import { Home, ShieldCheck, Clock, MapPin } from 'lucide-react';
import SectionWrapper from '../ui/SectionWrapper';
import { whatsappLink, WHATSAPP_MESSAGES, homeCollection } from '../../data/units';
import coletaBraco from '../../assets/coleta/coleta-braco.webp';
import coletaTubo from '../../assets/coleta/coleta-tubo.webp';
import coletaAtendimento from '../../assets/coleta/coleta-atendimento.webp';

const WhatsAppIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const benefits = [
  {
    icon: Home,
    title: 'No conforto de casa',
    text: 'Ideal para idosos, crianças, pacientes acamados ou com dificuldade de locomoção.',
  },
  {
    icon: ShieldCheck,
    title: 'Profissionais treinados',
    text: 'Equipe capacitada e materiais adequados para uma coleta segura.',
  },
  {
    icon: Clock,
    title: 'Praticidade na rotina',
    text: 'Sem deslocamento e sem espera: a coleta acontece no horário agendado.',
  },
  {
    icon: MapPin,
    title: 'Trairi e Flecheiras',
    text: 'Atendimento domiciliar disponível nas duas regiões.',
  },
];

const steps = [
  {
    title: 'Chame no WhatsApp',
    text: 'Fale com a nossa equipe e informe os exames solicitados.',
  },
  {
    title: 'Agende dia e horário',
    text: 'Combinamos o melhor momento para você e orientamos o preparo.',
  },
  {
    title: 'Receba a equipe em casa',
    text: 'Um profissional vai até você e realiza a coleta com todo o cuidado.',
  },
];

const HomeCollection = () => {
  return (
    <SectionWrapper id="coleta-domiciliar" bgColor="white">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative pb-8"
        >
          <div className="absolute -top-8 -left-8 w-72 h-72 bg-primary/15 rounded-full blur-3xl -z-10" />

          <div className="grid grid-cols-[1.6fr_1fr] gap-3 sm:gap-4 h-72 sm:h-96 lg:h-[440px]">
            <img
              src={coletaBraco}
              alt="Profissional da Clínica Galvão realizando coleta de sangue"
              loading="lazy"
              className="w-full h-full object-cover object-center rounded-3xl shadow-2xl"
            />
            <img
              src={coletaTubo}
              alt="Tubo de coleta de exame de sangue"
              loading="lazy"
              className="w-full h-full object-cover object-[65%_center] rounded-3xl shadow-xl"
            />
          </div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-0 left-4 sm:left-6 bg-white rounded-xl shadow-xl px-4 py-3 flex items-center gap-3"
          >
            <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
              <Home className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-secondary">Sua rotina é corrida?</p>
              <p className="text-sm font-bold text-gray-900">Nós vamos até você!</p>
            </div>
          </motion.div>
        </motion.div>

        <div>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4"
          >
            Coleta Domiciliar
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
          >
            Seus exames, <span className="text-primary">no conforto do seu lar</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-secondary leading-relaxed mb-8"
          >
            Para algumas famílias, levar o paciente até o laboratório exige planejamento. Com a
            coleta domiciliar da Clínica Galvão, profissionais treinados vão até você com todos os
            materiais necessários para realizar a coleta com segurança, cuidado e praticidade.
          </motion.p>

          <div className="grid sm:grid-cols-2 gap-5">
            {benefits.map(({ icon: Icon, title, text }, index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="flex items-start gap-4"
              >
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex-shrink-0 flex items-center justify-center">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">{title}</h3>
                  <p className="text-sm text-secondary">{text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-12 md:mt-16 rounded-3xl overflow-hidden bg-gradient-to-br from-teal-700 to-teal-800 text-white shadow-xl grid lg:grid-cols-[minmax(0,1fr)_380px]"
      >
        <div className="p-8 md:p-10">
          <h3 className="text-2xl md:text-3xl font-bold">Como funciona a coleta em casa</h3>

          <div className="grid sm:grid-cols-3 gap-6 mt-6">
            {steps.map((step, index) => (
              <div key={step.title}>
                <div className="w-10 h-10 rounded-full bg-white text-teal-800 font-bold flex items-center justify-center mb-3">
                  {index + 1}
                </div>
                <h4 className="font-bold mb-1">{step.title}</h4>
                <p className="text-sm text-teal-50">{step.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
            <a
              href={whatsappLink(homeCollection.whatsapp, WHATSAPP_MESSAGES.coleta)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white text-teal-800 font-semibold rounded-xl px-8 py-4 shadow-lg hover:-translate-y-1 hover:shadow-xl transition-all duration-300 whitespace-nowrap"
            >
              <WhatsAppIcon className="w-5 h-5 text-[#25D366]" />
              Agendar coleta domiciliar
            </a>
            <p className="text-sm text-teal-50">
              Para agendar é fácil, só chamar no WhatsApp:{' '}
              <strong className="whitespace-nowrap">{homeCollection.phone}</strong>
            </p>
          </div>
        </div>

        <div className="relative">
          <img
            src={coletaAtendimento}
            alt="Atendimento de coleta de exames da Clínica Galvão"
            loading="lazy"
            className="w-full h-64 sm:h-72 lg:absolute lg:inset-0 lg:h-full object-cover object-[center_45%]"
          />
        </div>
      </motion.div>
    </SectionWrapper>
  );
};

export default HomeCollection;
