import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FIRST_VISIT_STEPS } from '../data/dentalData';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export const FirstVisitSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <section
      id="primera-visita"
      aria-labelledby="first-visit-heading"
      className="py-20 lg:py-32 bg-linen/45 border-b border-sage/25"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
        {/* Cabecera Editorial */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-alabaster border border-sage/30 text-forest font-sans text-xs font-semibold tracking-[0.18em] uppercase">
            <span>PROCESO DE PRIMERA VISITA</span>
          </div>
          {/* Título Exacto Requerido */}
          <h2
            id="first-visit-heading"
            className="font-serif font-semibold text-4xl sm:text-5xl xl:text-6xl text-anthracite tracking-tight leading-[1.05]"
          >
            EMPEZAR ES{' '}
            <span className="italic font-normal text-forest">MUY SENCILLO.</span>
          </h2>
          <p className="font-sans text-base text-olive leading-relaxed">
            Queremos que desde el primer contacto sientas tranquilidad, claridad y confianza. Así
            transcurre tu primera cita con nosotros:
          </p>
        </div>

        {/* 4 Pasos Visuales Interactivos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FIRST_VISIT_STEPS.map((step, index) => {
            const isActive = activeStep === index;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                onMouseEnter={() => setActiveStep(index)}
                onClick={() => setActiveStep(index)}
                className={`relative rounded-3xl p-7 border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                  isActive
                    ? 'bg-forest text-alabaster border-forest shadow-editorial-hover'
                    : 'bg-alabaster text-anthracite border-sage/30 hover:border-forest/50 shadow-editorial'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between pb-5 mb-5 border-b border-current/15">
                    <span
                      className={`w-10 h-10 rounded-2xl font-serif text-lg font-bold flex items-center justify-center ${
                        isActive ? 'bg-alabaster text-forest' : 'bg-linen text-forest'
                      }`}
                    >
                      {step.number}
                    </span>
                    <span
                      className={`font-sans text-[11px] font-semibold uppercase tracking-widest ${
                        isActive ? 'text-linen' : 'text-sage'
                      }`}
                    >
                      PASO {step.number}
                    </span>
                  </div>

                  {/* Título Exacto Requerido (01 — CONTACTA, etc.) */}
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight">
                    {step.number} — {step.title}
                  </h3>

                  {/* Descripción Exacta Requerida */}
                  <p
                    className={`mt-2 font-sans text-sm sm:text-base font-semibold ${
                      isActive ? 'text-linen' : 'text-forest'
                    }`}
                  >
                    {step.description}
                  </p>

                  <p
                    className={`mt-3 font-sans text-xs sm:text-sm leading-relaxed ${
                      isActive ? 'text-alabaster/85' : 'text-olive'
                    }`}
                  >
                    {step.detailNote}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-current/15 flex items-center justify-between font-sans text-xs font-medium">
                  <span>{step.subtitle}</span>
                  <CheckCircle2
                    className={`w-4 h-4 ${isActive ? 'text-linen' : 'text-forest'}`}
                    aria-hidden="true"
                  />
                </div>

                {index < 3 && (
                  <div
                    aria-hidden="true"
                    className="hidden lg:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-alabaster border border-sage/40 items-center justify-center text-forest shadow-sm"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

