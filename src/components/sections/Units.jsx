import React from 'react';
import { motion } from 'framer-motion';
import {
  Heart,
  Sparkles,
  Users,
  MapPin,
  Check,
  Home,
  Stethoscope,
  Clock,
  Phone,
  Navigation,
  ArrowRight,
} from 'lucide-react';
import SectionWrapper from '../ui/SectionWrapper';
import {
  units,
  whatsappLink,
  WHATSAPP_MESSAGES,
  scrollToSection,
} from '../../data/units';

const WhatsAppIcon = ({ className = 'w-5 h-5' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const pillars = [
  {
    icon: Heart,
    title: 'Acolhimento em cada detalhe',
    text: 'Recepção atenciosa e ambientes confortáveis do início ao fim do atendimento.',
  },
  {
    icon: Sparkles,
    title: 'Estrutura bem cuidada',
    text: 'Espaços limpos, organizados e preparados para a sua tranquilidade.',
  },
  {
    icon: Users,
    title: 'Para toda a família',
    text: 'Da criança ao idoso, um cuidado próximo e humanizado.',
  },
  {
    icon: MapPin,
    title: 'Perto de você',
    text: 'Duas unidades no município de Trairi, além da coleta de exames em casa.',
  },
];

const HOME_SERVICE = 'Coleta domiciliar de exames';

const Units = () => {
  return (
    <SectionWrapper id="unidades" bgColor="white">
      <div className="flex flex-col items-center text-center mb-12 md:mb-16">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4"
        >
          Nossas Unidades
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
        >
          Um espaço acolhedor,{' '}
          <span className="text-primary">pertinho de você</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg text-secondary max-w-2xl mx-auto"
        >
          Em Trairi e agora também em Flecheiras: ambientes pensados para o seu
          bem-estar, com atendimento humanizado, conforto e a mesma dedicação em
          cada detalhe.
        </motion.p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12">
        {pillars.map((pillar, index) => {
          const Icon = pillar.icon;
          return (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center text-center lg:items-start lg:text-left"
            >
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-3">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-gray-900 mb-1">{pillar.title}</h3>
              <p className="text-sm text-secondary leading-relaxed">{pillar.text}</p>
            </motion.div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-8 items-stretch">
        {units.map((unit, index) => {
          const isNew = unit.id === 'flecheiras';
          return (
            <motion.article
              key={unit.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden group">
                <img
                  src={unit.photo}
                  alt={unit.photoAlt}
                  loading="lazy"
                  style={{ objectPosition: unit.photoPosition }}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span
                  className={`absolute top-4 left-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold shadow-lg ${
                    isNew ? 'bg-primary text-white' : 'bg-white/95 text-primary'
                  }`}
                >
                  {isNew && (
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full rounded-full bg-white opacity-75 animate-ping" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                    </span>
                  )}
                  {unit.tag}
                </span>
              </div>

              <div className="p-6 md:p-8 flex flex-col flex-1">
                <p className="flex items-center gap-1.5 text-primary text-xs font-semibold uppercase tracking-wider mb-2">
                  <MapPin className="w-4 h-4" />
                  {unit.place}
                </p>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{unit.name}</h3>
                <p className="text-secondary leading-relaxed mb-5">{unit.description}</p>

                <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-2 mb-5">
                  {unit.services.map((service) => {
                    const highlight = service === HOME_SERVICE;
                    const Icon = highlight ? Home : Check;
                    return (
                      <li
                        key={service}
                        className={`flex items-start gap-2 text-sm ${
                          highlight ? 'font-semibold text-primary' : 'text-gray-700'
                        }`}
                      >
                        <Icon className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        {service}
                      </li>
                    );
                  })}
                </ul>

                {unit.note && (
                  <div className="bg-primary/5 border border-primary/10 rounded-xl p-4 text-sm text-gray-700 flex items-start gap-3 mb-5">
                    <Stethoscope className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <p>{unit.note}</p>
                  </div>
                )}

                <div className="border-t border-gray-100 pt-5 space-y-3 text-sm text-gray-700">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <span className="break-words min-w-0">
                      {unit.address}, {unit.city}
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      {unit.hours.map((h) => (
                        <p key={h.label}>
                          {h.label}: {h.value}
                        </p>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                    <a
                      href={`tel:+${unit.whatsapp}`}
                      className="hover:text-primary transition-colors duration-300"
                    >
                      {unit.phone}
                    </a>
                  </div>
                </div>

                <div className="mt-auto pt-6 flex flex-col sm:flex-row gap-3">
                  <a
                    href={whatsappLink(unit.whatsapp, WHATSAPP_MESSAGES.consulta)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 transition-all duration-300 bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold rounded-xl px-6 py-3.5"
                  >
                    <WhatsAppIcon />
                    Agendar em {unit.shortName}
                  </a>
                  <a
                    href={unit.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 transition-all duration-300 border-2 border-primary text-primary hover:bg-primary hover:text-white font-semibold rounded-xl px-6 py-3.5"
                  >
                    <Navigation className="w-5 h-5" />
                    Como chegar
                  </a>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mt-10 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6"
      >
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
          <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center flex-shrink-0">
            <Home className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-1">Não pode vir até nós?</h3>
            <p className="text-secondary">
              A coleta domiciliar de exames leva nossa equipe até a sua casa, em
              Trairi e Flecheiras.
            </p>
          </div>
        </div>
        <button
          onClick={() => scrollToSection('coleta-domiciliar')}
          className="inline-flex items-center justify-center gap-2 bg-primary text-white hover:bg-primary-dark rounded-xl px-8 py-4 font-semibold shadow-lg whitespace-nowrap transition-all duration-300"
        >
          Conhecer a coleta domiciliar
          <ArrowRight className="w-5 h-5" />
        </button>
      </motion.div>
    </SectionWrapper>
  );
};

export default Units;
