import { useMemo, useState } from 'react'
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  isSameDay,
  isSameMonth,
  startOfMonth,
  startOfWeek,
  subMonths,
} from 'date-fns'
import { es } from 'date-fns/locale'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { aFechaISO } from '@/lib/disponibilidad'
import { cn } from '@/lib/utils'

const FORMATO_MES = new Intl.DateTimeFormat('es-AR', { month: 'long', year: 'numeric' })
const FORMATO_DIA_LARGO = new Intl.DateTimeFormat('es-AR', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})
const INICIALES_DIAS = ['L', 'M', 'M', 'J', 'V', 'S', 'D']

interface CalendarioProps {
  /** Fecha seleccionada, "YYYY-MM-DD". */
  seleccionada: string | null
  onSeleccionar: (fecha: string) => void
  /** Fechas "YYYY-MM-DD" con al menos un turno libre. El resto va deshabilitado. */
  habilitadas: Set<string>
}

/**
 * Calendario mensual de selección de fecha.
 *
 * Los días sin cupo se deshabilitan en vez de ocultarse: ver el mes completo
 * ayuda a entender cuándo hay disponibilidad real.
 */
export function Calendario({ seleccionada, onSeleccionar, habilitadas }: CalendarioProps) {
  const [mesVisible, setMesVisible] = useState(() =>
    startOfMonth(seleccionada ? new Date(`${seleccionada}T00:00:00`) : new Date()),
  )

  const semanas = useMemo(() => {
    // La grilla arranca el lunes y se completa con los bordes del mes vecino.
    const desde = startOfWeek(startOfMonth(mesVisible), { locale: es })
    const hasta = endOfWeek(endOfMonth(mesVisible), { locale: es })
    const dias = eachDayOfInterval({ start: desde, end: hasta })

    return Array.from({ length: dias.length / 7 }, (_, i) => dias.slice(i * 7, i * 7 + 7))
  }, [mesVisible])

  const hoy = new Date()
  const mesAnterior = subMonths(mesVisible, 1)
  // No dejamos retroceder a meses ya pasados por completo.
  const puedeRetroceder = endOfMonth(mesAnterior) >= startOfMonth(hoy)

  return (
    <div className="rounded-card border border-borde p-4">
      <div className="mb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setMesVisible(mesAnterior)}
          disabled={!puedeRetroceder}
          aria-label="Mes anterior"
          className="focus-anillo rounded-suave p-2 transition-colors hover:bg-papel-alt disabled:opacity-30 disabled:hover:bg-transparent"
        >
          <ChevronLeft size={18} aria-hidden="true" />
        </button>

        <h3 aria-live="polite" className="font-display text-lg capitalize">
          {FORMATO_MES.format(mesVisible)}
        </h3>

        <button
          type="button"
          onClick={() => setMesVisible(addMonths(mesVisible, 1))}
          aria-label="Mes siguiente"
          className="focus-anillo rounded-suave p-2 transition-colors hover:bg-papel-alt"
        >
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </div>

      <table className="w-full border-collapse">
        <thead>
          <tr>
            {INICIALES_DIAS.map((inicial, i) => (
              <th
                key={i}
                scope="col"
                className="pb-2 text-xs font-medium text-tinta-suave"
                // La inicial sola es ambigua (M de martes y miércoles); el
                // nombre completo queda para el lector de pantalla.
                abbr={['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'][i]}
              >
                {inicial}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {semanas.map((semana, i) => (
            <tr key={i}>
              {semana.map((dia) => {
                const iso = aFechaISO(dia)
                const delMes = isSameMonth(dia, mesVisible)
                const disponible = habilitadas.has(iso)
                const elegida = seleccionada === iso

                return (
                  <td key={iso} className="p-0.5 text-center">
                    <button
                      type="button"
                      onClick={() => onSeleccionar(iso)}
                      disabled={!disponible}
                      aria-pressed={elegida}
                      aria-label={`${FORMATO_DIA_LARGO.format(dia)}${disponible ? '' : ', sin turnos disponibles'}`}
                      className={cn(
                        'focus-anillo aspect-square w-full rounded-suave text-sm transition-colors',
                        !delMes && 'opacity-40',
                        elegida && 'bg-marca-600 font-medium text-white',
                        !elegida && disponible && 'hover:bg-marca-50 text-tinta',
                        !disponible && 'cursor-not-allowed text-tinta-suave/40 line-through',
                        isSameDay(dia, hoy) && !elegida && 'ring-1 ring-marca-300 ring-inset',
                      )}
                    >
                      {dia.getDate()}
                    </button>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
