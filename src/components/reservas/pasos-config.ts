/** Definición del recorrido del wizard, aparte del componente que lo dibuja. */

export const PASOS = ['servicio', 'profesional', 'fecha', 'datos'] as const

export type Paso = (typeof PASOS)[number]

export const ETIQUETAS_PASOS: Record<Paso, string> = {
  servicio: 'Servicio',
  profesional: 'Profesional',
  fecha: 'Día y hora',
  datos: 'Tus datos',
}
