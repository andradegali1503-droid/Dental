import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight, ShieldCheck, Sparkles, Clock, HeartHandshake } from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-heading"
      className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 bg-wellness-gradient overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* Columna Izquierda (7 columnas): Editorial Copy & CTAs */}
          <div className="lg:col-span-7 space-y-8">
            {/* Etiqueta Superior Exacta Requerida */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-linen border border-sage/30"
            >
              <span className="w-2 h-2 rounded-full bg-forest" aria-hidden="true" />
              <span className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-forest">
                CLÍNICA DENTAL · ODONTOLOGÍA AVANZADA
              </span>
            </motion.div>

            {/* Headline Principal Exacto Requerido */}
            <motion.h1
              id="hero-heading"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="font-serif font-semibold text-5xl sm:text-6xl xl:text-[4.65rem] text-anthracite tracking-tight leading-[1.02]"
            >
              <span className="block">TU SONRISA,</span>
              <span className="block italic font-normal text-forest mt-1">
                NUESTRA PASIÓN.
              </span>
            </motion.h1>

            {/* Subheadline Exacto Requerido */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16 }}
              className="font-sans text-base sm:text-lg md:text-xl text-olive font-normal leading-relaxed max-w-2xl"
            >
              Cuidamos de tu salud bucodental con tecnología avanzada, tratamientos personalizados y
              un equipo que se preocupa por ti.
            </motion.p>

            {/* CTAs Principal y Secundario Exactos Requeridos */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <a
                href="#pedir-cita"
                className="group min-h-[54px] px-8 py-4 rounded-full bg-forest hover:bg-anthracite text-alabaster font-sans text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase inline-flex items-center gap-3 shadow-editorial hover:shadow-editorial-hover transition-all cursor-pointer"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>RESERVAR MI CITA</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#sobre-nosotros"
                className="min-h-[54px] px-7 py-4 rounded-full bg-white/80 hover:bg-linen text-anthracite border border-sage/40 font-sans text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase inline-flex items-center gap-2.5 transition-all cursor-pointer"
              >
                <span>DESCUBRIR LA CLÍNICA</span>
              </a>
            </motion.div>

            {/* Indicadores de confianza cualitativos y verificables (sin cifras inventadas) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="pt-6 border-t border-sage/25 grid grid-cols-1 sm:grid-cols-3 gap-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-linen flex items-center justify-center text-forest shrink-0">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <div className="font-sans text-xs font-semibold text-anthracite">
                    Diagnóstico Digital 3D
                  </div>
                  <div className="font-sans text-[11px] text-olive">
                    Planificación clínica precisa
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-linen flex items-center justify-center text-forest shrink-0">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <div className="font-sans text-xs font-semibold text-anthracite">
                    Consultas Sin Prisas
                  </div>
                  <div className="font-sans text-[11px] text-olive">
                    Tiempos dedicados a escucharte
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-linen flex items-center justify-center text-forest shrink-0">
                  <HeartHandshake className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <div className="font-sans text-xs font-semibold text-anthracite">
                    8 Especialidades
                  </div>
                  <div className="font-sans text-[11px] text-olive">
                    Atención odontológica integral
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Columna Derecha (5 columnas): Fotografía Editorial con Bordes Redondeados & Elementos Discretos */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:col-span-5 relative"
          >
            {/* Elementos gráficos decorativos discretos */}
            <div
              aria-hidden="true"
              className="absolute -top-6 -right-6 w-48 h-48 rounded-full bg-sage/15 blur-2xl pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-6 -left-6 w-56 h-56 rounded-full bg-linen blur-xl pointer-events-none"
            />

            {/* Marco Editorial Principal */}
            <div className="relative rounded-3xl bg-linen p-3 sm:p-4 border border-sage/30 shadow-editorial">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5]">
                <img
                  src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=85"
                  alt="Sonrisa natural y atención dental personalizada en un entorno clínico moderno y luminoso"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-anthracite/50 via-transparent to-transparent" />

                {/* Tarjeta flotante inferior */}
                <div className="absolute bottom-4 left-4 right-4 bg-alabaster/95 backdrop-blur-md rounded-2xl p-4 border border-sage/30 shadow-sm">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-forest text-alabaster flex items-center justify-center shrink-0">
                        <Sparkles className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="font-serif text-lg font-semibold text-anthracite leading-tight">
                          Experiencia Dental Serena
                        </div>
                        <div className="font-sans text-xs text-olive">
                          Arquitectura cálida · Escáner digital sin moldes
                        </div>
                      </div>
                    </div>
                    <a
                      href="#instalaciones"
                      className="font-sans text-xs font-semibold text-forest hover:underline shrink-0"
                    >
                      Ver espacios →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

