import type { Variants } from 'motion/react'

/**
 * Curvas y variantes compartidas.
 *
 * Viven fuera de los componentes para que el fast refresh no se rompa y para
 * que exista un único lugar donde ajustar el ritmo de las animaciones.
 */

/** Salida suave y decidida: rápida al empezar, sin rebote al frenar. */
export const SUAVIZADO = [0.22, 1, 0.36, 1] as const

export const DURACION = {
  rapida: 0.25,
  normal: 0.5,
  lenta: 0.6,
} as const

/** Escalona la entrada de los hijos sin calcular delays a mano. */
export const contenedorEscalonado: Variants = {
  oculto: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

export const itemEscalonado: Variants = {
  oculto: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURACION.normal, ease: SUAVIZADO },
  },
}
