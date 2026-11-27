import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TREATMENTS_DATA, DentalTreatment } from '../data/dentalData';
import { ArrowUpRight, CheckCircle2, X, Calendar, Sparkles, Stethoscope } from 'lucide-react';

interface TreatmentsSectionProps {
  onSelectTreatmentForBooking: (treatmentTitle: string) => void;
}

export const TreatmentsSection: React.FC<TreatmentsSectionProps> = ({
  onSelectTreatmentForBooking,
}) => {
  const [selectedTreatment, setSelectedTreatment] = useState<DentalTreatment | null>(null);

  return (
    <section
      id="tratamientos"
      aria-labelledby="treatments-heading"
      className="py-20 lg:py-32 bg-alabaster border-b border-sage/20"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
        {/* Cabecera Editorial */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-linen text-forest font-sans text-xs font-semibold tracking-[0.18em] uppercase">
              <span>ESPECIALIDADES ODONTOLÓGICAS</span>
            </div>
            {/* Título Exacto Requerido */}
            <h2
              id="treatments-heading"
              className="font-serif font-semibold text-4xl sm:text-5xl xl:text-6xl text-anthracite tracking-tight leading-[1.05]"
            >
              TRATAMIENTOS{' '}
              <span className="italic font-normal text-forest">PENSADOS PARA TI.</span>
            </h2>
          </div>

          <p className="font-sans text-sm sm:text-base text-olive max-w-md leading-relaxed">
            Abordamos cada especialidad desde la prevención, el diagnóstico riguroso y la
            personalización clínica. Selecciona cualquier tratamiento para conocer su protocolo y
            solicitar valoración.
          </p>
        </div>

        {/* Grid de 8 Tarjetas Interactivas Premium */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TREATMENTS_DATA.map((treatment, idx) => (
            <motion.article
              key={treatment.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="group bg-white rounded-3xl border border-sage/25 overflow-hidden shadow-editorial hover:shadow-editorial-hover hover:border-forest/40 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Fotografía del tratamiento con badge numérico */}
                <div className="relative h-48 overflow-hidden bg-linen">
                  <img
                    src={treatment.image}
                    alt={`${treatment.number} — ${treatment.title}`}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-anthracite/45 via-transparent to-transparent" />

                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-alabaster/95 text-forest font-sans text-xs font-bold tracking-widest">
                      {treatment.number}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-anthracite/80 backdrop-blur-sm text-alabaster font-sans text-[11px] font-medium">
                      {treatment.categoryTag}
                    </span>
                  </div>
                </div>

                {/* Contenido de la tarjeta */}
                <div className="p-6">
                  <h3 className="font-serif text-2xl font-semibold text-anthracite group-hover:text-forest transition-colors">
                    {treatment.number} — {treatment.title}
                  </h3>
                  <p className="mt-2.5 font-sans text-sm text-olive leading-relaxed">
                    {treatment.shortDescription}
                  </p>
                </div>
              </div>

              {/* Pie de tarjeta: Enlace interactivo "Descubrir tratamiento" */}
              <div className="px-6 pb-6 pt-3 border-t border-linen flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setSelectedTreatment(treatment)}
                  aria-label={`Descubrir tratamiento: ${treatment.title}`}
                  className="inline-flex items-center gap-2 font-sans text-xs font-semibold tracking-[0.14em] uppercase text-forest group-hover:text-anthracite transition-colors cursor-pointer"
                >
                  <span>Descubrir tratamiento</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Modal / Drawer Clínico Interactivo para "Descubrir tratamiento" */}
      {selectedTreatment && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="treatment-modal-title"
          className="fixed inset-0 z-50 bg-anthracite/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setSelectedTreatment(null)}
        >
          <div
            className="bg-alabaster rounded-3xl border border-sage/35 max-w-2xl w-full p-6 sm:p-9 shadow-2xl relative my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-sage/25">
              <div className="flex items-center gap-2.5">
                <span className="px-3 py-1 rounded-full bg-forest text-alabaster font-sans text-xs font-bold tracking-widest">
                  {selectedTreatment.number}
                </span>
                <span className="font-sans text-xs font-semibold uppercase tracking-widest text-olive">
                  {selectedTreatment.categoryTag}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedTreatment(null)}
                aria-label="Cerrar ficha del tratamiento"
                className="min-w-[44px] min-h-[44px] rounded-full bg-linen hover:bg-forest hover:text-alabaster text-anthracite flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center mb-6">
              <div className="sm:col-span-5 rounded-2xl overflow-hidden h-48">
                <img
                  src={selectedTreatment.image}
                  alt={selectedTreatment.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="sm:col-span-7 space-y-2">
                <h3
                  id="treatment-modal-title"
                  className="font-serif text-3xl font-semibold text-anthracite"
                >
                  {selectedTreatment.number} — {selectedTreatment.title}
                </h3>
                <p className="font-sans text-sm text-forest font-medium">
                  {selectedTreatment.shortDescription}
                </p>
                <p className="font-sans text-xs sm:text-sm text-olive leading-relaxed">
                  {selectedTreatment.fullOverview}
                </p>
              </div>
            </div>

            <div className="bg-linen/70 rounded-2xl p-5 border border-sage/25 space-y-4">
              <div>
                <div className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-wider text-forest mb-2">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span>Enfoque clínico en nuestra consulta</span>
                </div>
                <ul className="space-y-2">
                  {selectedTreatment.patientBenefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 font-sans text-xs sm:text-sm text-anthracite"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-forest shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-sage/25 grid grid-cols-1 sm:grid-cols-2 gap-3 font-sans text-xs">
                <div>
                  <span className="font-semibold text-anthracite block flex items-center gap-1.5">
                    <Stethoscope className="w-3.5 h-3.5 text-forest" aria-hidden="true" />
                    Tecnología Diagnóstica:
                  </span>
                  <span className="text-olive mt-0.5 block">
                    {selectedTreatment.diagnosticApproach}
                  </span>
                </div>
                <div>
                  <span className="font-semibold text-anthracite block">Indicaciones habituales:</span>
                  <span className="text-olive mt-0.5 block">
                    {selectedTreatment.recommendedFor}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <span className="font-sans text-xs text-olive">
                * Cada tratamiento requiere una valoración odontológica individualizada.
              </span>
              <a
                href="#pedir-cita"
                onClick={() => {
                  onSelectTreatmentForBooking(selectedTreatment.title);
                  setSelectedTreatment(null);
                }}
                className="min-h-[48px] px-7 py-3 rounded-full bg-forest hover:bg-anthracite text-alabaster font-sans text-xs font-semibold tracking-[0.15em] uppercase inline-flex items-center gap-2.5 transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Solicitar Valoración de {selectedTreatment.title}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

