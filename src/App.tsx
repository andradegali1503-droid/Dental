import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TrustBar } from './components/TrustBar';
import { AboutSection } from './components/AboutSection';
import { TreatmentsSection } from './components/TreatmentsSection';
import { DifferentiatorsSection } from './components/DifferentiatorsSection';
import { TeamSection } from './components/TeamSection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FirstVisitSection } from './components/FirstVisitSection';
import { ConversionCtaSection } from './components/ConversionCtaSection';
import { ContactFormSection } from './components/ContactFormSection';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';

export function App() {
  const [preselectedTreatment, setPreselectedTreatment] = useState<string>('IMPLANTOLOGÍA');
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState<boolean>(false);
  const [legalModalTab, setLegalModalTab] = useState<'aviso' | 'privacidad' | 'cookies' | null>(
    null
  );

  return (
    <div className="min-h-screen bg-alabaster text-anthracite relative">
      {/* Enlace de salto al contenido principal para accesibilidad por teclado (WCAG 2.2 AA) */}
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-5 focus:py-2.5 focus:rounded-full focus:bg-forest focus:text-alabaster focus:font-sans focus:text-xs focus:font-bold"
      >
        Saltar al contenido principal
      </a>

      {/* Navegación Sticky Minimalista */}
      <Navbar onOpenWhatsAppModal={() => setIsWhatsAppOpen(true)} />

      {/* Contenido Principal Semántico */}
      <main id="contenido-principal">
        {/* 2. Hero Section — Primer Impacto */}
        <HeroSection />

        {/* 3. Trust Bar — Confianza */}
        <TrustBar />

        {/* 4. Sobre Nosotros */}
        <AboutSection />

        {/* 5. Tratamientos Dentales (01 a 08 interactivos) */}
        <TreatmentsSection
          onSelectTreatmentForBooking={(treatmentTitle) =>
            setPreselectedTreatment(treatmentTitle)
          }
        />

        {/* 6. Diferenciadores */}
        <DifferentiatorsSection />

        {/* 7. El Equipo Médico */}
        <TeamSection />

        {/* 8. Instalaciones con Lightbox */}
        <FacilitiesSection />

        {/* 9. Experiencias y Opiniones */}
        <TestimonialsSection />

        {/* 10. Proceso de Primera Visita (01 a 04) */}
        <FirstVisitSection />

        {/* 11. CTA de Conversión */}
        <ConversionCtaSection onOpenWhatsAppModal={() => setIsWhatsAppOpen(true)} />

        {/* 12. Formulario de Contacto y Cita */}
        <ContactFormSection
          preselectedTreatment={preselectedTreatment}
          onOpenLegalModal={(tab) => setLegalModalTab(tab)}
        />
      </main>

      {/* 13. Footer Premium */}
      <Footer
        onOpenWhatsAppModal={() => setIsWhatsAppOpen(true)}
        onOpenLegalModal={(tab) => setLegalModalTab(tab)}
      />

      {/* Botón Flotante de WhatsApp, Barra Móvil y Modales Legales */}
      <FloatingActions
        isWhatsAppOpen={isWhatsAppOpen}
        onOpenWhatsApp={() => setIsWhatsAppOpen(true)}
        onCloseWhatsApp={() => setIsWhatsAppOpen(false)}
        legalModalTab={legalModalTab}
        onCloseLegalModal={() => setLegalModalTab(null)}
        onChangeLegalTab={(tab) => setLegalModalTab(tab)}
      />
    </div>
  );
}

export default App;

