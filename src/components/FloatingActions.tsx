import React, { useState } from 'react';
import { MessageCircle, Calendar, X, Send, ShieldCheck } from 'lucide-react';

interface FloatingActionsProps {
  isWhatsAppOpen: boolean;
  onOpenWhatsApp: () => void;
  onCloseWhatsApp: () => void;
  legalModalTab: 'aviso' | 'privacidad' | 'cookies' | null;
  onCloseLegalModal: () => void;
  onChangeLegalTab: (tab: 'aviso' | 'privacidad' | 'cookies') => void;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({
  isWhatsAppOpen,
  onOpenWhatsApp,
  onCloseWhatsApp,
  legalModalTab,
  onCloseLegalModal,
  onChangeLegalTab,
}) => {
  const [quickMessage, setQuickMessage] = useState(
    'Hola, me gustaría solicitar información para una primera cita de valoración.'
  );
  const [sentConfirmation, setSentConfirmation] = useState(false);

  const handleQuickSend = (e: React.FormEvent) => {
    e.preventDefault();
    setSentConfirmation(true);
  };

  return (
    <>
      {/* Botón Flotante de WhatsApp (Desktop & Mobile) */}
      <div className="fixed bottom-20 lg:bottom-7 right-4 sm:right-7 z-40">
        <button
          type="button"
          onClick={onOpenWhatsApp}
          aria-label="Abrir chat de atención al paciente por WhatsApp"
          className="group min-h-[54px] px-5 py-3.5 rounded-full bg-forest hover:bg-anthracite text-alabaster shadow-2xl border border-alabaster/20 flex items-center gap-3 transition-all cursor-pointer"
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-linen opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-linen"></span>
          </span>
          <MessageCircle className="w-5 h-5" aria-hidden="true" />
          <span className="font-sans text-xs font-bold tracking-wider uppercase hidden sm:inline">
            Atención WhatsApp
          </span>
        </button>
      </div>

      {/* Barra Inferior Fija en Móvil (CTA de contacto/llamada y WhatsApp) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-alabaster/95 backdrop-blur-md border-t border-sage/30 px-4 py-2.5 flex items-center gap-3 shadow-lg">
        <a
          href="#pedir-cita"
          className="flex-1 min-h-[46px] rounded-full bg-forest text-alabaster font-sans text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-2"
        >
          <Calendar className="w-4 h-4" aria-hidden="true" />
          <span>Solicitar Cita</span>
        </a>
        <button
          type="button"
          onClick={onOpenWhatsApp}
          className="flex-1 min-h-[46px] rounded-full bg-linen text-forest border border-sage/40 font-sans text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span>WhatsApp</span>
        </button>
      </div>

      {/* Modal Interactivo de Asistente de WhatsApp */}
      {isWhatsAppOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="whatsapp-modal-title"
          className="fixed inset-0 z-50 bg-anthracite/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-4"
          onClick={onCloseWhatsApp}
        >
          <div
            className="bg-alabaster rounded-3xl border border-sage/40 max-w-md w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-forest text-alabaster p-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-alabaster/15 flex items-center justify-center">
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 id="whatsapp-modal-title" className="font-serif text-xl font-semibold">
                    Atención al Paciente · WhatsApp
                  </h3>
                  <span className="font-sans text-[11px] text-linen/80 block">
                    Respuesta personalizada en horario de clínica
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={onCloseWhatsApp}
                aria-label="Cerrar ventana de WhatsApp"
                className="w-9 h-9 rounded-full bg-alabaster/10 hover:bg-alabaster/20 flex items-center justify-center text-alabaster cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {sentConfirmation ? (
                <div className="p-4 rounded-2xl bg-linen/70 border border-sage/30 space-y-3 text-center">
                  <p className="font-serif text-xl font-semibold text-anthracite">
                    Mensaje listo para enviar
                  </p>
                  <p className="font-sans text-xs text-olive leading-relaxed">
                    Este módulo está preparado para conectarse con el número oficial de WhatsApp
                    Business de la clínica (`https://wa.me/NUMERO_OFICIAL`). También puedes dejar tu
                    cita confirmada directamente en nuestro formulario online.
                  </p>
                  <div className="pt-2 flex flex-col gap-2">
                    <a
                      href="#pedir-cita"
                      onClick={() => {
                        setSentConfirmation(false);
                        onCloseWhatsApp();
                      }}
                      className="min-h-[44px] rounded-full bg-forest text-alabaster font-sans text-xs font-semibold uppercase tracking-wider flex items-center justify-center"
                    >
                      Ir al Formulario de Cita
                    </a>
                    <button
                      type="button"
                      onClick={() => setSentConfirmation(false)}
                      className="font-sans text-xs text-olive underline cursor-pointer"
                    >
                      Editar mensaje
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleQuickSend} className="space-y-4">
                  <div className="bg-linen/70 rounded-2xl p-4 font-sans text-xs text-anthracite leading-relaxed">
                    «¡Hola! Bienvenido/a a AURA Dental Atelier. ¿En qué tratamiento o consulta
                    podemos ayudarte hoy?»
                  </div>

                  <div>
                    <label
                      htmlFor="wa-quick-msg"
                      className="block font-sans text-xs font-semibold text-anthracite mb-1.5"
                    >
                      Tu mensaje para recepción:
                    </label>
                    <textarea
                      id="wa-quick-msg"
                      rows={3}
                      value={quickMessage}
                      onChange={(e) => setQuickMessage(e.target.value)}
                      className="w-full p-3.5 rounded-xl bg-white border border-sage/40 font-sans text-xs sm:text-sm text-anthracite"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full min-h-[48px] rounded-full bg-forest hover:bg-anthracite text-alabaster font-sans text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Iniciar Conversación</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal Legal (Aviso Legal, Política de Privacidad, Política de Cookies) */}
      {legalModalTab && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 bg-anthracite/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onCloseLegalModal}
        >
          <div
            className="bg-alabaster rounded-3xl border border-sage/40 max-w-2xl w-full p-6 sm:p-8 shadow-2xl max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-sage/25">
              <div className="flex items-center gap-2 text-forest font-sans text-xs font-bold uppercase tracking-widest">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Documentación Legal y Privacidad</span>
              </div>
              <button
                type="button"
                onClick={onCloseLegalModal}
                aria-label="Cerrar información legal"
                className="w-10 h-10 rounded-full bg-linen hover:bg-forest hover:text-alabaster flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {[
                { id: 'aviso', label: 'Aviso Legal' },
                { id: 'privacidad', label: 'Política de Privacidad' },
                { id: 'cookies', label: 'Política de Cookies' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onChangeLegalTab(t.id as 'aviso' | 'privacidad' | 'cookies')}
                  className={`px-4 py-2 rounded-full font-sans text-xs font-semibold transition-colors cursor-pointer ${
                    legalModalTab === t.id
                      ? 'bg-forest text-alabaster'
                      : 'bg-linen text-olive hover:text-anthracite'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {legalModalTab === 'aviso' && (
              <div className="space-y-3 font-sans text-xs sm:text-sm text-olive leading-relaxed">
                <h3 id="legal-modal-title" className="font-serif text-2xl font-semibold text-anthracite">
                  Aviso Legal
                </h3>
                <p>
                  Plantilla estructurada conforme a la normativa vigente para clínicas sanitarias.
                  Antes de su publicación definitiva, deberán completarse los datos identificativos
                  del titular (Razón Social, NIF, Domicilio Social, Registro Sanitario de la
                  Comunidad Autónoma correspondiente y Colegio Oficial de Odontólogos y
                  Estomatólogos).
                </p>
              </div>
            )}

            {legalModalTab === 'privacidad' && (
              <div className="space-y-3 font-sans text-xs sm:text-sm text-olive leading-relaxed">
                <h3 id="legal-modal-title" className="font-serif text-2xl font-semibold text-anthracite">
                  Política de Privacidad (RGPD / LOPDGDD)
                </h3>
                <p>
                  Los datos personales facilitados a través del formulario de solicitud de cita se
                  utilizarán exclusivamente para gestionar la reserva y responder a tu consulta. No
                  se solicitan datos clínicos sensibles en la web pública. Puedes ejercer tus
                  derechos de acceso, rectificación, supresión y oposición ante el responsable del
                  tratamiento de la clínica.
                </p>
              </div>
            )}

            {legalModalTab === 'cookies' && (
              <div className="space-y-3 font-sans text-xs sm:text-sm text-olive leading-relaxed">
                <h3 id="legal-modal-title" className="font-serif text-2xl font-semibold text-anthracite">
                  Política de Cookies
                </h3>
                <p>
                  Esta aplicación utiliza únicamente almacenamiento técnico esencial para el
                  funcionamiento de la interfaz y las preferencias de accesibilidad del usuario, sin
                  instalar cookies publicitarias ni rastreadores de terceros sin consentimiento
                  previo.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

