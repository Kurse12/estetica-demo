import { z } from 'zod'

/**
 * Validación de los datos de contacto de la reserva.
 * El mismo esquema sirve para el formulario y, más adelante, para validar en el
 * backend: una sola definición, sin reglas duplicadas que se desincronizan.
 */
export const esquemaCliente = z.object({
  nombre: z
    .string()
    .trim()
    .min(2, 'Necesitamos tu nombre para agendar el turno.')
    .max(80, 'El nombre es demasiado largo.'),
  telefono: z
    .string()
    .trim()
    .min(8, 'Ingresá un teléfono de contacto válido.')
    .max(25, 'Ese teléfono parece incorrecto.')
    // Permitimos +, espacios, guiones y paréntesis: cada una escribe distinto.
    .regex(/^[\d\s+()-]+$/, 'El teléfono solo puede tener números y los signos + ( ) -'),
  email: z.email('Revisá el correo, parece que falta algo.'),
})

export const esquemaReserva = esquemaCliente.extend({
  notas: z
    .string()
    .trim()
    .max(500, 'La aclaración es muy larga, contanos lo esencial.')
    .optional(),
})

export type DatosFormularioReserva = z.infer<typeof esquemaReserva>
