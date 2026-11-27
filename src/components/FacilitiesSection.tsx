import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FACILITIES_GALLERY, FacilitySpace } from '../data/dentalData';
import { Maximize2, X, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

export const FacilitiesSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    'Todos',
    'Recepción',
    'Gabinetes dentales',
    'Sala de espera',
    'Equipamiento tecnológico',
    'Espacios de atención',
  ];

  const filteredSpaces =
    selectedCategory === 'Todos'
      ? FACILITIES_GALLERY
      : FACILITIES_GALLERY.filter((item) => item.category === selectedCategory);

  const activeLightboxItem: FacilitySpace | null =
    lightboxIndex !== null ? filteredSpaces[lightboxIndex] || null : null;

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filteredSpaces.length) % filteredSpaces.length);
  };

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredSpaces.length);
  };

  return (
    <section
      id="instalaciones"
      aria-labelledby="facilities-heading"
      className="py-20 lg:py-32 bg-linen/50 border-b border-sage/25"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
        {/* Cabecera Editorial */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-alabaster border border-sage/30 text-forest font-sans text-xs font-semibold tracking-[0.18em] uppercase">
              <span>ARQUITECTURA &amp; WELLNESS CLÍNICO</span>
            </div>
            {/* Título Exacto Requerido */}
            <h2
              id="facilities-heading"
              className="font-serif font-semibold text-4xl sm:text-5xl xl:text-6xl text-anthracite tracking-tight leading-[1.05]"
            >
              UN ESPACIO DISEÑADO PARA{' '}
              <span className="italic font-normal text-forest">TU TRANQUILIDAD.</span>
            </h2>
          </div>

          {/* Filtros de espacios */}
          <div
            role="tablist"
            aria-label="Filtrar espacios de la clínica"
            className="flex flex-wrap gap-2"
          >
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={`min-h-[42px] px-4 py-2 rounded-full font-sans text-xs font-semibold tracking-wider transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-forest text-alabaster shadow-sm'
                      : 'bg-alabaster text-olive border border-sage/30 hover:border-forest hover:text-forest'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Galería Editorial Tipo Revista de Arquitectura con Lightbox */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {filteredSpaces.map((space, idx) => (
            <motion.figure
              key={space.id}
              layout
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: idx * 0.06 }}
              onClick={() => setLightboxIndex(idx)}
              className={`${space.colSpan} group relative rounded-3xl overflow-hidden bg-alabaster border border-sage/30 shadow-editorial cursor-pointer flex flex-col justify-between`}
            >
              <div className="relative h-72 sm:h-80 overflow-hidden bg-linen">
                <img
                  src={space.image}
                  alt={`${space.category} — ${space.title}`}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-anthracite/60 via-transparent to-transparent" />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="px-3.5 py-1.5 rounded-full bg-alabaster/95 text-forest font-sans text-xs font-semibold tracking-wider shadow-sm">
                    {space.category}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxIndex(idx);
                    }}
                    aria-label={`Ampliar imagen de ${space.title}`}
                    className="w-10 h-10 rounded-full bg-alabaster/90 hover:bg-forest text-anthracite hover:text-alabaster flex items-center justify-center transition-colors shadow-sm"
                  >
                    <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-alabaster">
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold leading-tight">
                    {space.title}
                  </h3>
                </div>
              </div>

              <figcaption className="p-6 bg-alabaster flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="font-sans text-sm text-olive leading-relaxed max-w-xl">
                  {space.description}
                </p>
                <span className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-forest bg-linen px-3 py-1.5 rounded-full shrink-0">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  {space.architecturalDetail}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Lightbox Modal Accesible */}
      {activeLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 bg-anthracite/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="bg-alabaster rounded-3xl max-w-4xl w-full overflow-hidden border border-sage/40 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-sage/25 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-linen text-forest font-sans text-xs font-semibold">
                  {activeLightboxItem.category}
                </span>
                <span className="font-sans text-xs text-olive">
                  Espacio {(lightboxIndex ?? 0) + 1} de {filteredSpaces.length}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Cerrar galería a pantalla completa"
                className="min-w-[44px] min-h-[44px] rounded-full bg-linen hover:bg-forest hover:text-alabaster text-anthracite flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-anthracite aspect-[16/10] max-h-[65vh] w-full overflow-hidden">
              <img
                src={activeLightboxItem.image}
                alt={activeLightboxItem.title}
                className="w-full h-full object-cover"
              />

              {filteredSpaces.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Ver espacio anterior"
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-alabaster/90 hover:bg-forest text-anthracite hover:text-alabaster flex items-center justify-center shadow-md transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Ver siguiente espacio"
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-alabaster/90 hover:bg-forest text-anthracite hover:text-alabaster flex items-center justify-center shadow-md transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 id="lightbox-title" className="font-serif text-2xl sm:text-3xl font-semibold text-anthracite">
                  {activeLightboxItem.title}
                </h3>
                <p className="font-sans text-sm text-olive mt-1">
                  {activeLightboxItem.description}
                </p>
              </div>
              <span className="font-sans text-xs font-semibold text-forest bg-linen px-4 py-2 rounded-full shrink-0">
                {activeLightboxItem.architecturalDetail}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

