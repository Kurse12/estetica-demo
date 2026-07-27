import { useReducedMotion } from 'motion/react'
import { RESPETAR_MOVIMIENTO_REDUCIDO } from '@/config'

/**
 * Versión de `useReducedMotion` que pasa por el interruptor del sitio.
 *
 * Los componentes consultan esto y no el hook de Motion directamente, así el
 * flag de `config.ts` gobierna todas las animaciones desde un solo lugar.
 */
export function useMovimientoReducido(): boolean {
  const preferencia = useReducedMotion()
  return RESPETAR_MOVIMIENTO_REDUCIDO ? Boolean(preferencia) : false
}
