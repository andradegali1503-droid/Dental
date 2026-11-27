import React, { useState, useEffect } from 'react';
import { Calendar, Menu, X, MessageCircle, Sparkles } from 'lucide-react';

interface NavbarProps {
  onOpenWhatsAppModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenWhatsAppModal }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'La Clínica', href: '#sobre-nosotros' },
    { label: 'Tratamientos', href: '#tratamientos' },
    { label: 'Diferenciadores', href: '#diferenciadores' },
    { label: 'Equipo Médico', href: '#equipo' },
    { label: 'Instalaciones', href: '#instalaciones' },
    { label: 'Primera Visita', href: '#primera-visita' },
    { label: 'Contacto', href: '#pedir-cita' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-alabaster/95 backdrop-blur-md border-b border-sage/25 py-3.5 shadow-sm'
          : 'bg-alabaster/80 backdrop-blur-sm py-5 border-b border-transparent'
      }`}
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <a
          href="#inicio"
          className="group flex items-center gap-3.5 cursor-pointer"
          aria-label="AURA Dental Atelier - Ir al inicio"
        >
          <div className="w-10 h-10 rounded-xl bg-forest text-alabaster flex items-center justify-center shadow-sm group-hover:bg-anthracite transition-colors">
            <Sparkles className="w-5 h-5 text-linen" aria-hidden="true" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif font-semibold text-2xl tracking-wide text-anthracite leading-none">
              AURA <span className="italic font-normal text-forest">Atelier</span>
            </span>
            <span className="font-sans text-[10px] tracking-[0.22em] uppercase text-olive mt-1">
              ODONTOLOGÍA AVANZADA
            </span>
          </div>
        </a>

        {/* Desktop Minimalist Navigation */}
        <nav aria-label="Navegación principal" className="hidden xl:flex items-center gap-7">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="relative py-2 font-sans text-sm font-medium text-olive hover:text-forest transition-colors cursor-pointer group"
            >
              <span>{item.label}</span>
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-forest transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Right Actions: WhatsApp + Always-Accessible Booking CTA */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenWhatsAppModal}
            aria-label="Abrir asistente de contacto por WhatsApp"
            className="hidden sm:inline-flex min-h-[44px] items-center gap-2 px-4 py-2.5 rounded-full bg-linen/80 hover:bg-linen text-forest border border-sage/30 font-sans text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 text-forest" aria-hidden="true" />
            <span className="hidden md:inline">WhatsApp</span>
          </button>

          <a
            href="#pedir-cita"
            className="min-h-[44px] px-5 py-2.5 rounded-full bg-forest hover:bg-anthracite text-alabaster font-sans text-xs font-semibold tracking-[0.12em] uppercase inline-flex items-center gap-2 shadow-sm transition-all cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reservar Cita</span>
          </a>

          {/* Mobile Menu Button (44x44pt WCAG compliant) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-dental-menu"
            aria-label={mobileMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            className="xl:hidden min-w-[44px] min-h-[44px] rounded-xl bg-linen/70 border border-sage/30 flex items-center justify-center text-anthracite hover:bg-linen transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-dental-menu"
          className="xl:hidden bg-alabaster border-b border-sage/30 px-6 py-7 shadow-xl"
        >
          <nav aria-label="Navegación móvil" className="flex flex-col space-y-3">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 border-b border-linen font-serif text-2xl font-medium text-anthracite hover:text-forest transition-colors flex items-center justify-between"
              >
                <span>{item.label}</span>
                <span className="font-sans text-xs uppercase tracking-widest text-sage">→</span>
              </a>
            ))}
          </nav>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href="#pedir-cita"
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-[48px] rounded-full bg-forest text-alabaster font-sans text-xs font-semibold tracking-[0.14em] uppercase flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>Reservar Mi Cita</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenWhatsAppModal();
              }}
              className="min-h-[48px] rounded-full bg-linen text-forest border border-sage/40 font-sans text-xs font-semibold tracking-[0.14em] uppercase flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Hablar por WhatsApp</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

