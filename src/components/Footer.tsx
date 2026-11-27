import React from 'react';
import {
  Sparkles,
  MapPin,
  Phone,
  Mail,
  Clock,
  Calendar,
  MessageCircle,
  ArrowUp,
} from 'lucide-react';

interface FooterProps {
  onOpenWhatsAppModal: () => void;
  onOpenLegalModal: (tab: 'aviso' | 'privacidad' | 'cookies') => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenWhatsAppModal,
  onOpenLegalModal,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-anthracite text-alabaster pt-16 pb-24 lg:pb-14 border-t border-sage/20">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-alabaster/15">
          {/* Col 1 (4 cols): Logotipo, Descripción y Accesos Rápidos */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-forest text-alabaster flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-linen" aria-hidden="true" />
              </div>
              <div>
                <span className="font-serif font-semibold text-2xl tracking-wide text-alabaster block leading-none">
                  AURA <span className="italic font-normal text-sage">Atelier</span>
                </span>
                <span className="font-sans text-[10px] tracking-[0.22em] uppercase text-linen/70 mt-1 block">
                  CLÍNICA DENTAL · ODONTOLOGÍA AVANZADA
                </span>
              </div>
            </div>

            <p className="font-sans text-sm text-linen/80 leading-relaxed max-w-sm">
              Cuidamos de tu salud bucodental con tecnología avanzada, tratamientos personalizados y
              un equipo que se preocupa por ti en un espacio diseñado para tu tranquilidad.
            </p>

            {/* Botón de WhatsApp y acceso rápido para solicitar cita */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#pedir-cita"
                className="min-h-[44px] px-5 py-2.5 rounded-full bg-forest hover:bg-sage text-alabaster font-sans text-xs font-semibold tracking-wider uppercase inline-flex items-center gap-2 transition-colors"
              >
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Solicitar Cita</span>
              </a>
              <button
                type="button"
                onClick={onOpenWhatsAppModal}
                className="min-h-[44px] px-5 py-2.5 rounded-full bg-alabaster/10 hover:bg-alabaster/20 text-alabaster border border-alabaster/25 font-sans text-xs font-semibold tracking-wider uppercase inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </button>
            </div>
          </div>

          {/* Col 2 (3 cols): Tratamientos */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-serif text-xl font-semibold text-linen">
              Tratamientos Dentales
            </h3>
            <ul className="space-y-2 font-sans text-xs sm:text-sm text-linen/75">
              {[
                '01 — Implantología',
                '02 — Ortodoncia Invisible',
                '03 — Estética Dental',
                '04 — Blanqueamiento Dental',
                '05 — Endodoncia',
                '06 — Odontología General',
                '07 — Periodoncia',
                '08 — Odontopediatría',
              ].map((t) => (
                <li key={t}>
                  <a
                    href="#tratamientos"
                    className="hover:text-alabaster transition-colors inline-block py-0.5"
                  >
                    {t}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 (5 cols): Datos NAP Configurables (Sin inventar dirección ni teléfono falsos) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-xl font-semibold text-linen">
                Contacto, Horarios y Ubicación
              </h3>
              <span className="px-2.5 py-1 rounded-full bg-alabaster/10 text-linen font-sans text-[10px] uppercase tracking-wider">
                Datos NAP Configurables
              </span>
            </div>

            <div className="bg-alabaster/5 rounded-2xl p-5 border border-alabaster/10 space-y-3.5 font-sans text-xs sm:text-sm text-linen/85">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-sage shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <span className="font-semibold text-alabaster block">Dirección de la Clínica:</span>
                  <span>
                    [Dirección física de la clínica configurable para SEO local — no se inventan
                    datos reales]
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-sage shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <span className="font-semibold text-alabaster block">Teléfono de Atención:</span>
                  <a href="#pedir-cita" className="hover:underline">
                    [Teléfono oficial de la clínica configurable] · Solicitar llamada online
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-sage shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <span className="font-semibold text-alabaster block">Email:</span>
                  <a href="#pedir-cita" className="hover:underline">
                    [Email oficial de atención al paciente configurable]
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-sage shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <span className="font-semibold text-alabaster block">Horarios de Consulta:</span>
                  <span>
                    Lunes a Viernes · [Horario de apertura configurable por la clínica]
                  </span>
                </div>
              </div>
            </div>

            {/* Redes Sociales y Google Maps (Sin enlaces ficticios engañosos) */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href="#pedir-cita"
                className="px-3.5 py-2 rounded-full bg-alabaster/10 hover:bg-forest text-xs font-sans font-medium transition-colors"
              >
                Instagram [Configurable]
              </a>
              <a
                href="#pedir-cita"
                className="px-3.5 py-2 rounded-full bg-alabaster/10 hover:bg-forest text-xs font-sans font-medium transition-colors"
              >
                Facebook [Configurable]
              </a>
              <a
                href="#instalaciones"
                className="px-3.5 py-2 rounded-full bg-alabaster/10 hover:bg-forest text-xs font-sans font-medium transition-colors"
              >
                Google Maps / Ubicación
              </a>
            </div>
          </div>
        </div>

        {/* Fila Legal Inferior: Aviso legal, Política de privacidad, Política de cookies */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-xs text-linen/70">
          <div>
            © {new Date().getFullYear()} AURA Dental Atelier. Todos los derechos reservados.
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenLegalModal('aviso')}
              className="hover:text-alabaster underline cursor-pointer"
            >
              Aviso legal
            </button>
            <button
              type="button"
              onClick={() => onOpenLegalModal('privacidad')}
              className="hover:text-alabaster underline cursor-pointer"
            >
              Política de privacidad
            </button>
            <button
              type="button"
              onClick={() => onOpenLegalModal('cookies')}
              className="hover:text-alabaster underline cursor-pointer"
            >
              Política de cookies
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Volver arriba"
              className="w-10 h-10 rounded-full bg-alabaster/10 hover:bg-forest text-alabaster flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

