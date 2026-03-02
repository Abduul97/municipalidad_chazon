export interface Noticia {
  id: string;
  titulo: string;
  contenido: string;
  resumen: string;
  fecha: string;
  imagen: string;
  categoria: string;
}

export interface ServicioCard {
  icon: string;
  title: string;
  description: string;
  href: string;
  isExternal?: boolean;
  color?: string;
}

export interface DeudaDetalle {
  concepto: string;
  vencimiento: string;
  monto: number;
}

export interface DeudaResponse {
  deuda_total: number;
  detalles: DeudaDetalle[];
  titular?: string;
}

export interface AdhesionData {
  tipo_documento: string;
  documento: string;
  nombre: string;
  email: string;
  telefono: string;
}

export interface EjecucionItem {
  concepto: string;
  presupuesto: number;
  ejecutado: number;
  porcentaje: number;
}

export interface EjecucionResponse {
  items: EjecucionItem[];
  total_presupuesto: number;
  total_ejecutado: number;
  porcentaje_promedio: number;
}

export interface ContactoData {
  nombre: string;
  email: string;
  asunto: string;
  mensaje: string;
}

export interface ApiResponse<T = unknown> {
  data?: T;
  message?: string;
  errors?: Record<string, string>;
}

export interface Autoridad {
  nombre: string;
  cargo: string;
  imagen?: string;
}
