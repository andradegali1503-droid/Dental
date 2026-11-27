export interface DentalTreatment {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  fullOverview: string;
  patientBenefits: string[];
  diagnosticApproach: string;
  recommendedFor: string;
  image: string;
  categoryTag: string;
}

export interface DifferentiatorItem {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  highlightTag: string;
}

export interface DoctorProfile {
  id: string;
  demoBadge: string;
  name: string;
  specialty: string;
  role: string;
  bio: string;
  educationAndAccreditations: string[];
  collegiatePlaceholder: string;
  image: string;
}

export interface FacilitySpace {
  id: string;
  category: 'Recepción' | 'Gabinetes dentales' | 'Sala de espera' | 'Equipamiento tecnológico' | 'Espacios de atención';
  title: string;
  description: string;
  architecturalDetail: string;
  image: string;
  colSpan: string;
}

export interface PatientExperienceDemo {
  id: string;
  demoNotice: string;
  initials: string;
  patientLabel: string;
  treatmentContext: string;
  comment: string;
  sourceLabel: string;
}

export interface FirstVisitStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  detailNote: string;
}

export const TREATMENTS_DATA: DentalTreatment[] = [
  {
    id: 'implantologia',
    number: '01',
    title: 'IMPLANTOLOGÍA',
    shortDescription: 'Recupera funcionalidad y estética dental con soluciones personalizadas.',
    fullOverview:
      'Mediante planificación digital tridimensional valoramos la anatomía ósea de cada paciente para diseñar rehabilitaciones sobre implantes que se integran de forma armónica y funcional.',
    patientBenefits: [
      'Estudio radiológico y planificación digital previa',
      'Materiales biocompatibles seleccionados según cada caso clínico',
      'Seguimiento postoperatorio cercano y pautas de mantenimiento',
    ],
    diagnosticApproach: 'Escáner intraoral 3D y estudio tomográfico personalizado',
    recommendedFor: 'Ausencia de una o varias piezas dentales o necesidad de rehabilitación oral estable.',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1000&q=85',
    categoryTag: 'Rehabilitación Oral',
  },
  {
    id: 'ortodoncia-invisible',
    number: '02',
    title: 'ORTODONCIA INVISIBLE',
    shortDescription: 'Tratamientos de alineación dental adaptados a cada sonrisa.',
    fullOverview:
      'Utilizamos alineadores transparentes removibles fabricados a medida a partir de un escaneado digital de tu boca, facilitando la higiene diaria y la comodidad durante el tratamiento.',
    patientBenefits: [
      'Alineadores transparentes discretos y extraíbles para comer y cepillarse',
      'Simulación digital orientativa del plan de movimiento dental',
      'Revisiones periódicas adaptadas a tu ritmo de vida',
    ],
    diagnosticApproach: 'Escaneado intraoral sin pastas convencionales y estudio cefalométrico',
    recommendedFor: 'Apiñamiento, espacios interdentales o alteraciones de la mordida en jóvenes y adultos.',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1000&q=85',
    categoryTag: 'Alineación Digital',
  },
  {
    id: 'estetica-dental',
    number: '03',
    title: 'ESTÉTICA DENTAL',
    shortDescription: 'Mejora la armonía de tu sonrisa mediante tratamientos personalizados.',
    fullOverview:
      'Estudiamos las proporciones faciales, la línea de la sonrisa y el matiz natural del esmalte para proponer tratamientos conservadores como carillas o microestética dental.',
    patientBenefits: [
      'Diseño digital de sonrisa personalizado según tus rasgos faciales',
      'Enfoque mínimamente invasivo priorizando el tejido dental sano',
      'Materiales cerámicos y composites de alta naturalidad óptica',
    ],
    diagnosticApproach: 'Fotografía clínica macro y prueba estética (mock-up) previa',
    recommendedFor: 'Desgastes, alteraciones de forma, fracturas leves o asimetrías en el sector anterior.',
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1000&q=85',
    categoryTag: 'Armonía & Diseño',
  },
  {
    id: 'blanqueamiento-dental',
    number: '04',
    title: 'BLANQUEAMIENTO DENTAL',
    shortDescription: 'Tratamientos profesionales para mejorar el aspecto de tus dientes.',
    fullOverview:
      'Aplicamos protocolos clínicos supervisados por odontólogos que respetan la integridad del esmalte y las encías, adaptando la concentración y pauta a la sensibilidad de cada paciente.',
    patientBenefits: [
      'Valoración previa del estado del esmalte y salud gingival',
      'Modalidades en clínica, ambulatorias con férulas a medida o combinadas',
      'Pautas personalizadas para cuidar la luminosidad conseguida',
    ],
    diagnosticApproach: 'Registro colorimétrico inicial y profilaxis previa cuando está indicada',
    recommendedFor: 'oscurecimiento fisiológico o tinciones extrínsecas en dientes sanos.',
    image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1000&q=85',
    categoryTag: 'Luminosidad Clínica',
  },
  {
    id: 'endodoncia',
    number: '05',
    title: 'ENDODONCIA',
    shortDescription: 'Tratamientos para conservar las piezas dentales cuando sea posible.',
    fullOverview:
      'La prioridad de la odontología conservadora es mantener tus dientes naturales. Tratamos el interior del conducto radicular con magnificación óptica e instrumentación rotatoria precisa.',
    patientBenefits: [
      'Diagnóstico preciso de la vitalidad pulpar y anatomía radicular',
      'Instrumentación mecanizada y magnificación para mayor precisión',
      'Reconstrucción posterior orientada a proteger la pieza tratada',
    ],
    diagnosticApproach: 'Radiografía digital de baja radiación y pruebas térmicas de sensibilidad',
    recommendedFor: 'Caries profundas, traumatismos dentales o inflamación del tejido pulpar.',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1000&q=85',
    categoryTag: 'Conservación Dental',
  },
  {
    id: 'odontologia-general',
    number: '06',
    title: 'ODONTOLOGÍA GENERAL',
    shortDescription: 'Prevención, diagnóstico y cuidado de la salud bucodental.',
    fullOverview:
      'Acompañamos tu salud oral a largo plazo mediante revisiones completas, higiene clínica guiada y obturaciones conservadoras que detectan cualquier alteración en fases tempranas.',
    patientBenefits: [
      'Revisiones preventivas detalladas y educación en higiene oral',
      'Detección temprana de caries, bruxismo o desgaste oclusal',
      'Ambiente sereno y tiempos de consulta sin prisas',
    ],
    diagnosticApproach: 'Exploración clínica integral y cámara intraoral de alta definición',
    recommendedFor: 'Mantenimiento periódico y prevención para toda la familia.',
    image: 'https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=1000&q=85',
    categoryTag: 'Prevención & Salud',
  },
  {
    id: 'periodoncia',
    number: '07',
    title: 'PERIODONCIA',
    shortDescription: 'Prevención y tratamiento de enfermedades de las encías.',
    fullOverview:
      'Unas encías sanas son la base de toda sonrisa saludable. Diagnosticamos y tratamos la gingivitis y la periodontitis mediante protocolos periodontales adaptados a cada estadio.',
    patientBenefits: [
      'Periodontograma completo para evaluar el soporte gingival y óseo',
      'Tratamientos desinflamatorios y mantenimiento periodontal periódico',
      'Coordinación estrecha con implantología y ortodoncia',
    ],
    diagnosticApproach: 'Sondaje periodontal digitalizado y control de placa bacteriana',
    recommendedFor: 'Sangrado de encías, inflamación gingival, sensibilidad o movilidad dental.',
    image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=1000&q=85',
    categoryTag: 'Salud Gingival',
  },
  {
    id: 'odontopediatria',
    number: '08',
    title: 'ODONTOPEDIATRÍA',
    shortDescription: 'Cuidado dental adaptado a los más pequeños.',
    fullOverview:
      'Creamos una relación positiva y tranquila con el cuidado dental desde la infancia, acompañando el recambio dentario, la prevención de caries y el desarrollo armónico de los maxilares.',
    patientBenefits: [
      'Atención empática y pedagógica adaptada a cada etapa infantil',
      'Prevención, selladores y seguimiento del crecimiento craniofacial',
      'Orientación a las familias sobre hábitos saludables en casa',
    ],
    diagnosticApproach: 'Exploración lúdica y seguimiento evolutivo de la dentición temporal y mixta',
    recommendedFor: 'Niñas y niños desde la erupción de los primeros dientes hasta la adolescencia.',
    image: 'https://images.unsplash.com/photo-1588776814546-daab30f310ce?auto=format&fit=crop&w=1000&q=85',
    categoryTag: 'Cuidado Infantil',
  },
];

export const DIFFERENTIATORS_DATA: DifferentiatorItem[] = [
  {
    number: '01',
    title: 'Tecnología de diagnóstico avanzada',
    subtitle: 'Precisión digital al servicio de tu comodidad',
    description:
      'Incorporamos escáner intraoral 3D y radiología digital para obtener una visión detallada de tu salud bucodental, evitando moldes incómodos y facilitando una explicación clara de cada diagnóstico.',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=85',
    highlightTag: 'FLUJO DIGITAL 3D',
  },
  {
    number: '02',
    title: 'Atención cercana y personalizada',
    subtitle: 'Tiempo de calidad para escucharte sin prisas',
    description:
      'Reservamos agendas amplias para que cada consulta transcurra con calma. Escuchamos tus inquietudes, resolvemos tus dudas con lenguaje claro y respetamos tus tiempos en cada visita.',
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=85',
    highlightTag: 'TRATO HUMANO',
  },
  {
    number: '03',
    title: 'Planes de tratamiento individualizados',
    subtitle: 'Soluciones honestas adaptadas a cada paciente',
    description:
      'Cada boca y cada persona son únicas. Elaboramos planes clínicos transparentes donde te explicamos las alternativas terapéuticas disponibles para que tomes decisiones informadas.',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=85',
    highlightTag: 'TRANSPARENCIA CLÍNICA',
  },
  {
    number: '04',
    title: 'Instalaciones modernas y confortables',
    subtitle: 'Arquitectura cálida pensada para tu serenidad',
    description:
      'Hemos sustituido la frialdad hospitalaria por luz natural, materiales nobles, acústica cuidada y gabinetes ergonómicos que convierten tu visita al dentista en un momento de bienestar.',
    image: 'https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=900&q=85',
    highlightTag: 'ENTORNO WELLNESS',
  },
];

// Clearly identified demonstration medical team profiles per strict user rule:
// "Utilizar contenido de demostración claramente identificado si no existen datos reales."
export const DOCTORS_DEMO_DATA: DoctorProfile[] = [
  {
    id: 'doc-demo-01',
    demoBadge: 'PERFIL DE DEMOSTRACIÓN · EDITABLE',
    name: 'Dra. Elena Valdés [Perfil Demo]',
    specialty: 'Dirección Médica · Estética Dental & Rehabilitación',
    role: 'Odontóloga Especialista (Ficha de Demostración)',
    bio: 'Enfocada en la odontología restauradora mínimamente invasiva y la armonización estética de la sonrisa mediante flujo digital y materiales biomiméticos.',
    educationAndAccreditations: [
      'Grado en Odontología — [Universidad / Formación configurable]',
      'Máster en Estética Dental y Rehabilitación Oral [Dato de demostración]',
      'Miembro de sociedades científicas del sector [Acreditación configurable]',
    ],
    collegiatePlaceholder: 'Nº Colegiado/a: [Pendiente de asignar por la clínica]',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'doc-demo-02',
    demoBadge: 'PERFIL DE DEMOSTRACIÓN · EDITABLE',
    name: 'Dr. Marcos Mendoza [Perfil Demo]',
    specialty: 'Implantología Avanzada & Periodoncia',
    role: 'Cirujano Oral y Periodoncista (Ficha de Demostración)',
    bio: 'Dedicado al cuidado integral de los tejidos periodontales y a la rehabilitación mediante implantes dentales planificados con cirugía guiada por ordenador.',
    educationAndAccreditations: [
      'Licenciatura en Odontología — [Universidad configurable]',
      'Postgrado en Periodoncia e Implantología Clínica [Dato de demostración]',
      'Formación continua en regeneración tisular [Acreditación configurable]',
    ],
    collegiatePlaceholder: 'Nº Colegiado/a: [Pendiente de asignar por la clínica]',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'doc-demo-03',
    demoBadge: 'PERFIL DE DEMOSTRACIÓN · EDITABLE',
    name: 'Dra. Sofía Alarcón [Perfil Demo]',
    specialty: 'Ortodoncia Invisible & Odontopediatría',
    role: 'Ortodoncista Clínica (Ficha de Demostración)',
    bio: 'Especializada en alineación dental con sistemas transparentes para adultos y en la guía del desarrollo bucodental durante la infancia y adolescencia.',
    educationAndAccreditations: [
      'Grado en Odontología — [Universidad configurable]',
      'Máster en Ortodoncia y Ortopedia Dentofacial [Dato de demostración]',
      'Acreditación en sistemas de ortodoncia transparente [Dato configurable]',
    ],
    collegiatePlaceholder: 'Nº Colegiado/a: [Pendiente de asignar por la clínica]',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=85',
  },
];

export const FACILITIES_GALLERY: FacilitySpace[] = [
  {
    id: 'fac-recepcion',
    category: 'Recepción',
    title: 'Recepción & Bienvenida Editorial',
    description:
      'Un primer contacto sereno con maderas naturales, iluminación cálida e integración digital sin esperas innecesarias.',
    architecturalDetail: 'Iluminación indirecta 2700K · Materiales orgánicos e insonorización acústica',
    image: 'https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=1200&q=85',
    colSpan: 'md:col-span-7',
  },
  {
    id: 'fac-espera',
    category: 'Sala de espera',
    title: 'Lounge de Espera & Calma Sensorial',
    description:
      'Concebido como una sala de lectura y descanso con luz natural, aromaterapia suave y privacidad para cada paciente.',
    architecturalDetail: 'Butacas ergonómicas · Texturas de lino y piedra caliza natural',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=85',
    colSpan: 'md:col-span-5',
  },
  {
    id: 'fac-gabinetes',
    category: 'Gabinetes dentales',
    title: 'Gabinetes Clínicos de Odontología Avanzada',
    description:
      'Suites clínicas amplias con sillones ergonómicos, pantallas de visualización para el paciente y aislamiento acústico.',
    architecturalDetail: 'Ergonomía clínica · Pantallas de diagnóstico explicativo en sillón',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1000&q=85',
    colSpan: 'md:col-span-4',
  },
  {
    id: 'fac-tecnologia',
    category: 'Equipamiento tecnológico',
    title: 'Sala de Diagnóstico Digital & Escáner 3D',
    description:
      'Área dedicada a la captura intraoral óptica, fotografía clínica y estudio radiológico digital para diagnósticos precisos.',
    architecturalDetail: 'Escaneado óptico sin radiación · Planificación digital integrada',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1000&q=85',
    colSpan: 'md:col-span-4',
  },
  {
    id: 'fac-atencion',
    category: 'Espacios de atención',
    title: 'Despacho de Planificación & Atención al Paciente',
    description:
      'Un espacio privado fuera del sillón dental donde conversamos con calma sobre tu diagnóstico y opciones de tratamiento.',
    architecturalDetail: 'Privacidad total · Explicación visual de planes de tratamiento',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=85',
    colSpan: 'md:col-span-4',
  },
];

// Clearly identified demonstration testimonials per strict user rule:
// "No inventar reseñas ni atribuir opiniones falsas a pacientes. Incluir enlace a Google Reviews si se dispone de la URL real."
export const PATIENT_EXPERIENCES_DEMO: PatientExperienceDemo[] = [
  {
    id: 'exp-demo-01',
    demoNotice: 'EJEMPLO EDITORIAL DE DEMOSTRACIÓN',
    initials: 'M. G.',
    patientLabel: 'M. G. — Iniciales de ejemplo (Contenido Demo)',
    treatmentContext: 'Ortodoncia Invisible & Estética',
    comment:
      '«Espacio de demostración para reseña verificada: destaca la tranquilidad de las instalaciones, la explicación detallada en la primera valoración y la comodidad del escáner digital sin moldes.»',
    sourceLabel: 'Plantilla para reseña verificable de paciente real',
  },
  {
    id: 'exp-demo-02',
    demoNotice: 'EJEMPLO EDITORIAL DE DEMOSTRACIÓN',
    initials: 'J. R.',
    patientLabel: 'J. R. — Iniciales de ejemplo (Contenido Demo)',
    treatmentContext: 'Implantología & Rehabilitación',
    comment:
      '«Espacio de demostración para reseña verificada: resalta la cercanía del equipo médico, la ausencia de prisas en cada consulta y el seguimiento atento tras el tratamiento.»',
    sourceLabel: 'Plantilla para reseña verificable de paciente real',
  },
  {
    id: 'exp-demo-03',
    demoNotice: 'EJEMPLO EDITORIAL DE DEMOSTRACIÓN',
    initials: 'L. S.',
    patientLabel: 'L. S. — Iniciales de ejemplo (Contenido Demo)',
    treatmentContext: 'Odontología General & Prevención',
    comment:
      '«Espacio de demostración para reseña verificada: subraya cómo el ambiente cálido y la atención empática ayudan a acudir al dentista con total serenidad y confianza.»',
    sourceLabel: 'Plantilla para reseña verificable de paciente real',
  },
];

export const FIRST_VISIT_STEPS: FirstVisitStep[] = [
  {
    number: '01',
    title: 'CONTACTA',
    subtitle: 'Reserva ágil y personalizada',
    description: 'Solicita tu primera cita.',
    detailNote:
      'Puedes escribirnos a través del formulario online, por WhatsApp o por teléfono para elegir el horario que mejor se adapte a tu rutina.',
  },
  {
    number: '02',
    title: 'TE ESCUCHAMOS',
    subtitle: 'Bienvenida en un espacio de calma',
    description: 'Conocemos tus necesidades y expectativas.',
    detailNote:
      'Antes de pasar al gabinete, conversamos contigo para comprender qué te preocupa, tus hábitos y qué esperas de tu visita.',
  },
  {
    number: '03',
    title: 'VALORAMOS',
    subtitle: 'Diagnóstico clínico y digital',
    description: 'Realizamos una valoración clínica personalizada.',
    detailNote:
      'Llevamos a cabo una exploración bucodental detallada apoyada en fotografía e imagen digital para conocer con precisión el estado de tu boca.',
  },
  {
    number: '04',
    title: 'PLANIFICAMOS',
    subtitle: 'Claridad y transparencia sin prisas',
    description: 'Te explicamos las opciones de tratamiento adecuadas.',
    detailNote:
      'Te presentamos de forma comprensible tu diagnóstico, las alternativas de tratamiento y la planificación paso a paso.',
  },
];

