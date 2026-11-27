import React from 'react';
import { motion } from 'framer-motion';
import { DOCTORS_DEMO_DATA } from '../data/dentalData';
import { GraduationCap, Info, Award } from 'lucide-react';

export const TeamSection: React.FC = () => {
  return (
    <section
      id="equipo"
      aria-labelledby="team-heading"
      className="py-20 lg:py-32 bg-alabaster border-b border-sage/20"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
        {/* Cabecera Editorial */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-linen text-forest font-sans text-xs font-semibold tracking-[0.18em] uppercase">
              <span>EL EQUIPO MÉDICO</span>
            </div>
            {/* Título Exacto Requerido */}
            <h2
              id="team-heading"
              className="font-serif font-semibold text-4xl sm:text-5xl xl:text-6xl text-anthracite tracking-tight leading-[1.05]"
            >
              EN BUENAS <span className="italic font-normal text-forest">MANOS.</span>
            </h2>
          </div>

          {/* Aviso de transparencia conforme a las instrucciones del usuario */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-linen border border-sage/35 font-sans text-xs text-forest">
            <Info className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              Contenido de demostración claramente identificado (editable con los datos reales y nº
              de colegiado del equipo).
            </span>
          </div>
        </div>

        {/* Tarjetas Minimalistas del Equipo Médico */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {DOCTORS_DEMO_DATA.map((doc, idx) => (
            <motion.article
              key={doc.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="bg-white rounded-3xl border border-sage/25 overflow-hidden shadow-editorial flex flex-col justify-between group"
            >
              <div>
                {/* Retrato Profesional */}
                <div className="relative aspect-[4/4.3] overflow-hidden bg-linen">
                  <img
                    src={doc.image}
                    alt={doc.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-anthracite/50 via-transparent to-transparent" />

                  {/* Etiqueta de demostración */}
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-alabaster/95 text-forest font-sans text-[10px] font-bold tracking-wider uppercase shadow-sm">
                    {doc.demoBadge}
                  </span>
                </div>

                {/* Información del Profesional */}
                <div className="p-7 space-y-3">
                  <div className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                    {doc.specialty}
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-anthracite">
                    {doc.name}
                  </h3>
                  <p className="font-sans text-sm text-olive leading-relaxed">{doc.bio}</p>

                  {/* Formación y acreditaciones */}
                  <div className="pt-4 mt-4 border-t border-linen space-y-2">
                    <div className="flex items-center gap-2 font-sans text-xs font-semibold text-anthracite">
                      <GraduationCap className="w-4 h-4 text-forest" aria-hidden="true" />
                      <span>Formación y Acreditaciones:</span>
                    </div>
                    <ul className="space-y-1.5">
                      {doc.educationAndAccreditations.map((cred) => (
                        <li
                          key={cred}
                          className="font-sans text-xs text-olive flex items-start gap-2"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-sage mt-1.5 shrink-0" />
                          <span>{cred}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Pie con número de colegiado configurable */}
              <div className="px-7 py-4 bg-linen/60 border-t border-sage/20 flex items-center gap-2 font-sans text-xs text-forest font-medium">
                <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{doc.collegiatePlaceholder}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

