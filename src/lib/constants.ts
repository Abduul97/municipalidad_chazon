import type { ServicioCard, Autoridad } from "@/types";

export const SITE = {
  name: "Municipalidad de Chazón",
  slogan: "Trámites, servicios e información",
  description:
    "Sitio oficial de la Municipalidad de Chazón, Córdoba. Consulta de deuda, trámites y servicios municipales.",
  url: "https://municipalidad.com/chaz",
} as const;

export const CONTACT = {
  phone: "+54 9 353 4790085",
  phoneDisplay: "(353) 479-0085",
  email: "municipalidad@chazon.gob.ar",
  whatsapp: "https://wa.me/5493534790085",
  address: "Av. San Martín 123, Chazón, Córdoba",
  horarios: "Lunes a Viernes de 7:00 a 13:00",
  maps: "https://maps.google.com/?q=Chazón+Córdoba+Argentina",
} as const;

export const SOCIAL = {
  instagram: "https://instagram.com/munichazon",
  facebook: "https://facebook.com/munichazon",
  youtube: "https://youtube.com/@munichazon",
} as const;

export const EXTERNAL_LINKS = {
  digesto: "https://demo-digestodigital.netlify.app/",
  jurisprudencia: "https://jurisbot-production.up.railway.app/",
} as const;

export const SERVICIOS: ServicioCard[] = [
  {
    icon: "receipt",
    title: "Consulta de Deuda",
    description: "Verificá tu deuda en varias cuentas municipales",
    href: "/servicios/consulta-deuda",
    color: "primary",
  },
  {
    icon: "mail-check",
    title: "Adhesión Electrónica",
    description: "Adherite a la dirección electrónica municipal",
    href: "/servicios/adhesion-direccion-electronica",
    color: "accent",
  },
  {
    icon: "bar-chart-3",
    title: "Ejecución Presupuestaria",
    description: "Consultá la ejecución del presupuesto municipal",
    href: "/servicios/ejecucion-presupuestaria",
    color: "primary",
  },
  {
    icon: "book-open",
    title: "Digesto de Ordenanzas",
    description: "Accedé a todas las ordenanzas vigentes",
    href: EXTERNAL_LINKS.digesto,
    isExternal: true,
    color: "accent",
  },
  {
    icon: "scale",
    title: "Jurisprudencia IA",
    description: "Búsqueda inteligente de jurisprudencia",
    href: EXTERNAL_LINKS.jurisprudencia,
    isExternal: true,
    color: "primary",
  },
  {
    icon: "message-circle",
    title: "Contacto",
    description: "Consultas, reclamos y sugerencias",
    href: "/contacto",
    color: "accent",
  },
];

export const AUTORIDADES: Autoridad[] = [
  { nombre: "Intendente Municipal", cargo: "Intendente", imagen: undefined },
  { nombre: "Secretario de Gobierno", cargo: "Sec. Gobierno", imagen: undefined },
  { nombre: "Secretario de Hacienda", cargo: "Sec. Hacienda", imagen: undefined },
];

export const NAV_LINKS = [
  { label: "Inicio", href: "/" },
  { label: "Servicios", href: "/#servicios" },
  { label: "Noticias", href: "/noticias" },
  { label: "Contacto", href: "/contacto" },
] as const;

export const NOTICIAS_MOCK = [
  {
    id: "1",
    titulo: "Nuevos horarios de atención en Tesorería",
    contenido: "A partir del lunes 3 de marzo, la Tesorería Municipal atenderá en horario extendido de 7:00 a 14:00 para facilitar el pago de tributos municipales.",
    resumen: "La Tesorería Municipal extiende su horario de atención al público.",
    fecha: "2026-02-24",
    imagen: "",
    categoria: "Institucional",
  },
  {
    id: "2",
    titulo: "Campaña de vacunación antigripal 2026",
    contenido: "El área de Salud Municipal informa que a partir del 1 de abril se llevará a cabo la campaña de vacunación antigripal gratuita para grupos de riesgo.",
    resumen: "Vacunación antigripal gratuita para grupos de riesgo desde abril.",
    fecha: "2026-02-20",
    imagen: "",
    categoria: "Salud",
  },
  {
    id: "3",
    titulo: "Inicio de obra en calle Belgrano",
    contenido: "Se informa a los vecinos que el próximo lunes comienzan las obras de repavimentación en calle Belgrano entre Av. San Martín y calle Sarmiento.",
    resumen: "Obras de repavimentación en calle Belgrano comienzan el lunes.",
    fecha: "2026-02-18",
    imagen: "",
    categoria: "Obras",
  },
  {
    id: "4",
    titulo: "Inscripción para talleres municipales de verano",
    contenido: "Están abiertas las inscripciones para los talleres municipales de verano: natación, fútbol, arte y música. Consultar en el Centro Cultural.",
    resumen: "Inscripciones abiertas para talleres de verano municipales.",
    fecha: "2026-02-15",
    imagen: "",
    categoria: "Cultura",
  },
];
