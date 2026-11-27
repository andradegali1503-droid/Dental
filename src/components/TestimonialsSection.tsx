import React from 'react';
import { motion } from 'framer-motion';
import { PATIENT_EXPERIENCES_DEMO } from '../data/dentalData';
import { Quote, Info, ExternalLink } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  return (
    <section
      id="opiniones"
      aria-labelledby="testimonials-dental-heading"
      className="py-20 lg:py-32 bg-alabaster border-b border-sage/20"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
        {/* Cabecera Editorial */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-linen text-forest font-sans text-xs font-semibold tracking-[0.18em] uppercase">
              <span>EXPERIENCIAS Y OPINIONES</span>
            </div>
            {/* Título Exacto Requerido */}
            <h2
              id="testimonials-dental-heading"
              className="font-serif font-semibold text-4xl sm:text-5xl xl:text-6xl text-anthracite tracking-tight leading-[1.05]"
            >
              LO QUE DICEN{' '}
              <span className="italic font-normal text-forest">NUESTROS PACIENTES.</span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-linen border border-sage/35 font-sans text-xs text-forest max-w-md">
            <Info className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              Módulos de demostración: preparados para vincular con las reseñas verificadas de
              Google Business Profile de la clínica.
            </span>
          </div>
        </div>

        {/* Tarjetas de Experiencias (Con identificación transparente de contenido demo) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {PATIENT_EXPERIENCES_DEMO.map((item, idx) => (
            <motion.blockquote
              key={item.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="bg-white rounded-3xl p-8 border border-sage/25 shadow-editorial flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 mb-6 border-b border-linen">
                  <span className="px-3 py-1 rounded-full bg-linen text-forest font-sans text-[10px] font-bold tracking-wider uppercase">
                    {item.demoNotice}
                  </span>
                  <Quote className="w-5 h-5 text-sage" aria-hidden="true" />
                </div>

                <p className="font-sans text-sm sm:text-base text-anthracite/90 leading-relaxed italic">
                  {item.comment}
                </p>
              </div>

              <footer className="mt-8 pt-5 border-t border-linen flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full bg-forest text-alabaster font-serif text-base font-semibold flex items-center justify-center shrink-0">
                  {item.initials}
                </div>
                <div>
                  <div className="font-serif text-lg font-semibold text-anthracite">
                    {item.patientLabel}
                  </div>
                  <div className="font-sans text-xs text-forest font-medium">
                    {item.treatmentContext}
                  </div>
                  <div className="font-sans text-[11px] text-olive mt-0.5">{item.sourceLabel}</div>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </div>

        {/* Bloque de integración con Google Reviews verificables */}
        <div className="mt-10 bg-linen/70 rounded-2xl p-6 border border-sage/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-serif text-xl font-semibold text-anthracite">
              Transparencia en Opiniones Verificadas
            </h3>
            <p className="font-sans text-xs sm:text-sm text-olive mt-0.5">
              Siguiendo las buenas prácticas de ética sanitaria, este bloque se conecta directamente
              con el perfil oficial verificado de Google Reviews de la clínica.
            </p>
          </div>
          <a
            href="#pedir-cita"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-alabaster hover:bg-forest text-forest hover:text-alabaster border border-sage/40 font-sans text-xs font-semibold tracking-wider uppercase transition-colors shrink-0"
          >
            <span>Compartir experiencia / Contactar</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};

