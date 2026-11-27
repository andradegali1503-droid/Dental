import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="sobre-nosotros"
      aria-labelledby="about-dental-heading"
      className="py-20 lg:py-32 bg-alabaster border-b border-sage/20"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* Columna Izquierda Asimétrica: Fotografía de las instalaciones + Fotografía del equipo */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4 sm:gap-6 items-end">
            <motion.figure
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
              className="col-span-7 rounded-3xl overflow-hidden bg-linen p-2.5 border border-sage/25 shadow-editorial"
            >
              <img
                src="https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=900&q=85"
                alt="Instalaciones modernas y cálidas de la clínica dental"
                loading="lazy"
                className="w-full h-72 sm:h-96 object-cover rounded-2xl"
              />
              <figcaption className="px-2 pt-2.5 pb-1 font-sans text-[11px] text-olive flex items-center justify-between">
                <span>Instalaciones · Arquitectura Serena</span>
                <span className="text-forest font-semibold">01</span>
              </figcaption>
            </motion.figure>

            <motion.figure
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.12 }}
              className="col-span-5 rounded-3xl overflow-hidden bg-linen p-2.5 border border-sage/25 shadow-editorial"
            >
              <img
                src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=800&q=85"
                alt="Equipo de profesionales odontológicos en consulta"
                loading="lazy"
                className="w-full h-56 sm:h-72 object-cover rounded-2xl"
              />
              <figcaption className="px-2 pt-2.5 pb-1 font-sans text-[11px] text-olive flex items-center justify-between">
                <span>Equipo Clínico</span>
                <span className="text-forest font-semibold">02</span>
              </figcaption>
            </motion.figure>

            {/* Tarjeta editorial inferior */}
            <div className="col-span-12 bg-linen/75 rounded-2xl p-5 border border-sage/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="font-serif text-xl font-semibold text-anthracite">
                  Odontología centrada en el bienestar de las personas
                </div>
                <p className="font-sans text-xs sm:text-sm text-olive mt-0.5">
                  Unimos rigor clínico, escucha activa y un espacio pensado para que te sientas en calma.
                </p>
              </div>
              <span className="font-sans text-xs font-semibold uppercase tracking-widest text-forest bg-alabaster px-3.5 py-1.5 rounded-full border border-sage/30 shrink-0">
                Filosofía Aura
              </span>
            </div>
          </div>

          {/* Columna Derecha: Texto Editorial & CTA "CONÓCENOS" */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6 space-y-6 lg:pl-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-linen text-forest font-sans text-xs font-semibold tracking-[0.18em] uppercase">
              <span>SOBRE NOSOTROS</span>
            </div>

            {/* Título Exacto Requerido */}
            <h2
              id="about-dental-heading"
              className="font-serif font-semibold text-4xl sm:text-5xl text-anthracite tracking-tight leading-[1.08]"
            >
              LA SALUD DE TU SONRISA{' '}
              <span className="italic font-normal text-forest">EMPIEZA AQUÍ.</span>
            </h2>

            {/* Texto Exacto Requerido */}
            <p className="font-sans text-base sm:text-lg text-anthracite/90 leading-relaxed font-normal">
              Creemos que una buena experiencia dental comienza escuchándote. Por eso combinamos
              experiencia clínica, tecnología y un trato cercano para ofrecerte una atención
              adaptada a tus necesidades.
            </p>

            <p className="font-sans text-sm sm:text-base text-olive leading-relaxed">
              Huimos de las consultas apresuradas y de los ambientes impersonales. En nuestra
              clínica cada primera valoración se realiza en un entorno tranquilo, explicándote de
              forma visual y comprensible el estado de tu salud bucodental para que tomes cada
              decisión con total seguridad.
            </p>

            <ul className="space-y-3 pt-2">
              {[
                'Explicación clara y visual de tu diagnóstico desde la primera visita',
                'Acompañamiento continuo antes, durante y después de cada tratamiento',
                'Espacios diseñados con criterios de confort acústico y lumínico',
              ].map((point) => (
                <li key={point} className="flex items-start gap-3 font-sans text-sm text-anthracite">
                  <CheckCircle2 className="w-5 h-5 text-forest shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            {/* CTA Exacto Requerido: CONÓCENOS */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href="#equipo"
                className="group min-h-[50px] px-7 py-3.5 rounded-full bg-forest hover:bg-anthracite text-alabaster font-sans text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase inline-flex items-center gap-3 shadow-sm transition-all cursor-pointer"
              >
                <span>CONÓCENOS</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#instalaciones"
                className="min-h-[50px] px-6 py-3.5 rounded-full bg-linen hover:bg-sage/25 text-anthracite font-sans text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase inline-flex items-center transition-colors cursor-pointer"
              >
                <span>Ver Instalaciones</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

