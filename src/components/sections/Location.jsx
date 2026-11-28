import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  Navigation,
  Accessibility,
  Stethoscope,
  Home,
} from 'lucide-react';
import SectionWrapper from '../ui/SectionWrapper';
import {
  units,
  homeCollection,
  whatsappLink,
  WHATSAPP_MESSAGES,
  scrollToSection,
  EMAIL,
} from '../../data/units';

const WhatsAppIcon = ({ className = 'w-5 h-5' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const Location = () => {
  const [activeUnitId, setActiveUnitId] = useState('trairi');
  const unit = units.find((u) => u.id === activeUnitId);

  return (
    <SectionWrapper id="location" bgColor="light">
      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-12 md:mb-16">
          {/* WhatsApp CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-gradient-to-br w-full md:w-[80%] lg:w-[60%] from-[#25D366]/10 to-[#25D366]/5 rounded-2xl p-8 text-center mb-8"
          >
            <div className="w-16 h-16 bg-[#25D366] rounded-2xl flex items-center justify-center mx-auto mb-4">
              <WhatsAppIcon className="w-8 h-8 text-white" />
            </div>
            <h4 className="text-xl font-bold text-gray-900 mb-2">
              Agende sua consulta pelo WhatsApp
            </h4>
            <p className="text-secondary mb-6">
              Escolha a unidade mais perto de você e fale direto com a nossa equipe pelo WhatsApp.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              {units.map((u) => (
                <a
                  key={u.id}
                  href={whatsappLink(u.whatsapp, WHATSAPP_MESSAGES.consulta)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 px-6 py-4 bg-[#25D366] text-white font-semibold rounded-xl hover:bg-[#20bd5a] transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <WhatsAppIcon />
                  Agendar em {u.shortName}
                </a>
              ))}
            </div>
            <p className="mt-4 text-sm text-secondary">
              Prefere fazer seus exames em casa?{' '}
              <a
                href={whatsappLink(homeCollection.whatsapp, WHATSAPP_MESSAGES.coleta)}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary hover:underline"
              >
                Agende a coleta domiciliar
              </a>
            </p>
          </motion.div>
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4"
        >
          Localização e Horários
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
        >
          Venha nos visitar em nossas{' '}
          <span className="text-primary">unidades</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg text-secondary max-w-2xl mx-auto"
        >
          Duas unidades com fácil acesso e estrutura completa para atender você
          e sua família, em Trairi e em Flecheiras.
        </motion.p>
      </div>

      <div className="flex justify-center mb-8">
        <div
          role="tablist"
          aria-label="Selecione a unidade"
          className="bg-white rounded-full p-1.5 shadow-md inline-flex max-w-full"
        >
          {units.map((u) => {
            const active = u.id === activeUnitId;
            return (
              <button
                key={u.id}
                role="tab"
                id={`tab-${u.id}`}
                aria-selected={active}
                aria-controls="unit-panel"
                onClick={() => setActiveUnitId(u.id)}
                className={`px-4 sm:px-6 py-2.5 rounded-full text-sm sm:text-base font-semibold transition-all duration-300 ${
                  active ? 'bg-primary text-white shadow' : 'text-secondary hover:text-primary'
                }`}
              >
                {u.name}
              </button>
            );
          })}
        </div>
      </div>

      <div
        id="unit-panel"
        role="tabpanel"
        aria-labelledby={`tab-${unit.id}`}
        className="grid lg:grid-cols-2 gap-8 items-stretch"
      >
        {/* Left Column - Map and Contact */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col space-y-6"
        >
          {/* Map Card */}
          <div className="relative rounded-2xl overflow-hidden shadow-xl group">
            <iframe
              key={unit.id}
              src={unit.mapEmbedUrl}
              width="100%"
              height="350"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full"
              title={`Mapa da ${unit.name}`}
            />
            <a
              href={unit.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 right-2 bg-primary text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:bg-primary-dark transition-all duration-300 flex items-center gap-2 hover:-translate-y-1"
            >
              <Navigation className="w-5 h-5" />
              Abrir no Google Maps
            </a>
          </div>

          {/* Contact Information */}
          <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-6 space-y-8 flex-1">
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div className="min-w-0">
                <h4 className="font-bold text-gray-900 mb-1">Endereço</h4>
                <p className="text-secondary break-words leading-[1.2]">{unit.address}, {unit.city}</p>
                <p className="text-secondary text-sm">CEP: {unit.cep}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-gray-900 mb-1">Telefone e WhatsApp</h4>
                <div className="flex flex-col items-start gap-1">
                  <a
                    href={`tel:+${unit.whatsapp}`}
                    className="text-secondary hover:text-primary transition-colors duration-300"
                  >
                    {unit.phone}
                  </a>
                  <a
                    href={whatsappLink(unit.whatsapp, WHATSAPP_MESSAGES.consulta)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-[#25D366] hover:underline"
                  >
                    Conversar no WhatsApp
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-gray-900 mb-1">E-mail</h4>
                <a
                  href={`mailto:${EMAIL}`}
                  className="text-secondary hover:text-primary transition-colors duration-300"
                >
                  {EMAIL}
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column - Schedule and Accessibility */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col space-y-6"
        >
          {/* Schedule Table */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="bg-gradient-to-r from-primary to-primary-dark p-6">
              <h3 className="text-2xl font-bold text-white flex items-center gap-3">
                <Clock className="w-7 h-7" />
                Horário de Atendimento
              </h3>
              <p className="text-sm text-white/90 font-medium mt-1">{unit.name}</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm font-bold text-gray-900">
                      Dia
                    </th>
                    <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm font-bold text-gray-900">
                      Consultas
                    </th>
                    <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm font-bold text-gray-900">
                      Laboratório
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {unit.schedule.map((row, index) => (
                    <motion.tr
                      key={`${unit.id}-${row.day}`}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="hover:bg-primary/5 transition-colors duration-200"
                    >
                      <td className="px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm font-semibold text-gray-900">
                        {row.day}
                      </td>
                      <td className="px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-secondary whitespace-nowrap">
                        {row.clinic}
                      </td>
                      <td className="px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-secondary whitespace-nowrap">
                        {row.lab}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-6 bg-gray-50 border-t border-gray-200">
              <div className="text-sm text-secondary text-center space-y-1">
                <p>
                  <span className="font-semibold text-primary">Domingo:</span> Fechado
                </p>
                <p>
                  <span className="font-semibold text-primary">Coleta domiciliar:</span>{' '}
                  {homeCollection.scheduling}
                </p>
              </div>
            </div>
          </div>

          {/* Unit amenities */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 flex-1">
            <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
              {unit.id === 'trairi' ? (
                <Accessibility className="w-5 h-5 text-primary" />
              ) : (
                <Stethoscope className="w-5 h-5 text-primary" />
              )}
              {unit.amenities.title}
            </h4>
            <ul className="space-y-2 text-secondary text-sm">
              {unit.amenities.items.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-primary mt-1">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Home collection */}
          <div className="bg-gradient-to-br from-teal-700 to-teal-800 text-white rounded-2xl p-6 shadow-lg">
            <h4 className="text-xl font-bold mb-2 flex items-center gap-3">
              <Home className="w-6 h-6 flex-shrink-0" />
              Coleta domiciliar de exames
            </h4>
            <p className="text-teal-50 mb-5">
              Não pode vir até a clínica? Nossa equipe vai até você em Trairi e Flecheiras, com todo o cuidado e os materiais necessários.
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
              <a
                href={whatsappLink(homeCollection.whatsapp, WHATSAPP_MESSAGES.coleta)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white text-teal-800 font-semibold rounded-xl px-6 py-3 hover:bg-teal-50 transition-all duration-300"
              >
                Agendar coleta em casa
              </a>
              <button
                onClick={() => scrollToSection('coleta-domiciliar')}
                className="font-semibold underline underline-offset-4 hover:text-teal-100 transition-colors duration-300"
              >
                Saiba mais
              </button>
            </div>
          </div>

        </motion.div>
      </div>
    </SectionWrapper>
  );
};

export default Location;
