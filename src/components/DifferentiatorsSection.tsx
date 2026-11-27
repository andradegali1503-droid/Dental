import React from 'react';
import { motion } from 'framer-motion';
import { DIFFERENTIATORS_DATA } from '../data/dentalData';
import { ShieldCheck } from 'lucide-react';

export const DifferentiatorsSection: React.FC = () => {
  return (
    <section
      id="diferenciadores"
      aria-labelledby="differentiators-heading"
      className="py-20 lg:py-32 bg-linen/65 border-b border-sage/25"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
        {/* Cabecera Editorial */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-alabaster border border-sage/30 text-forest font-sans text-xs font-semibold tracking-[0.18em] uppercase">
            <span>NUESTROS PILARES</span>
          </div>

          {/* Título Exacto Requerido */}
          <h2
            id="differentiators-heading"
            className="font-serif font-semibold text-4xl sm:text-5xl xl:text-6xl text-anthracite tracking-tight leading-[1.05]"
          >
            UNA NUEVA FORMA DE{' '}
            <span className="italic font-normal text-forest">CUIDAR TU SONRISA.</span>
          </h2>

          <p className="font-sans text-base text-olive leading-relaxed">
            Entendemos la odontología como una disciplina donde la precisión tecnológica y la
            calidez humana caminan juntas para ofrecerte tranquilidad en cada etapa.
          </p>
        </div>

        {/* Composición Visual con Fotografías, Números y Elementos Gráficos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {DIFFERENTIATORS_DATA.map((item, idx) => (
            <motion.article
              key={item.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="group bg-alabaster rounded-3xl p-6 sm:p-8 border border-sage/30 shadow-editorial hover:border-forest/50 transition-all grid grid-cols-1 sm:grid-cols-12 gap-6 items-center"
            >
              {/* Fotografía con Número Editorial */}
              <div className="sm:col-span-5 relative rounded-2xl overflow-hidden aspect-[4/4] bg-linen">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-anthracite/50 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 w-10 h-10 rounded-full bg-alabaster/95 text-forest font-serif text-lg font-bold flex items-center justify-center shadow-sm">
                  {item.number}
                </span>
                <span className="absolute bottom-3 left-3 right-3 px-3 py-1 rounded-full bg-anthracite/85 backdrop-blur-sm text-alabaster font-sans text-[10px] font-semibold tracking-widest uppercase text-center">
                  {item.highlightTag}
                </span>
              </div>

              {/* Contenido del Pilar */}
              <div className="sm:col-span-7 space-y-3">
                <div className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-forest">
                  PILAR {item.number}
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-anthracite leading-snug">
                  {item.title}
                </h3>
                <div className="font-sans text-xs sm:text-sm font-medium text-forest/90">
                  {item.subtitle}
                </div>
                <p className="font-sans text-sm text-olive leading-relaxed pt-1">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Nota de ética médica transparente (sin promesas médicas ni garantías) */}
        <div className="mt-10 bg-alabaster/90 rounded-2xl p-4 sm:px-6 border border-sage/25 flex items-center gap-3 text-olive font-sans text-xs">
          <ShieldCheck className="w-4 h-4 text-forest shrink-0" aria-hidden="true" />
          <span>
            Información clínica responsable: Toda indicación terapéutica se establece tras una
            exploración odontológica presencial e individualizada para cada paciente.
          </span>
        </div>
      </div>
    </section>
  );
};

