import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MessageCircle, Sparkles } from 'lucide-react';

interface ConversionCtaSectionProps {
  onOpenWhatsAppModal: () => void;
}

export const ConversionCtaSection: React.FC<ConversionCtaSectionProps> = ({
  onOpenWhatsAppModal,
}) => {
  return (
    <section
      aria-labelledby="conversion-cta-heading"
      className="py-16 lg:py-24 bg-alabaster px-4 sm:px-8"
    >
      <div className="max-w-[1380px] mx-auto">
        <div className="relative rounded-3xl bg-forest text-alabaster overflow-hidden shadow-2xl border border-sage/30">
          {/* Decorative soft glow */}
          <div
            aria-hidden="true"
            className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-sage/20 blur-3xl pointer-events-none"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-8 sm:p-12 lg:p-16">
            {/* Columna Izquierda (7 cols): Headline, Texto y Botones Requeridos */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-alabaster/10 border border-alabaster/20 text-linen font-sans text-xs font-semibold tracking-[0.18em] uppercase">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>ATENCIÓN PERSONALIZADA</span>
              </div>

              {/* Headline Exacto Requerido */}
              <h2
                id="conversion-cta-heading"
                className="font-serif font-semibold text-4xl sm:text-5xl xl:text-6xl text-alabaster tracking-tight leading-[1.06]"
              >
                TU PRÓXIMA SONRISA{' '}
                <span className="italic font-normal text-linen">EMPIEZA CON UNA CITA.</span>
              </h2>

              {/* Texto Exacto Requerido */}
              <p className="font-sans text-base sm:text-lg text-linen/90 font-light leading-relaxed max-w-2xl">
                Estamos aquí para ayudarte a cuidar de tu salud bucodental. Contacta con nuestro
                equipo y encuentra el momento perfecto para visitarnos.
              </p>

              {/* Botones Exactos Requeridos: RESERVAR CITA y HABLAR POR WHATSAPP */}
              <div className="pt-3 flex flex-wrap items-center gap-4">
                <a
                  href="#pedir-cita"
                  className="min-h-[54px] px-8 py-4 rounded-full bg-alabaster hover:bg-linen text-forest font-sans text-xs sm:text-sm font-bold tracking-[0.16em] uppercase inline-flex items-center gap-3 shadow-lg transition-all cursor-pointer"
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  <span>RESERVAR CITA</span>
                </a>

                <button
                  type="button"
                  onClick={onOpenWhatsAppModal}
                  className="min-h-[54px] px-7 py-4 rounded-full bg-transparent hover:bg-alabaster/10 text-alabaster border border-alabaster/40 font-sans text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase inline-flex items-center gap-3 transition-all cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>HABLAR POR WHATSAPP</span>
                </button>
              </div>
            </motion.div>

            {/* Columna Derecha (5 cols): Fotografía Premium de una Sonrisa Natural */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] border border-alabaster/20 shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1000&q=85"
                  alt="Paciente con sonrisa natural y saludable"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/45 via-transparent to-transparent" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

