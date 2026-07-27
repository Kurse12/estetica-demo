import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ETIQUETAS_PASOS, PASOS, type Paso } from './pasos-config'

/** Barra de progreso del wizard. */
export function Pasos({ actual }: { actual: Paso }) {
  const indiceActual = PASOS.indexOf(actual)

  return (
    <nav aria-label="Progreso de la reserva">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-3">
        {PASOS.map((paso, i) => {
          const completado = i < indiceActual
          const activo = i === indiceActual

          return (
            <li key={paso} className="flex items-center gap-2">
              <span
                aria-current={activo ? 'step' : undefined}
                className={cn(
                  'flex items-center gap-2 rounded-full px-3 py-1.5 text-sm transition-colors',
                  activo && 'bg-marca-600 text-white',
                  completado && 'bg-marca-100 text-marca-800',
                  !activo && !completado && 'text-tinta-suave',
                )}
              >
                <span
                  className={cn(
                    'flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs',
                    activo && 'bg-white/25',
                    completado && 'bg-marca-600 text-white',
                    !activo && !completado && 'border border-borde',
                  )}
                >
                  {completado ? <Check size={12} aria-hidden="true" /> : i + 1}
                </span>
                {ETIQUETAS_PASOS[paso]}
                {completado && <span className="sr-only">(completado)</span>}
              </span>

              {i < PASOS.length - 1 && (
                <span aria-hidden="true" className="h-px w-4 bg-borde sm:w-8" />
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
