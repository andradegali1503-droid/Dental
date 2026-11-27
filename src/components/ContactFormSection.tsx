import React, { useState, useRef, useEffect } from 'react';
import {
  Calendar,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  ShieldCheck,
  Clock,
  Sparkles,
} from 'lucide-react';

interface ContactFormSectionProps {
  preselectedTreatment?: string;
  onOpenLegalModal: (tab: 'aviso' | 'privacidad' | 'cookies') => void;
}

interface AppointmentValues {
  fullName: string;
  phone: string;
  email: string;
  treatment: string;
  preferredDate: string;
  message: string;
  privacyAccepted: boolean;
  honeypot: string; // Anti-spam honeypot field
}

interface AppointmentErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  treatment?: string;
  preferredDate?: string;
  privacyAccepted?: string;
}

export const ContactFormSection: React.FC<ContactFormSectionProps> = ({
  preselectedTreatment,
  onOpenLegalModal,
}) => {
  const [values, setValues] = useState<AppointmentValues>({
    fullName: '',
    phone: '',
    email: '',
    treatment: preselectedTreatment || 'IMPLANTOLOGÍA',
    preferredDate: '',
    message: '',
    privacyAccepted: false,
    honeypot: '',
  });

  const [errors, setErrors] = useState<AppointmentErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const errorSummaryRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (preselectedTreatment) {
      setValues((prev) => ({ ...prev, treatment: preselectedTreatment }));
    }
  }, [preselectedTreatment]);

  const validate = (): AppointmentErrors => {
    const newErrors: AppointmentErrors = {};
    if (!values.fullName.trim() || values.fullName.trim().length < 3) {
      newErrors.fullName = 'Por favor, introduce tu nombre y apellidos.';
    }
    const phoneClean = values.phone.replace(/\s+/g, '');
    if (!phoneClean || phoneClean.length < 7) {
      newErrors.phone = 'Por favor, facilita un teléfono de contacto válido.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email.trim() || !emailRegex.test(values.email.trim())) {
      newErrors.email = 'Por favor, introduce un correo electrónico válido.';
    }
    if (!values.treatment) {
      newErrors.treatment = 'Por favor, selecciona el tratamiento de interés.';
    }
    if (!values.preferredDate) {
      newErrors.preferredDate = 'Por favor, selecciona tu fecha preferida de contacto.';
    }
    if (!values.privacyAccepted) {
      newErrors.privacyAccepted =
        'Debes aceptar la política de privacidad para que podamos gestionar tu solicitud de cita.';
    }
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Anti-spam honeypot check
    if (values.honeypot.trim() !== '') {
      return;
    }

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      // WCAG 2.2 / ui-ux-pro-max Focusable Error Summary focus management
      window.setTimeout(() => {
        errorSummaryRef.current?.focus();
      }, 50);
      return;
    }

    setErrors({});
    setStatus('submitting');

    window.setTimeout(() => {
      setStatus('success');
    }, 850);
  };

  const errorEntries = Object.entries(errors) as [keyof AppointmentErrors, string][];

  const fieldIdMap: Record<keyof AppointmentErrors, string> = {
    fullName: 'dental-fullname',
    phone: 'dental-phone',
    email: 'dental-email',
    treatment: 'dental-treatment',
    preferredDate: 'dental-date',
    privacyAccepted: 'dental-privacy',
  };

  return (
    <section
      id="pedir-cita"
      aria-labelledby="contact-form-heading"
      className="py-20 lg:py-32 bg-linen/60 border-b border-sage/25"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Columna Izquierda (5 cols): Información de Reserva y Privacidad Sanitaria */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-alabaster border border-sage/30 text-forest font-sans text-xs font-semibold tracking-[0.18em] uppercase">
                <span>SOLICITUD DE CITA</span>
              </div>
              <h2
                id="contact-form-heading"
                className="font-serif font-semibold text-4xl sm:text-5xl text-anthracite tracking-tight leading-[1.05]"
              >
                RESERVA TU{' '}
                <span className="italic font-normal text-forest">PRIMERA VALORACIÓN.</span>
              </h2>
              <p className="font-sans text-base text-olive leading-relaxed">
                Completa tus datos de contacto y nuestro equipo de atención al paciente te
                confirmará la disponibilidad en el horario que prefieras.
              </p>
            </div>

            <div className="bg-alabaster rounded-3xl p-6 sm:p-7 border border-sage/30 shadow-editorial space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-linen text-forest flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-anthracite">
                    Confirmación Ágil y Personalizada
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-olive mt-1 leading-relaxed">
                    Nos pondremos en contacto contigo para confirmar el día y la hora exactos y
                    resolver cualquier duda previa a tu llegada.
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-linen flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-linen text-forest flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-anthracite">
                    Protección de Datos y Privacidad
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-olive mt-1 leading-relaxed">
                    Por tu privacidad, este formulario únicamente solicita datos básicos de
                    contacto. La historia clínica se realiza de forma confidencial en consulta.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Columna Derecha (7 cols): Formulario Moderno y Funcional (WCAG 2.2 AA Compliant) */}
          <div className="lg:col-span-7 bg-alabaster rounded-3xl p-6 sm:p-10 border border-sage/30 shadow-editorial">
            {/* Focusable Error Summary (ui-ux-pro-max guideline) */}
            {errorEntries.length > 0 && (
              <div
                ref={errorSummaryRef}
                role="alert"
                tabIndex={-1}
                aria-labelledby="dental-error-summary-title"
                className="mb-8 p-5 rounded-2xl bg-crimson/5 border-2 border-crimson text-anthracite"
              >
                <div className="flex items-center gap-2.5 text-crimson font-sans text-xs font-bold tracking-wider uppercase">
                  <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <h3 id="dental-error-summary-title">
                    Por favor, revisa los siguientes campos ({errorEntries.length})
                  </h3>
                </div>
                <ul className="mt-3 space-y-1.5 font-sans text-xs sm:text-sm">
                  {errorEntries.map(([fieldKey, message]) => (
                    <li key={fieldKey}>
                      <a
                        href={`#${fieldIdMap[fieldKey]}`}
                        className="text-crimson font-medium underline hover:text-anthracite"
                      >
                        {message}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {status === 'success' ? (
              <div
                role="status"
                aria-live="polite"
                className="py-12 px-6 text-center space-y-6 bg-linen/50 rounded-2xl border border-sage/30"
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-forest text-alabaster flex items-center justify-center shadow-md">
                  <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
                </div>
                <div className="space-y-2 max-w-md mx-auto">
                  <span className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-forest">
                    SOLICITUD RECIBIDA CORRECTAMENTE
                  </span>
                  <h3 className="font-serif text-3xl font-semibold text-anthracite">
                    Gracias, {values.fullName}
                  </h3>
                  <p className="font-sans text-sm text-olive leading-relaxed">
                    Hemos registrado tu solicitud de cita para{' '}
                    <strong className="text-forest">{values.treatment}</strong> con fecha preferida{' '}
                    <strong className="text-anthracite">{values.preferredDate}</strong>. Nuestro
                    equipo te contactará en el teléfono{' '}
                    <strong className="text-anthracite">{values.phone}</strong> para confirmar tu
                    reserva.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setStatus('idle');
                    setValues({
                      fullName: '',
                      phone: '',
                      email: '',
                      treatment: 'IMPLANTOLOGÍA',
                      preferredDate: '',
                      message: '',
                      privacyAccepted: false,
                      honeypot: '',
                    });
                  }}
                  className="min-h-[46px] px-7 py-3 rounded-full bg-forest text-alabaster font-sans text-xs font-semibold tracking-[0.15em] uppercase hover:bg-anthracite transition-colors cursor-pointer"
                >
                  Realizar otra solicitud
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Honeypot anti-spam oculto a usuarios reales */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website-hp">No rellenar este campo</label>
                  <input
                    id="website-hp"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.honeypot}
                    onChange={(e) => setValues({ ...values, honeypot: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* 1. Nombre y apellidos */}
                  <div>
                    <label
                      htmlFor="dental-fullname"
                      className="block font-sans text-xs font-semibold tracking-wider uppercase text-anthracite mb-2"
                    >
                      Nombre y apellidos <span className="text-crimson">*</span>
                    </label>
                    <input
                      id="dental-fullname"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      value={values.fullName}
                      onChange={(e) => {
                        setValues({ ...values, fullName: e.target.value });
                        if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                      }}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'dental-fullname-error' : undefined}
                      placeholder="Ej. Laura Martínez Gómez"
                      className={`w-full min-h-[48px] px-4 py-3 rounded-xl bg-white border font-sans text-sm text-anthracite placeholder:text-olive/50 transition-colors ${
                        errors.fullName ? 'border-crimson' : 'border-sage/40 focus:border-forest'
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        id="dental-fullname-error"
                        role="alert"
                        className="mt-1.5 font-sans text-xs text-crimson font-medium"
                      >
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* 2. Teléfono */}
                  <div>
                    <label
                      htmlFor="dental-phone"
                      className="block font-sans text-xs font-semibold tracking-wider uppercase text-anthracite mb-2"
                    >
                      Teléfono <span className="text-crimson">*</span>
                    </label>
                    <input
                      id="dental-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      value={values.phone}
                      onChange={(e) => {
                        setValues({ ...values, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: undefined });
                      }}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'dental-phone-error' : undefined}
                      placeholder="Ej. +34 600 000 000"
                      className={`w-full min-h-[48px] px-4 py-3 rounded-xl bg-white border font-sans text-sm text-anthracite placeholder:text-olive/50 transition-colors ${
                        errors.phone ? 'border-crimson' : 'border-sage/40 focus:border-forest'
                      }`}
                    />
                    {errors.phone && (
                      <p
                        id="dental-phone-error"
                        role="alert"
                        className="mt-1.5 font-sans text-xs text-crimson font-medium"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* 3. Correo electrónico */}
                  <div>
                    <label
                      htmlFor="dental-email"
                      className="block font-sans text-xs font-semibold tracking-wider uppercase text-anthracite mb-2"
                    >
                      Correo electrónico <span className="text-crimson">*</span>
                    </label>
                    <input
                      id="dental-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={values.email}
                      onChange={(e) => {
                        setValues({ ...values, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'dental-email-error' : undefined}
                      placeholder="nombre@correo.com"
                      className={`w-full min-h-[48px] px-4 py-3 rounded-xl bg-white border font-sans text-sm text-anthracite placeholder:text-olive/50 transition-colors ${
                        errors.email ? 'border-crimson' : 'border-sage/40 focus:border-forest'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="dental-email-error"
                        role="alert"
                        className="mt-1.5 font-sans text-xs text-crimson font-medium"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* 4. Tratamiento de interés */}
                  <div>
                    <label
                      htmlFor="dental-treatment"
                      className="block font-sans text-xs font-semibold tracking-wider uppercase text-anthracite mb-2"
                    >
                      Tratamiento de interés <span className="text-crimson">*</span>
                    </label>
                    <select
                      id="dental-treatment"
                      name="treatment"
                      value={values.treatment}
                      onChange={(e) => setValues({ ...values, treatment: e.target.value })}
                      className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-white border border-sage/40 focus:border-forest font-sans text-sm text-anthracite cursor-pointer"
                    >
                      <option value="IMPLANTOLOGÍA">01 — Implantología</option>
                      <option value="ORTODONCIA INVISIBLE">02 — Ortodoncia Invisible</option>
                      <option value="ESTÉTICA DENTAL">03 — Estética Dental</option>
                      <option value="BLANQUEAMIENTO DENTAL">04 — Blanqueamiento Dental</option>
                      <option value="ENDODONCIA">05 — Endodoncia</option>
                      <option value="ODONTOLOGÍA GENERAL">06 — Odontología General</option>
                      <option value="PERIODONCIA">07 — Periodoncia</option>
                      <option value="ODONTOPEDIATRÍA">08 — Odontopediatría</option>
                      <option value="PRIMERA VALORACIÓN GENERAL">Primera Valoración General</option>
                    </select>
                  </div>
                </div>

                {/* 5. Fecha preferida de contacto */}
                <div>
                  <label
                    htmlFor="dental-date"
                    className="block font-sans text-xs font-semibold tracking-wider uppercase text-anthracite mb-2"
                  >
                    Fecha preferida de contacto <span className="text-crimson">*</span>
                  </label>
                  <input
                    id="dental-date"
                    name="preferredDate"
                    type="date"
                    required
                    value={values.preferredDate}
                    onChange={(e) => {
                      setValues({ ...values, preferredDate: e.target.value });
                      if (errors.preferredDate)
                        setErrors({ ...errors, preferredDate: undefined });
                    }}
                    aria-invalid={Boolean(errors.preferredDate)}
                    aria-describedby={errors.preferredDate ? 'dental-date-error' : undefined}
                    className={`w-full min-h-[48px] px-4 py-3 rounded-xl bg-white border font-sans text-sm text-anthracite transition-colors ${
                      errors.preferredDate
                        ? 'border-crimson'
                        : 'border-sage/40 focus:border-forest'
                    }`}
                  />
                  {errors.preferredDate && (
                    <p
                      id="dental-date-error"
                      role="alert"
                      className="mt-1.5 font-sans text-xs text-crimson font-medium"
                    >
                      {errors.preferredDate}
                    </p>
                  )}
                </div>

                {/* 6. Mensaje (sin solicitar información clínica sensible innecesaria) */}
                <div>
                  <label
                    htmlFor="dental-message"
                    className="block font-sans text-xs font-semibold tracking-wider uppercase text-anthracite mb-2"
                  >
                    Mensaje o preferencia horaria (Opcional)
                  </label>
                  <textarea
                    id="dental-message"
                    name="message"
                    rows={3}
                    value={values.message}
                    onChange={(e) => setValues({ ...values, message: e.target.value })}
                    placeholder="Indícanos si prefieres horario de mañana o tarde. No es necesario incluir datos médicos sensibles."
                    className="w-full p-4 rounded-xl bg-white border border-sage/40 focus:border-forest font-sans text-sm text-anthracite placeholder:text-olive/50 transition-colors"
                  />
                </div>

                {/* Checkbox de aceptación de política de privacidad */}
                <div>
                  <div className="flex items-start gap-3">
                    <input
                      id="dental-privacy"
                      name="privacyAccepted"
                      type="checkbox"
                      checked={values.privacyAccepted}
                      onChange={(e) => {
                        setValues({ ...values, privacyAccepted: e.target.checked });
                        if (errors.privacyAccepted)
                          setErrors({ ...errors, privacyAccepted: undefined });
                      }}
                      aria-invalid={Boolean(errors.privacyAccepted)}
                      aria-describedby={
                        errors.privacyAccepted ? 'dental-privacy-error' : undefined
                      }
                      className="mt-1 w-5 h-5 rounded border-sage text-forest focus:ring-forest cursor-pointer"
                    />
                    <label
                      htmlFor="dental-privacy"
                      className="font-sans text-xs sm:text-sm text-olive leading-relaxed cursor-pointer"
                    >
                      He leído y acepto la{' '}
                      <button
                        type="button"
                        onClick={() => onOpenLegalModal('privacidad')}
                        className="text-forest font-semibold underline hover:text-anthracite cursor-pointer"
                      >
                        Política de Privacidad
                      </button>{' '}
                      para la gestión de mi solicitud de cita. <span className="text-crimson">*</span>
                    </label>
                  </div>
                  {errors.privacyAccepted && (
                    <p
                      id="dental-privacy-error"
                      role="alert"
                      className="mt-1.5 font-sans text-xs text-crimson font-medium"
                    >
                      {errors.privacyAccepted}
                    </p>
                  )}
                </div>

                {/* Botón Exacto Requerido: SOLICITAR CITA */}
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="min-h-[54px] px-9 py-4 rounded-full bg-forest hover:bg-anthracite text-alabaster font-sans text-xs sm:text-sm font-bold tracking-[0.16em] uppercase inline-flex items-center justify-center gap-3 shadow-editorial transition-all disabled:opacity-60 cursor-pointer"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>PROCESANDO SOLICITUD...</span>
                      </>
                    ) : (
                      <>
                        <Calendar className="w-4 h-4" aria-hidden="true" />
                        <span>SOLICITAR CITA</span>
                      </>
                    )}
                  </button>

                  <span className="inline-flex items-center gap-1.5 font-sans text-xs text-olive">
                    <Sparkles className="w-3.5 h-3.5 text-forest" aria-hidden="true" />
                    Atención confidencial y personalizada
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

