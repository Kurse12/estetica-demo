import { CalendarCheck, CalendarPlus, CheckCircle2, MessageCircle } from 'lucide-react'
import type { Turno } from '@/types'
import { NEGOCIO } from '@/data/negocio'
import { getServicio } from '@/data/servicios'
import { getProfesional } from '@/data/equipo'
import { Button, ButtonLink } from '@/components/ui/Button'
import { formatearFechaLarga, linkWhatsApp } from '@/lib/utils'
import { aHoraLegible } from '@/lib/disponibilidad'

/** Pantalla final: confirmación del turno con acciones de seguimiento. */
export function Confirmacion({
  turno,
  onReservarOtro,
}: {
  turno: Turno
  onReservarOtro: () => void
}) {
  const servicio = getServicio(turno.servicioId)
  const profesional = getProfesional(turno.profesionalId)
  const inicio = new Date(turno.inicio)

  return (
    <div className="mx-auto max-w-xl text-center">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-marca-100 text-marca-700">
        <CheckCircle2 size={28} aria-hidden="true" />
      </span>

      <h2 className="mt-5 text-3xl">¡Listo, {turno.cliente.nombre.split(' ')[0]}!</h2>
      <p className="mt-3 text-tinta-suave text-pretty">
        Tu turno quedó confirmado. Te mandamos el detalle a{' '}
        <span className="text-tinta">{turno.cliente.email}</span>.
      </p>

      <dl className="mt-8 space-y-3 rounded-card border border-borde bg-papel-alt p-6 text-left">
        <Dato titulo="Servicio">{servicio?.nombre ?? '—'}</Dato>
        <Dato titulo="Profesional">{profesional?.nombre ?? 'A confirmar'}</Dato>
        <Dato titulo="Cuándo">
          <span className="capitalize">{formatearFechaLarga(turno.inicio)}</span> a las{' '}
          <span className="tabular-nums">{aHoraLegible(inicio)}</span> h
        </Dato>
        <Dato titulo="Dónde">
          {NEGOCIO.direccion.calle}, {NEGOCIO.direccion.localidad}
        </Dato>
        <Dato titulo="Código de reserva">
          <span className="font-mono text-sm">{turno.id.slice(0, 8).toUpperCase()}</span>
        </Dato>
      </dl>

      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <ButtonLink to={enlaceCalendario(turno)} externo variante="fantasma">
          <CalendarPlus size={17} aria-hidden="true" />
          Agendar en mi calendario
        </ButtonLink>

        <ButtonLink
          to={linkWhatsApp(
            NEGOCIO.whatsapp,
            `¡Hola! Reservé un turno para ${servicio?.nombre ?? 'un servicio'} el ${formatearFechaLarga(turno.inicio)} a las ${aHoraLegible(inicio)}. Código: ${turno.id.slice(0, 8).toUpperCase()}.`,
          )}
          externo
          variante="fantasma"
        >
          <MessageCircle size={17} aria-hidden="true" />
          Escribirnos
        </ButtonLink>
      </div>

      <Button variante="fantasma" tamano="sm" onClick={onReservarOtro} className="mt-6">
        <CalendarCheck size={15} aria-hidden="true" />
        Reservar otro turno
      </Button>
    </div>
  )
}

function Dato({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap justify-between gap-x-6 gap-y-1">
      <dt className="text-sm text-tinta-suave">{titulo}</dt>
      <dd className="text-right font-medium">{children}</dd>
    </div>
  )
}

/** Formato de fecha que espera Google Calendar: YYYYMMDDTHHMMSSZ. */
function aFormatoCalendario(iso: string): string {
  return new Date(iso).toISOString().replace(/[-:]|\.\d{3}/g, '')
}

/** Enlace "agregar a Google Calendar" con el turno ya cargado. */
function enlaceCalendario(turno: Turno): string {
  const servicio = getServicio(turno.servicioId)
  const profesional = getProfesional(turno.profesionalId)

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${servicio?.nombre ?? 'Turno'} — ${NEGOCIO.nombre}`,
    dates: `${aFormatoCalendario(turno.inicio)}/${aFormatoCalendario(turno.fin)}`,
    details: `Turno con ${profesional?.nombre ?? 'el equipo'}. Código: ${turno.id.slice(0, 8).toUpperCase()}`,
    location: `${NEGOCIO.direccion.calle}, ${NEGOCIO.direccion.localidad}`,
  })

  return `https://calendar.google.com/calendar/render?${params}`
}
