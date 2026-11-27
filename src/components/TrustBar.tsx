import React from 'react';
import { HeartHandshake, Cpu, UserCheck, SlidersHorizontal } from 'lucide-react';

export const TrustBar: React.FC = () => {
  const items = [
    {
      icon: HeartHandshake,
      title: 'Atención personalizada',
      subtitle: 'Te escuchamos y adaptamos cada consulta a tu ritmo.',
    },
    {
      icon: Cpu,
      title: 'Tecnología avanzada',
      subtitle: 'Diagnóstico digital 3D para una planificación precisa.',
    },
    {
      icon: UserCheck,
      title: 'Equipo especializado',
      subtitle: 'Profesionales dedicados a cada área de la odontología.',
    },
    {
      icon: SlidersHorizontal,
      title: 'Tratamientos adaptados a cada paciente',
      subtitle: 'Planes clínicos individualizados y explicados con claridad.',
    },
  ];

  return (
    <section
      aria-label="Pilares de confianza de la clínica"
      className="bg-linen/85 border-y border-sage/25 py-10 sm:py-12"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-4 group"
              >
                <div className="w-12 h-12 rounded-2xl bg-alabaster border border-sage/30 flex items-center justify-center text-forest shrink-0 shadow-sm group-hover:bg-forest group-hover:text-alabaster transition-colors">
                  <IconComponent className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-serif text-xl font-semibold text-anthracite leading-snug">
                    {item.title}
                  </h2>
                  <p className="mt-1 font-sans text-xs sm:text-sm text-olive leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

