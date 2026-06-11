export const SITE = {
  name: "Turismo Bova",
  legalName: "Transportes TurismoBova E.I.R.L.",
  domain: "turismobova.com",
  url: "https://turismobova.com",
  baseCity: "Trujillo",
  baseRegion: "La Libertad",
  coverage: ["Trujillo", "Cajamarca", "Lima", "Norte del Perú", "Nacional"],
  yearsOperating: 5,
  foundedYear: new Date().getFullYear() - 5,
} as const;

const PRIMARY_PHONE = "976388076";
const SECONDARY_PHONE = "976363198";

export const CONTACT = {
  whatsappPrimary: PRIMARY_PHONE,
  whatsappSecondary: SECONDARY_PHONE,
  phoneDisplayPrimary: "+51 976 388 076",
  phoneDisplaySecondary: "+51 976 363 198",
  email: "contacto@turismobova.com",
  emailFallback: "gerencia@turismobova.com",
  whatsappLink: (msg = "Hola Turismo Bova, quisiera una cotización.") =>
    `https://wa.me/51${PRIMARY_PHONE}?text=${encodeURIComponent(msg)}`,
  whatsappLinkSecondary: (msg = "Hola Turismo Bova, quisiera una cotización.") =>
    `https://wa.me/51${SECONDARY_PHONE}?text=${encodeURIComponent(msg)}`,
} as const;

export const SERVICES = [
  {
    slug: "transporte-de-personal",
    title: "Transporte de personal",
    tag: "Para empresas",
    shortLine: "Buses para llevar y recoger a tus trabajadores.",
    description:
      "Mueve a tu equipo entre planta, sede y campamento. Trabajamos con contratos mensuales o por proyecto, con conductores que ya conocen rutas de minería y agroindustria.",
    image: "/buses/bus-blanco.png",
    bullets: [
      "Rutas fijas o por turno, ida y vuelta",
      "Conductores con experiencia en mina y agro",
      "Contratos mensuales o por proyecto",
      "Mantenimiento y revisión técnica al día",
    ],
    keywords: ["transporte de personal", "transporte de trabajadores", "movilidad corporativa", "transporte minería", "transporte agroindustria"],
  },
  {
    slug: "transporte-turistico",
    title: "Transporte turístico",
    tag: "Paseos y full day",
    shortLine: "Buses para descubrir el norte y centro del Perú.",
    description:
      "Llevamos a tu grupo a destinos del norte y centro del país. Full day, fines de semana o viajes largos. Coordinamos paradas, paraderos seguros y horarios.",
    image: "/buses/bus-doble-piso.png",
    bullets: [
      "Full day con cronograma definido",
      "Buses cómodos con aire acondicionado",
      "Apoyo en logística de paradas",
      "Cotizaciones por grupo cerrado",
    ],
    keywords: ["transporte turístico", "paseos en bus", "full day", "turismo grupal Perú"],
  },
  {
    slug: "transporte-escolar",
    title: "Transporte escolar",
    tag: "Colegios y promociones",
    shortLine: "Movilidad segura para estudiantes y promociones.",
    description:
      "Rutas escolares y paseos de promoción. Trato directo con dirección y APAFAS. Reportes de asistencia y comunicación con padres por WhatsApp.",
    image: "/buses/bus-celeste.png",
    bullets: [
      "Rutas escolares regulares",
      "Paseos de promoción y graduación",
      "Coordinación directa con dirección",
      "Documentación al día",
    ],
    keywords: ["transporte escolar", "paseos promoción", "transporte colegios", "promociones colegio"],
  },
  {
    slug: "transporte-minero",
    title: "Movilidad para minas",
    tag: "Operaciones especiales",
    shortLine: "Transporte para campamentos y proyectos mineros.",
    description:
      "Trabajamos con minería y empresas de operaciones especiales en Cajamarca y el norte. Choferes con SCTR, documentación corporativa y experiencia en accesos restringidos.",
    image: "/buses/bus-celeste.png",
    bullets: [
      "Choferes con SCTR vigente",
      "Documentación corporativa lista",
      "Coordinación con áreas de SST",
      "Disponibilidad para turnos rotativos",
    ],
    keywords: ["transporte minero", "movilidad para minas", "transporte Cajamarca", "operaciones especiales transporte"],
  },
] as const;

export const CLIENTS = [
  {
    name: "Minera Tantahuatay",
    sector: "Minería",
    logo: "/logos/client-tantahuatay.png",
  },
  {
    name: "Agroberries",
    sector: "Agroindustria",
    logo: "/logos/client-agroberries.png",
  },
  {
    name: "Agualima",
    sector: "Agroindustria",
    logo: "/logos/client-agualima.png",
  },
] as const;

export const FLEET = [
  {
    src: "/buses/bus-blanco.png",
    alt: "Coach ejecutivo de Turismo Bova para transporte de personal",
    name: "Coach Ejecutivo",
    code: "Unidad 01",
    capacity: "55 pasajeros",
    use: "Transporte de personal · Operaciones especiales",
    highlight: true,
  },
  {
    src: "/buses/bus-celeste.png",
    alt: "Coach turístico de Turismo Bova",
    name: "Coach Turístico",
    code: "Unidad 02",
    capacity: "45 pasajeros",
    use: "Turismo · Eventos · Traslados privados",
    highlight: false,
  },
  {
    src: "/buses/bus-doble-piso.png",
    alt: "Bus de doble piso de Turismo Bova",
    name: "Doble Piso 1800 DD",
    code: "Unidad 03",
    capacity: "65 pasajeros",
    use: "Viajes largos · Promociones · Grupos extensos",
    highlight: false,
  },
] as const;

export const TESTIMONIOS = [
  {
    quote:
      "Trabajamos con Bova en operaciones que requieren puntualidad. Las unidades llegan a la hora y los conductores conocen las rutas de Cajamarca.",
    author: "Equipo de operaciones",
    company: "Sector minero",
    sector: "Minería",
  },
  {
    quote:
      "El equipo de Bova responde rápido cuando coordinamos viajes y el trato con gerencia es directo. Sin intermediarios, sin tickets.",
    author: "Coordinación de transporte",
    company: "Sector agroindustrial",
    sector: "Agroindustria",
  },
  {
    quote:
      "Hemos contratado los buses para paseos de promoción. Los chicos llegan cómodos y los padres tienen visibilidad de la ruta.",
    author: "Dirección académica",
    company: "Colegio de Trujillo",
    sector: "Educación",
  },
] as const;

export const FAQS = [
  {
    q: "¿Cuál es el tiempo mínimo para coordinar un servicio?",
    a: "Para servicios puntuales coordinamos con 48 horas de anticipación. Para contratos de transporte de personal trabajamos con cronograma mensual.",
  },
  {
    q: "¿Trabajan fuera de Trujillo, Cajamarca y Lima?",
    a: "Sí. Nuestra base operativa está en Trujillo pero atendemos contratos en otras regiones del Perú según ruta y duración.",
  },
  {
    q: "¿Sus conductores cuentan con SCTR?",
    a: "Sí. Trabajamos con SCTR vigente y la documentación corporativa que exigen las empresas de minería y agroindustria.",
  },
  {
    q: "¿Cómo cotizo un servicio?",
    a: "Por WhatsApp o por el formulario de contacto. Te respondemos con la propuesta el mismo día.",
  },
  {
    q: "¿Tienen unidades disponibles los fines de semana?",
    a: "Sí. Atendemos paseos, eventos y traslados privados los fines de semana según disponibilidad de flota.",
  },
  {
    q: "¿Pueden facturar a nombre de mi empresa?",
    a: "Sí. Emitimos factura electrónica y recibos por honorarios según corresponda.",
  },
] as const;
