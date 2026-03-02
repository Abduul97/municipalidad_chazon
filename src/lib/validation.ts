import { z } from "zod";

export const consultaDeudaSchema = z.object({
  documento: z
    .string()
    .min(7, "El documento debe tener al menos 7 dígitos")
    .max(11, "El documento no puede tener más de 11 dígitos")
    .regex(/^\d+$/, "Solo se permiten números"),
  tipo_cuenta: z
    .string()
    .min(1, "Seleccioná un tipo de cuenta"),
  numero_cuenta: z
    .string()
    .min(1, "Ingresá el número de cuenta")
    .regex(/^\d+$/, "Solo se permiten números"),
});

export type ConsultaDeudaInput = z.infer<typeof consultaDeudaSchema>;

export const adhesionSchema = z.object({
  tipo_documento: z.string().min(1, "Seleccioná el tipo de documento"),
  documento: z
    .string()
    .min(7, "El documento debe tener al menos 7 dígitos")
    .max(11, "El documento no puede tener más de 11 dígitos")
    .regex(/^\d+$/, "Solo se permiten números"),
  nombre: z
    .string()
    .min(3, "El nombre debe tener al menos 3 caracteres")
    .max(100, "Nombre demasiado largo"),
  email: z
    .string()
    .email("Ingresá un email válido"),
  telefono: z
    .string()
    .min(8, "El teléfono debe tener al menos 8 dígitos")
    .regex(/^\d+$/, "Solo se permiten números"),
});

export type AdhesionInput = z.infer<typeof adhesionSchema>;

export const verificacionSchema = z.object({
  codigo: z
    .string()
    .length(6, "El código debe tener 6 dígitos")
    .regex(/^\d+$/, "Solo se permiten números"),
});

export type VerificacionInput = z.infer<typeof verificacionSchema>;

export const contactoSchema = z.object({
  nombre: z.string().min(2, "El nombre es requerido"),
  email: z.string().email("Email inválido"),
  asunto: z.string().min(3, "Ingresá un asunto"),
  mensaje: z
    .string()
    .min(10, "El mensaje debe tener al menos 10 caracteres")
    .max(1000, "Mensaje demasiado largo"),
});

export type ContactoInput = z.infer<typeof contactoSchema>;
