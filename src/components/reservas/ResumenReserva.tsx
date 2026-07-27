import { CalendarDays, Clock, Scissors, User } from 'lucide-react'
import type { BorradorReserva } from '@/types'
import { getServicio } from '@/data/servicios'
import { getProfesional } from '@/data/equipo'
import { formatearDuracion, formatearFechaLarga, formatearPrecio } from '@/lib/utils'
import { aHoraLegible } from '@/lib/disponibilidad'

/** Panel lateral con lo elegido hasta el momento. */
export function ResumenReserva({
  borrador,
  /** Profesional asignada por el sistema cuando se eligió "cualquiera". */
  profesionalAsignadaId,
}: {
  borrador: BorradorReserva
  profesionalAsignadaId?: string | null
}) {
  const servicio = borrador.servicioId ? getServicio(borrador.servicioId) : null
  const idProfesional = borrador.profesionalId ?? profesionalAsignadaId ?? null
  const profesional = idProfesional ? getProfesional(idProfesional) : null

  const sinNada = !servicio && !profesional && !borrador.fecha

  return (
    <aside
      aria-label="Resumen de tu reserva"
      className="rounded-card border border-borde bg-papel-alt p-5"
    >
      <h2 className="font-display text-lg">Tu turno</h2>

      {sinNada ? (
        <p className="mt-3 text-sm text-tinta-suave">
          A medida que elijas, vas a ver acá el detalle.
        </p>
      ) : (
        <dl className="mt-4 space-y-4 text-sm">
          {servicio && (
            <Fila icono={<Scissors size={15} />} titulo="Servicio">
              {servicio.nombre}
              <span className="mt-0.5 flex items-center gap-1.5 text-tinta-suave">
                <Clock size={13} aria-hidden="true" />
                {formatearDuracion(servicio.duracionMin)}
              </span>
            </Fila>
          )}

          <Fila icono={<User size={15} />} titulo="Profesional">
            {profesional ? profesional.nombre : 'Cualquiera disponible'}
          </Fila>

          {borrador.fecha && (
            <Fila icono={<CalendarDays size={15} />} titulo="Día y hora">
              <span className="capitalize">{formatearFechaLarga(borrador.fecha)}</span>
              {borrador.inicio && (
                <span className="mt-0.5 block tabular-nums text-tinta-suave">
                  {aHoraLegible(new Date(borrador.inicio))} h
                </span>
              )}
            </Fila>
          )}
        </dl>
      )}

      {servicio && (
        <p className="mt-5 flex items-baseline justify-between border-t border-borde pt-4">
          <span className="text-sm text-tinta-suave">Total</span>
          <span className="font-display text-xl">{formatearPrecio(servicio.precio)}</span>
        </p>
      )}

      <p className="mt-4 text-xs text-tinta-suave">
        Se abona en el centro, al finalizar la sesión.
      </p>
    </aside>
  )
}

function Fila({
  icono,
  titulo,
  children,
}: {
  icono: React.ReactNode
  titulo: string
  children: React.ReactNode
}) {
  return (
    <div className="flex gap-3">
      <span className="mt-0.5 shrink-0 text-tinta-suave" aria-hidden="true">
        {icono}
      </span>
      <div className="min-w-0">
        <dt className="text-xs tracking-wide text-tinta-suave uppercase">{titulo}</dt>
        <dd className="mt-0.5 font-medium">{children}</dd>
      </div>
    </div>
  )
}
