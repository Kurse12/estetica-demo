import { useMemo } from 'react'
import type { SlotDisponible, Turno } from '@/types'
import { getProfesional } from '@/data/equipo'
import { VENTANA_RESERVA_DIAS } from '@/data/negocio'
import { fechasConCupo, obtenerDisponibilidad } from '@/lib/disponibilidad'
import { Calendario } from './Calendario'
import { cn, formatearFechaLarga } from '@/lib/utils'

interface PasoFechaHoraProps {
  servicioId: string
  profesionalId: string | null
  fecha: string | null
  inicio: string | null
  turnos: Turno[]
  onElegirFecha: (fecha: string) => void
  onElegirSlot: (slot: SlotDisponible) => void
}

/** Paso 3: día y horario, con la grilla recalculada según lo elegido antes. */
export function PasoFechaHora({
  servicioId,
  profesionalId,
  fecha,
  inicio,
  turnos,
  onElegirFecha,
  onElegirSlot,
}: PasoFechaHoraProps) {
  const habilitadas = useMemo(
    () =>
      fechasConCupo(servicioId, profesionalId, new Date(), VENTANA_RESERVA_DIAS, turnos),
    [servicioId, profesionalId, turnos],
  )

  const slots = useMemo(
    () =>
      fecha
        ? obtenerDisponibilidad({ servicioId, profesionalId, fecha, turnos })
        : [],
    [servicioId, profesionalId, fecha, turnos],
  )

  return (
    <div>
      <h2 className="text-2xl">¿Cuándo te viene bien?</h2>
      <p className="mt-2 text-tinta-suave">
        Mostramos solo los días con lugar. Los turnos se confirman al instante.
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,20rem)_1fr]">
        <Calendario
          seleccionada={fecha}
          onSeleccionar={onElegirFecha}
          habilitadas={habilitadas}
        />

        <div>
          {!fecha ? (
            <p className="rounded-card border border-dashed border-borde p-6 text-center text-tinta-suave">
              Elegí un día en el calendario para ver los horarios.
            </p>
          ) : slots.length === 0 ? (
            <p className="rounded-card border border-borde bg-papel-alt p-6 text-center text-tinta-suave">
              No quedan horarios para el {formatearFechaLarga(fecha)}. Probá con otro día.
            </p>
          ) : (
            <div>
              <h3 className="text-sm font-medium">
                Horarios del <span className="capitalize">{formatearFechaLarga(fecha)}</span>
              </h3>

              <ul className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
                {slots.map((slot) => {
                  const elegido = slot.inicio === inicio
                  // Con "cualquiera" conviene decir quién atiende cada horario.
                  const profesional = profesionalId
                    ? null
                    : getProfesional(slot.profesionalId)

                  return (
                    <li key={slot.inicio}>
                      <button
                        type="button"
                        onClick={() => onElegirSlot(slot)}
                        aria-pressed={elegido}
                        className={cn(
                          'focus-anillo w-full rounded-suave border px-2 py-2.5 text-sm transition-colors',
                          elegido
                            ? 'border-marca-600 bg-marca-600 text-white'
                            : 'border-borde hover:border-marca-400',
                        )}
                      >
                        <span className="block font-medium tabular-nums">{slot.etiqueta}</span>
                        {profesional && (
                          <span
                            className={cn(
                              'block truncate text-xs',
                              elegido ? 'text-white/80' : 'text-tinta-suave',
                            )}
                          >
                            {profesional.nombre.split(' ')[0]}
                          </span>
                        )}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
