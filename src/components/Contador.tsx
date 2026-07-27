import { useEffect, useRef } from 'react'
import { useInView, useMotionValue, useSpring } from 'motion/react'
import { useMovimientoReducido } from '@/hooks/useMovimientoReducido'

interface ContadorProps {
  hasta: number
  /** Texto pegado al número, por ejemplo "+" o "%". */
  sufijo?: string
  duracion?: number
  className?: string
}

const FORMATO = new Intl.NumberFormat('es-AR')

/**
 * Número que cuenta hacia arriba al entrar en pantalla.
 *
 * Escribe en el nodo de texto directamente en vez de pasar por el estado de
 * React: son ~60 actualizaciones por segundo y no vale la pena re-renderizar el
 * árbol en cada una. El valor final está en el HTML desde el prerender, así que
 * sin JS se ve el número correcto.
 */
export function Contador({ hasta, sufijo = '', duracion = 1.6, className }: ContadorProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const enPantalla = useInView(ref, { once: true, margin: '-60px' })
  const reduceMovimiento = useMovimientoReducido()

  const valor = useMotionValue(0)
  const animado = useSpring(valor, {
    duration: duracion * 1000,
    bounce: 0,
  })

  useEffect(() => {
    if (enPantalla && !reduceMovimiento) valor.set(hasta)
  }, [enPantalla, reduceMovimiento, hasta, valor])

  useEffect(() => {
    if (reduceMovimiento) return

    return animado.on('change', (actual) => {
      if (ref.current) {
        ref.current.textContent = `${FORMATO.format(Math.round(actual))}${sufijo}`
      }
    })
  }, [animado, sufijo, reduceMovimiento])

  return (
    <span ref={ref} className={className}>
      {FORMATO.format(hasta)}
      {sufijo}
    </span>
  )
}
