import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { DURACION, SUAVIZADO } from '@/lib/animaciones'

/**
 * Aparición al entrar en viewport.
 *
 * Es el primitivo de animación por defecto de la landing: usarlo en vez de
 * repetir `whileInView` mantiene una sola curva y un solo timing en todo el
 * sitio. Para timelines encadenadas o efectos anclados al scroll usamos GSAP.
 */

interface RevealProps {
  children: ReactNode
  /** Retardo en segundos, para escalonar elementos hermanos. */
  delay?: number
  direccion?: 'arriba' | 'abajo' | 'izquierda' | 'derecha' | 'ninguna'
  className?: string
}

const DESPLAZAMIENTO = {
  arriba: { y: 24, x: 0 },
  abajo: { y: -24, x: 0 },
  izquierda: { x: 24, y: 0 },
  derecha: { x: -24, y: 0 },
  ninguna: { x: 0, y: 0 },
} as const

export function Reveal({
  children,
  delay = 0,
  direccion = 'arriba',
  className,
}: RevealProps) {
  const offset = DESPLAZAMIENTO[direccion]

  return (
    <motion.div
      data-animar
      className={className}
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      // `once` evita que el contenido parpadee al volver a subir.
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: DURACION.lenta, delay, ease: SUAVIZADO }}
    >
      {children}
    </motion.div>
  )
}
